import type { Bundle } from "@models/Bundle";
import type { Cake } from "@models/Cake";
import type { Config } from "@models/Config";
import type { Customer } from "@models/Customer";
import type { Fulfillment, Order, OrderChannel, OrderItem, OrderItemKind, OrderStatus, PaymentMethod } from "@models/Order";
import type { Size } from "@models/Size";
import { normalizeName, toNumber } from "@domain/catalog";
import { applyMarketplaceFee, applyMarkup, calculateCakePrices, calculateIngredientCost, roundSellingPrice } from "@domain/pricing";

/** Pure functions for sales/orders: suggested prices, totals, filters, upcoming deliveries. */

export const STATUS_LABELS: Record<OrderStatus, string> = {
  pending: "Pendente",
  delivered: "Entregue",
  cancelled: "Cancelado",
};

export const CHANNEL_LABELS: Record<OrderChannel, string> = {
  counter: "Balcão",
  order: "Encomenda",
  ifood: "iFood",
  whatsapp: "WhatsApp",
  instagram: "Instagram",
  other: "Outro",
};

export const ITEM_KIND_LABELS: Record<OrderItemKind, string> = {
  cake: "Bolo",
  slice: "Fatia",
  bundle: "Conjunto",
  custom: "Outro",
};

export const PAYMENT_LABELS: Record<PaymentMethod, string> = {
  pix: "Pix",
  cash: "Dinheiro",
  card: "Cartão",
  other: "Outro",
};

export const FULFILLMENT_LABELS: Record<Fulfillment, string> = {
  pickup: "Retirada",
  delivery: "Entrega",
};

/** Local date as YYYY-MM-DD (not UTC, so late-night sales keep the right day). */
export function toISODate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function addDays(isoDate: string, days: number): string {
  const [y, m, d] = isoDate.split("-").map(Number);
  return toISODate(new Date(y, m - 1, d + days));
}

const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

/** "2026-12-05" → "sex., 05/12"; invalid input → "sem data" */
export function formatDayLabel(isoDate: string): string {
  if (!ISO_DATE.test(isoDate)) return "sem data";
  const [y, m, d] = isoDate.split("-").map(Number);
  const date = new Date(y, m - 1, d);
  const weekday = date.toLocaleDateString("pt-BR", { weekday: "short" });
  return `${weekday} ${String(d).padStart(2, "0")}/${String(m).padStart(2, "0")}`;
}

export function emptyOrder(today: string): Order {
  return {
    name: "",
    items: [],
    channel: "order",
    orderDate: today,
    dueDate: today,
    fulfillment: "pickup",
    deliveryFee: 0,
    discount: 0,
    status: "pending",
    paid: false,
  };
}

/** Cake item: practiced price (iFood price for the iFood channel); cost = production cost + packaging. */
export function suggestCakeItem(cake: Cake, size: Size, config: Config, channel: OrderChannel): OrderItem {
  const prices = calculateCakePrices(cake, config, size);
  return {
    kind: "cake",
    refId: cake.id,
    description: `${cake.name} - ${size.name}`,
    quantity: 1,
    unitPrice: channel === "ifood" ? prices.ifoodSellingBasePrice : prices.sellingBasePrice,
    unitCost: prices.baseWithPackaging,
  };
}

/** Slice item: practiced slice price (iFood price for the iFood channel); cost = slice cost + slice packaging. */
export function suggestSliceItem(cake: Cake, size: Size, config: Config, channel: OrderChannel): OrderItem {
  const prices = calculateCakePrices(cake, config, size);
  return {
    kind: "slice",
    refId: cake.id,
    description: `${cake.name} - fatia`,
    quantity: 1,
    unitPrice: channel === "ifood" ? prices.ifoodSellingSlicePrice : prices.sellingSlicePrice,
    unitCost: prices.baseSliceWithPackaging,
  };
}

/** Cost of one bundle recipe (ingredients + waste/overhead %; no labor or packaging). */
export function bundleRecipeCost(bundle: Bundle, config: Config): number {
  const ingredients = (bundle.hydratedIngredients ?? []).reduce(
    (total, item) => total + calculateIngredientCost(item.ingredient, item.quantity),
    0
  );
  return ingredients * (1 + ((config.wastePercentage ?? 0) + (config.overheadPercentage ?? 0)) / 100);
}

/** Bundle item (one recipe): cost with the configured margin, rounded like the other prices. */
export function suggestBundleItem(bundle: Bundle, config: Config, channel: OrderChannel): OrderItem {
  const cost = bundleRecipeCost(bundle, config);
  const converted = applyMarkup(cost, config.conversionRate);
  const price = channel === "ifood" ? applyMarketplaceFee(converted, config.ifoodTax) : converted;
  return {
    kind: "bundle",
    refId: bundle.id,
    description: `${bundle.name} (receita)`,
    quantity: 1,
    unitPrice: roundSellingPrice(price, config.roundingStrategy),
    unitCost: cost,
  };
}

