import { describe, expect, it } from "vitest";
import type { Config } from "@models/Config";
import type { Ingredient } from "@models/Ingredient";
import type { Order } from "@models/Order";
import { hydrateBundles, hydrateCakes, indexById } from "@domain/catalog";
import { calculateCakePrices, DEFAULT_CONFIG } from "@domain/pricing";
import { legacySizes } from "@domain/sizes";
import {
  addDays,
  customerSuggestions,
  emptyOrder,
  filterOrders,
  findCustomer,
  formatDayLabel,
  normalizeOrder,
  orderTotals,
  serializeOrder,
  suggestBundleItem,
  suggestCakeItem,
  suggestSliceItem,
  toISODate,
  upcomingDeliveries,
  validateOrder,
  withDefaultMarketplaceFee,
} from "@domain/orders";
import { formatPhone, whatsappLink } from "@domain/whatsapp";

const ingredients: Ingredient[] = [
  { id: "flour", name: "Farinha", price: 6, quantity: 1, unit: "kg" },
  { id: "cocoa", name: "Cacau", price: 20, quantity: 200, unit: "g" },
  { id: "milk", name: "Leite", price: 5, quantity: 1, unit: "l" },
];
const ingredientsById = indexById(ingredients);
const [ganache] = hydrateBundles(
  [{ id: "ganache", name: "Ganache", ingredients: [{ ingredientId: "cocoa", quantity: 100 }, { ingredientId: "milk", quantity: 400 }] }],
  ingredientsById
);
const [cake] = hydrateCakes(
  [{ id: "c1", name: "Chocolate", frame: "frame15", ingredients: [{ ingredientId: "flour", quantity: 500 }], bundles: [{ id: "ganache", quantityOverrides: [] }] }],
  ingredientsById,
  indexById([ganache])
);
const config: Config = { ...DEFAULT_CONFIG, conversionRate: 50, ifoodTax: 20, frame15PackagingPrice: 5 };
const [size15] = legacySizes(config);

function order(overrides: Partial<Order> = {}): Order {
  return {
    ...emptyOrder("2026-12-01"),
    name: "Maria",
    items: [{ kind: "custom", description: "Brigadeiro", quantity: 50, unitPrice: 2, unitCost: 0.8 }],
    ...overrides,
  };
}

describe("suggested items", () => {
  it("uses the practiced price for a cake, or the iFood price for the iFood channel", () => {
    // cost 15 → 30 + packaging 5 = 35; iFood 35 / 0,8 = 43,75
    expect(suggestCakeItem(cake, size15, config, "counter")).toEqual({
      kind: "cake", refId: "c1", description: "Chocolate - Aro 15", quantity: 1, unitPrice: 35, unitCost: 20,
    });
    expect(suggestCakeItem(cake, size15, config, "ifood").unitPrice).toBe(43.75);
  });

  it("sells a slice at the slice price, with the slice packaging in the cost", () => {
    const sliceConfig = { ...config, slicePackagingPrice: 1 };
    const prices = calculateCakePrices(cake, sliceConfig, size15);
    expect(suggestSliceItem(cake, size15, sliceConfig, "counter")).toEqual({
      kind: "slice", refId: "c1", description: "Chocolate - fatia", quantity: 1,
      unitPrice: prices.sellingSlicePrice, unitCost: prices.baseSliceWithPackaging,
    });
    // cost 15 / 8 slices + packaging 1
    expect(prices.baseSliceWithPackaging).toBeCloseTo(15 / 8 + 1);
    expect(suggestSliceItem(cake, size15, sliceConfig, "ifood").unitPrice).toBe(prices.ifoodSellingSlicePrice);
  });

  it("prices one bundle recipe with the margin", () => {
    // recipe 10 + 2 = 12 → 24
    expect(suggestBundleItem(ganache, config, "order")).toMatchObject({ kind: "bundle", refId: "ganache", unitPrice: 24, unitCost: 12 });
    expect(suggestBundleItem(ganache, { ...config, wastePercentage: 10 }, "order").unitCost).toBeCloseTo(13.2);
  });
});

describe("orderTotals", () => {
  it("adds items and delivery, subtracts discount; delivery is not profit", () => {
    const totals = orderTotals(order({
      items: [
        { kind: "cake", description: "Bolo", quantity: 1, unitPrice: 35, unitCost: 20 },
        { kind: "custom", description: "Brigadeiro", quantity: 50, unitPrice: 2, unitCost: 0.8 },
      ],
      deliveryFee: 10,
      discount: 5,
    }));
    expect(totals).toEqual({ subtotal: 135, total: 140, cost: 60, fees: 0, profit: 70, hasUnknownCost: false });
  });

  it("subtracts the saved marketplace commission from the profit", () => {
    // iFood price 43,75 = 35 / 0,8: the 20% commission (8,75) is not profit
    const totals = orderTotals(order({
      channel: "ifood",
      marketplaceFee: 20,
      items: [{ kind: "cake", description: "Bolo", quantity: 1, unitPrice: 43.75, unitCost: 20 }],
      deliveryFee: 5,
    }));
    expect(totals.total).toBe(48.75);
    expect(totals.fees).toBeCloseTo(8.75);
    expect(totals.profit).toBeCloseTo(15);
  });

  it("uses the configured fee for iFood orders saved without one", () => {
    const [legacy, saved, counter] = withDefaultMarketplaceFee(
      [order({ channel: "ifood" }), order({ channel: "ifood", marketplaceFee: 12 }), order({ channel: "counter" })],
      27
    );
    expect([legacy.marketplaceFee, saved.marketplaceFee, counter.marketplaceFee]).toEqual([27, 12, undefined]);
  });

  it("flags items without cost", () => {
    const totals = orderTotals(order({ items: [{ kind: "custom", description: "Torta", quantity: 1, unitPrice: 80 }] }));
    expect(totals.hasUnknownCost).toBe(true);
    expect(totals.profit).toBe(80);
  });
});

describe("validateOrder", () => {
  it("accepts a valid order", () => {
    expect(validateOrder(order())).toEqual([]);
  });

  it("lists every problem", () => {
    const errors = validateOrder(order({
      name: " ",
      items: [{ kind: "custom", description: "", quantity: 0, unitPrice: -1 }],
      orderDate: "",
      dueDate: "",
      fulfillment: "delivery",
      discount: 1000,
    }));
    expect(errors).toEqual([
      "Informe o nome do cliente.",
      "Item 1: informe a descrição.",
      "Item 1: a quantidade deve ser maior que 0.",
      "Item 1: preço inválido.",
      "Informe a data do pedido.",
      "Informe a data de entrega/retirada.",
      "O desconto não pode ser maior que o valor dos itens.",
      "Informe o endereço de entrega.",
    ]);
  });

  it("requires at least one item", () => {
    expect(validateOrder(order({ items: [] }))).toContain("Adicione pelo menos um item.");
  });
});

describe("normalize / serialize", () => {
  it("fills defaults and drops invalid enums", () => {
    const raw = { id: "o1", name: " Ana ", items: [{ kind: "x", description: "Bolo", quantity: "2", unitPrice: "35,5" }], status: "weird", paid: "yes" } as unknown as Order;
    expect(normalizeOrder(raw)).toMatchObject({
      id: "o1", name: "Ana", channel: "other", status: "pending", paid: false, fulfillment: "pickup", deliveryFee: 0, discount: 0,
      items: [{ kind: "custom", description: "Bolo", quantity: 2, unitPrice: 35.5, unitCost: undefined }],
    });
  });

  it("serializes without id and drops the address for pickup", () => {
    const data = serializeOrder(order({ id: "o1", name: " Maria ", address: "Rua A" }));
    expect(data).not.toHaveProperty("id");
    expect(data.name).toBe("Maria");
    expect(data.address).toBeUndefined();
  });
});