export interface OrderTotals {
  subtotal: number;
  total: number;
  /** Known cost (items without cost count as 0) */
  cost: number;
  /** Marketplace commission (R$) on the items after discount */
  fees: number;
  profit: number;
  /** Some item has no cost, so the profit is overestimated */
  hasUnknownCost: boolean;
}

export function orderTotals(
  order: Pick<Order, "items" | "deliveryFee" | "discount"> & Partial<Pick<Order, "marketplaceFee">>
): OrderTotals {
  const subtotal = order.items.reduce((total, item) => total + item.quantity * item.unitPrice, 0);
  const cost = order.items.reduce((total, item) => total + item.quantity * (item.unitCost ?? 0), 0);
  // The delivery fee is passed through (no profit), the discount reduces the profit
  const total = subtotal + order.deliveryFee - order.discount;
  // iFood prices are grossed up by the fee: the commission is not profit
  const fees = Math.max(0, subtotal - order.discount) * ((order.marketplaceFee ?? 0) / 100);
  return {
    subtotal,
    total,
    cost,
    fees,
    profit: subtotal - order.discount - cost - fees,
    hasUnknownCost: order.items.some(item => item.unitCost === undefined),
  };
}

/**
 * iFood orders saved before the commission was stored with the order use the current
 * configured fee, so their profit is not inflated (saving the order then stores it).
 */
export function withDefaultMarketplaceFee(orders: Order[], ifoodTax: number): Order[] {
  return orders.map(order =>
    order.channel === "ifood" && order.marketplaceFee === undefined ? { ...order, marketplaceFee: ifoodTax } : order
  );
}

export function validateOrder(order: Order): string[] {
  const errors: string[] = [];
  if (!order.name.trim()) errors.push("Informe o nome do cliente.");
  if (order.items.length === 0) errors.push("Adicione pelo menos um item.");
  order.items.forEach((item, i) => {
    const label = item.description.trim() || `Item ${i + 1}`;
    if (!item.description.trim()) errors.push(`Item ${i + 1}: informe a descrição.`);
    if (!(item.quantity > 0)) errors.push(`${label}: a quantidade deve ser maior que 0.`);
    if (!(item.unitPrice >= 0)) errors.push(`${label}: preço inválido.`);
    if (item.unitCost !== undefined && !(item.unitCost >= 0)) errors.push(`${label}: custo inválido.`);
  });
  if (!ISO_DATE.test(order.orderDate)) errors.push("Informe a data do pedido.");
  if (!ISO_DATE.test(order.dueDate)) errors.push("Informe a data de entrega/retirada.");
  if (!(order.deliveryFee >= 0)) errors.push("A taxa de entrega deve ser maior ou igual a 0.");
  if (!(order.discount >= 0)) errors.push("O desconto deve ser maior ou igual a 0.");
  if (order.discount > orderTotals(order).subtotal) errors.push("O desconto não pode ser maior que o valor dos itens.");
  if (order.fulfillment === "delivery" && !order.address?.trim()) errors.push("Informe o endereço de entrega.");
  return errors;
}

type Raw = Record<string, unknown>;
const pick = <T extends string>(value: unknown, allowed: Record<T, string>, fallback: T): T =>
  typeof value === "string" && value in allowed ? (value as T) : fallback;
const text = (value: unknown) => (typeof value === "string" ? value : "");

export function normalizeOrder(raw: Order): Order {
  const r = raw as unknown as Raw;
  return {
    id: raw.id,
    name: text(r.name).trim(),
    customerPhone: text(r.customerPhone) || undefined,
    customerId: text(r.customerId) || undefined,
    items: Array.isArray(r.items)
      ? (r.items as Raw[]).map(item => ({
          kind: pick<OrderItemKind>(item?.kind, ITEM_KIND_LABELS, "custom"),
          refId: text(item?.refId) || undefined,
          description: text(item?.description),
          quantity: toNumber(item?.quantity),
          unitPrice: toNumber(item?.unitPrice),
          unitCost: item?.unitCost === undefined || item?.unitCost === null ? undefined : toNumber(item.unitCost),
        }))
      : [],
    channel: pick(r.channel, CHANNEL_LABELS, "other"),
    marketplaceFee: r.marketplaceFee === undefined || r.marketplaceFee === null ? undefined : toNumber(r.marketplaceFee),
    orderDate: text(r.orderDate),
    dueDate: text(r.dueDate),
    dueTime: text(r.dueTime) || undefined,
    fulfillment: pick(r.fulfillment, FULFILLMENT_LABELS, "pickup"),
    address: text(r.address) || undefined,
    deliveryFee: toNumber(r.deliveryFee),
    discount: toNumber(r.discount),
    status: pick(r.status, STATUS_LABELS, "pending"),
    paid: r.paid === true,
    paymentMethod: typeof r.paymentMethod === "string" && r.paymentMethod in PAYMENT_LABELS ? (r.paymentMethod as PaymentMethod) : undefined,
    notes: text(r.notes) || undefined,
    createdAt: text(r.createdAt) || undefined,
  };
}