describe("filters and upcoming deliveries", () => {
  const orders: Order[] = [
    order({ id: "late", name: "Ana", dueDate: "2026-11-29" }),
    order({ id: "today2", name: "Bia", dueDate: "2026-12-01", dueTime: "15:00" }),
    order({ id: "today1", name: "Carla", dueDate: "2026-12-01", dueTime: "09:00", customerPhone: "(11) 98765-4321" }),
    order({ id: "next", name: "Duda", dueDate: "2026-12-03", paid: true }),
    order({ id: "far", name: "Eva", dueDate: "2026-12-20" }),
    order({ id: "done", name: "Fran", dueDate: "2026-12-02", status: "delivered" }),
  ];

  it("filters by period, status, payment and text (name, phone, item)", () => {
    expect(filterOrders(orders, { from: "2026-12-01", to: "2026-12-03" }).map(o => o.id)).toEqual(["next", "done", "today2", "today1"]);
    expect(filterOrders(orders, { status: "delivered" }).map(o => o.id)).toEqual(["done"]);
    expect(filterOrders(orders, { paid: "paid" }).map(o => o.id)).toEqual(["next"]);
    expect(filterOrders(orders, { search: "carla" }).map(o => o.id)).toEqual(["today1"]);
    expect(filterOrders(orders, { search: "98765" }).map(o => o.id)).toEqual(["today1"]);
    expect(filterOrders(orders, { search: "(11) 98765" }).map(o => o.id)).toEqual(["today1"]);
    // A number inside a text search or a short number does not match phones
    expect(filterOrders(orders, { search: "carla 9" }).map(o => o.id)).toEqual([]);
    expect(filterOrders(orders, { search: "9" }).map(o => o.id)).toEqual([]);
    expect(filterOrders(orders, { search: "brigadeiro" })).toHaveLength(6);
  });

  it("groups pending orders by date, overdue first, ordered by time", () => {
    const groups = upcomingDeliveries(orders, "2026-12-01", 7);
    expect(groups.map(g => [g.overdue ? "atrasado" : g.date, g.orders.map(o => o.id)])).toEqual([
      ["atrasado", ["late"]],
      ["2026-12-01", ["today1", "today2"]],
      ["2026-12-03", ["next"]],
    ]);
  });
});

describe("upcoming window and invalid dates", () => {
  it("covers exactly 7 days counting today and skips orders without a valid date", () => {
    const list = [
      order({ id: "d7", dueDate: "2026-12-07" }),
      order({ id: "d8", dueDate: "2026-12-08" }),
      order({ id: "nodate", dueDate: "" }),
    ];
    expect(upcomingDeliveries(list, "2026-12-01", 7).flatMap(g => g.orders.map(o => o.id))).toEqual(["d7"]);
  });

  it("labels invalid dates instead of showing Invalid Date", () => {
    expect(formatDayLabel("")).toBe("sem data");
    expect(formatDayLabel("2026-12-05")).toMatch(/05\/12$/);
  });
});

describe("dates", () => {
  it("uses the local date and adds days across months", () => {
    expect(toISODate(new Date(2026, 11, 31, 23, 30))).toBe("2026-12-31");
    expect(addDays("2026-12-30", 3)).toBe("2027-01-02");
  });
});

describe("customers", () => {
  it("merges saved customers and names from past orders, without duplicates", () => {
    const suggestions = customerSuggestions(
      [{ id: "cu1", name: "Maria Silva", phone: "11999990000" }],
      [order({ name: "maria silva", customerPhone: "1" }), order({ name: "João", customerPhone: "11888880000" })]
    );
    expect(suggestions).toEqual([
      { name: "João", phone: "11888880000", address: undefined },
      { name: "Maria Silva", phone: "11999990000", address: undefined, customerId: "cu1" },
    ]);
    expect(findCustomer([{ id: "cu1", name: "Maria Silva" }], " MARIA  silva ")?.id).toBe("cu1");
  });

  it("does not suggest the old name of a renamed customer", () => {
    const suggestions = customerSuggestions(
      [{ id: "cu1", name: "Maria Silva" }],
      [order({ name: "Maria", customerId: "cu1" }), order({ name: "Ex-cliente", customerId: "deleted" })]
    );
    expect(suggestions.map(s => s.name)).toEqual(["Ex-cliente", "Maria Silva"]);
  });
});

describe("whatsapp", () => {
  it("builds wa.me links, adding Brazil's code when missing", () => {
    expect(whatsappLink("(11) 98765-4321")).toBe("https://wa.me/5511987654321");
    expect(whatsappLink("+55 11 98765-4321")).toBe("https://wa.me/5511987654321");
    expect(whatsappLink("011 98765-4321")).toBe("https://wa.me/5511987654321");
    expect(whatsappLink("(11) 3456-7890")).toBe("https://wa.me/551134567890");
    expect(whatsappLink("+1 415 555 0100")).toBe("https://wa.me/14155550100");
    expect(whatsappLink("1234")).toBeNull();
    expect(whatsappLink(undefined)).toBeNull();
    expect(whatsappLink("11987654321", "Olá, Maria!")).toBe("https://wa.me/5511987654321?text=Ol%C3%A1%2C%20Maria!");
  });

  it("formats Brazilian phones", () => {
    expect(formatPhone("11987654321")).toBe("(11) 98765-4321");
    expect(formatPhone("5511987654321")).toBe("(11) 98765-4321");
    expect(formatPhone("1134567890")).toBe("(11) 3456-7890");
    expect(formatPhone("+1 415")).toBe("+1 415");
  });
});