/** Data written to Firestore (no id; undefined fields are dropped by Firestore). */
export function serializeOrder(order: Order) {
  const { id, ...data } = order;
  return {
    ...data,
    name: order.name.trim(),
    address: order.fulfillment === "delivery" ? order.address?.trim() : undefined,
    items: order.items.map(item => ({ ...item, description: item.description.trim() })),
  };
}

export interface OrderFilters {
  from?: string;
  to?: string;
  status?: OrderStatus | "all";
  paid?: "all" | "paid" | "unpaid";
  search?: string;
}

/** Filters by due date range, status, payment and customer/item text. Sorted by due date (newest first). */
export function filterOrders(orders: Order[], filters: OrderFilters): Order[] {
  const search = normalizeName(filters.search ?? "");
  // Phones are searched only for number-like searches ("9876", "(11) 98765"), so the digit
  // in "bolo 2 andares" does not match almost every phone
  const digits = search.replace(/\D/g, "");
  const isPhoneSearch = digits.length >= 3 && !/[a-z]/.test(search);
  const phoneMatches = (phone?: string) => isPhoneSearch && (phone ?? "").replace(/\D/g, "").includes(digits);
  return orders
    .filter(order =>
      (!filters.from || order.dueDate >= filters.from) &&
      (!filters.to || order.dueDate <= filters.to) &&
      (!filters.status || filters.status === "all" || order.status === filters.status) &&
      (!filters.paid || filters.paid === "all" || order.paid === (filters.paid === "paid")) &&
      (!search ||
        normalizeName(order.name).includes(search) ||
        phoneMatches(order.customerPhone) ||
        order.items.some(item => normalizeName(item.description).includes(search)))
    )
    .sort((a, b) => `${b.dueDate} ${b.dueTime ?? ""}`.localeCompare(`${a.dueDate} ${a.dueTime ?? ""}`));
}

export interface DeliveryGroup {
  date: string;
  overdue: boolean;
  orders: Order[];
}

/** Pending orders in the next `days` days counting today (and overdue ones), grouped by date, soonest first. */
export function upcomingDeliveries(orders: Order[], today: string, days: number): DeliveryGroup[] {
  const limit = addDays(today, days - 1);
  const pending = orders
    // Orders without a valid date can't be scheduled (they still appear in the list)
    .filter(o => o.status === "pending" && ISO_DATE.test(o.dueDate) && o.dueDate <= limit)
    .sort((a, b) => `${a.dueDate} ${a.dueTime ?? "99:99"}`.localeCompare(`${b.dueDate} ${b.dueTime ?? "99:99"}`));

  const groups: DeliveryGroup[] = [];
  for (const order of pending) {
    const overdue = order.dueDate < today;
    const key = overdue ? "overdue" : order.dueDate;
    let group = groups.find(g => (overdue ? g.overdue : g.date === key && !g.overdue));
    if (!group) {
      group = { date: overdue ? order.dueDate : key, overdue, orders: [] };
      groups.push(group);
    }
    group.orders.push(order);
  }
  return groups;
}

export interface CustomerSuggestion {
  name: string;
  phone?: string;
  address?: string;
  customerId?: string;
}

/**
 * Saved customers first, then names from past orders not saved yet (unique by normalized name).
 * Orders linked to a saved customer are skipped, so a renamed customer's old name is not offered.
 */
export function customerSuggestions(customers: Customer[], orders: Order[]): CustomerSuggestion[] {
  const byName = new Map<string, CustomerSuggestion>();
  const savedIds = new Set(customers.map(c => c.id));
  for (const c of customers) {
    byName.set(normalizeName(c.name), { name: c.name, phone: c.phone, address: c.address, customerId: c.id });
  }
  const recent = [...orders].sort((a, b) => (b.orderDate ?? "").localeCompare(a.orderDate ?? ""));
  for (const o of recent) {
    if (o.customerId && savedIds.has(o.customerId)) continue;
    const key = normalizeName(o.name);
    if (key && !byName.has(key)) byName.set(key, { name: o.name, phone: o.customerPhone, address: o.address });
  }
  return [...byName.values()].sort((a, b) => a.name.localeCompare(b.name, "pt-BR"));
}

export function findCustomer(customers: Customer[], name: string): Customer | undefined {
  const key = normalizeName(name);
  return key ? customers.find(c => normalizeName(c.name) === key) : undefined;
}
