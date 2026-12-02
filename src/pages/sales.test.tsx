// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { act, cleanup, render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { MemoryRouter } from "react-router-dom";

const db = vi.hoisted(() => {
  const collections: Record<string, Array<Record<string, unknown>>> = {};
  return { collections };
});

vi.mock("@requests/requests", () => ({
  getDocuments: vi.fn((name: string) => Promise.resolve(structuredClone(db.collections[name] ?? []))),
  getDocumentById: vi.fn(),
  subscribeDocuments: vi.fn((name: string, onData: (docs: unknown[]) => void) => {
    onData(structuredClone(db.collections[name] ?? []));
    return () => undefined;
  }),
  addDocument: vi.fn((name: string) => Promise.resolve(name === "/customers/" ? "customer-1" : "order-1")),
  updateDocument: vi.fn(() => Promise.resolve()),
  deleteDocument: vi.fn(() => Promise.resolve()),
  replaceDocuments: vi.fn(() => Promise.resolve()),
}));

import * as requests from "@requests/requests";
import { Endpoints } from "@data/Endpoints";
import { ThemeProvider } from "@contexts/ThemeContext";
import { ToastProvider } from "@contexts/ToastContext";
import { Sales } from "@pages/Sales";

function renderSales() {
  const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  return render(
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <MemoryRouter>
          <ToastProvider>
            <Sales />
          </ToastProvider>
        </MemoryRouter>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

const baseOrder = {
  channel: "order", orderDate: "2026-12-01", fulfillment: "pickup", deliveryFee: 0, discount: 0, paid: false,
};

beforeEach(() => {
  vi.clearAllMocks();
  vi.useFakeTimers({ toFake: ["Date"] });
  vi.setSystemTime(new Date(2026, 11, 1, 10, 0)); // 01/12/2026
  db.collections = {
    [Endpoints.ingredients]: [
      { id: "flour", name: "Farinha", price: 6, quantity: 1, unit: "kg" },
      { id: "cocoa", name: "Cacau", price: 20, quantity: 200, unit: "g" },
      { id: "milk", name: "Leite", price: 5, quantity: 1, unit: "l" },
    ],
    [Endpoints.bundles]: [{ id: "ganache", name: "Ganache", ingredients: [{ ingredientId: "cocoa", quantity: 100 }, { ingredientId: "milk", quantity: 400 }] }],
    [Endpoints.cakes]: [{ id: "c1", name: "Chocolate", frame: "frame15", ingredients: [{ ingredientId: "flour", quantity: 500 }], bundles: [{ id: "ganache", quantityOverrides: [] }] }],
    [Endpoints.config]: [{
      id: "cfg", name: "Configurações", conversionRate: 50, ifoodTax: 20, slicePackagingPrice: 1, roundingStrategy: "none",
      frame15PackagingPrice: 5, frame25PackagingPrice: 8, frame35PackagingPrice: 12,
    }],
    [Endpoints.customers]: [{ id: "cu1", name: "Maria Silva", phone: "11999990000" }],
    [Endpoints.orders]: [
      { ...baseOrder, id: "o1", name: "Ana", customerPhone: "(11) 98765-4321", dueDate: "2026-12-02", dueTime: "14:00",
        items: [{ kind: "cake", refId: "c1", description: "Chocolate - Aro 15", quantity: 1, unitPrice: 35, unitCost: 20 }], status: "pending" },
      { ...baseOrder, id: "o2", name: "Bruno", dueDate: "2026-11-28", paid: true,
        items: [{ kind: "custom", description: "Brigadeiro", quantity: 50, unitPrice: 2, unitCost: 0.8 }], status: "pending" },
      { ...baseOrder, id: "o3", name: "Carla", dueDate: "2026-12-10", paid: true,
        items: [{ kind: "custom", description: "Torta", quantity: 1, unitPrice: 80 }], status: "delivered" },
      { ...baseOrder, id: "o4", name: "Dani", dueDate: "2026-12-05",
        items: [{ kind: "custom", description: "Bolo de pote", quantity: 3, unitPrice: 12 }], status: "cancelled" },
    ],
  };
});

afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

describe("Sales page", () => {
  it("shows orders changed elsewhere as soon as the listener reports them", async () => {
    renderSales();
    const upcoming = await screen.findByRole("region", { name: "Próximas entregas" });
    expect(within(upcoming).queryByText("Eva")).toBeNull();

    const onOrders = vi.mocked(requests.subscribeDocuments).mock.calls.find(([name]) => name === Endpoints.orders)![1];
    act(() => onOrders([
      ...structuredClone(db.collections[Endpoints.orders]),
      { ...baseOrder, id: "o5", name: "Eva", dueDate: "2026-12-03", status: "pending",
        items: [{ kind: "custom", description: "Torta", quantity: 1, unitPrice: 80 }] },
    ]));
    expect(await within(upcoming).findByText("Eva")).toBeTruthy();
    expect(requests.subscribeDocuments).toHaveBeenCalledTimes(2); // orders + customers, once each
  });

  it("shows upcoming deliveries with a WhatsApp link and marks one as delivered", async () => {
    const user = userEvent.setup();
    renderSales();

    const upcoming = await screen.findByRole("region", { name: "Próximas entregas" });
    expect(within(upcoming).getByText("Atrasados")).toBeTruthy();
    expect(within(upcoming).getByText(/^Amanhã/)).toBeTruthy();
    // cancelled and delivered orders are not listed
    expect(within(upcoming).queryByText("Dani")).toBeNull();
    expect(within(upcoming).queryByText("Carla")).toBeNull();

    const whatsapp = within(upcoming).getByRole("link", { name: "Abrir conversa no WhatsApp com Ana" });
    expect(whatsapp.getAttribute("href")).toMatch(/^https:\/\/wa\.me\/5511987654321\?text=Ol%C3%A1%2C%20Ana!/);
    expect(whatsapp.getAttribute("target")).toBe("_blank");

    const anaRow = within(upcoming).getByText("Ana").closest("li")!;
    await user.click(within(anaRow).getByRole("button", { name: "Marcar entregue" }));
    await waitFor(() => expect(requests.updateDocument).toHaveBeenCalledWith(Endpoints.orders, "o1", { status: "delivered" }));
  });

  it("summarizes the period ignoring cancelled orders", async () => {
    renderSales();
    const summary = await screen.findByLabelText("Resumo do período");
    // this month: o1 35 + o3 80 (o2 is November, o4 cancelled)
    expect(within(summary).getByText("2")).toBeTruthy();
    expect(within(summary).getByText("R$ 115,00")).toBeTruthy();
    expect(within(summary).getByText("R$ 95,00")).toBeTruthy(); // profit 15 + 80 (no cost)
    expect(within(summary).getByText("R$ 35,00")).toBeTruthy(); // receivable: o1
  });

  it("filters by status and search", async () => {
    const user = userEvent.setup();
    renderSales();
    await screen.findByLabelText("Resumo do período");

    await user.selectOptions(screen.getByLabelText("Período"), "all");
    expect(screen.getAllByRole("row")).toHaveLength(5); // header + 4

    await user.selectOptions(screen.getByLabelText("Filtrar pagamento"), "unpaid");
    expect(screen.getAllByRole("row")).toHaveLength(3); // Ana, Dani

    await user.type(screen.getByTitle("Buscar cliente, telefone ou item."), "pote");
    expect(screen.getAllByRole("row")).toHaveLength(2);
    expect(screen.getByText("3× Bolo de pote")).toBeTruthy();
  });

  it("creates an order with a cake from the calculator, a custom item and a new customer", async () => {
    const user = userEvent.setup();
    renderSales();
    await screen.findByLabelText("Resumo do período");
    await user.click(screen.getByRole("button", { name: /Novo Pedido/ }));

    await user.type(screen.getByLabelText(/Cliente/), "Joana");
    await user.type(screen.getByLabelText(/Telefone/), "11912345678");
    expect(screen.getByRole("link", { name: "Abrir conversa no WhatsApp com Joana" }).getAttribute("href")).toBe("https://wa.me/5511912345678");
    await user.click(screen.getByLabelText("Salvar como cliente"));
    await user.clear(screen.getByLabelText(/Entrega \/ retirada/));
    await user.type(screen.getByLabelText(/Entrega \/ retirada/), "2026-12-08");

    // item 1: cake → price from the calculator (cost 15 → 30 + packaging 5)
    await user.selectOptions(screen.getByLabelText("Bolo do item 1"), "c1");
    expect(screen.getByLabelText<HTMLInputElement>("Preço do item 1").value).toBe("35");

    // item 2: custom
    await user.click(screen.getByRole("button", { name: /Adicionar item/ }));
    await user.selectOptions(screen.getByLabelText("Tipo do item 2"), "custom");
    await user.type(screen.getByLabelText("Descrição do item 2"), "Brigadeiro");
    await user.clear(screen.getByLabelText("Quantidade do item 2"));
    await user.type(screen.getByLabelText("Quantidade do item 2"), "50");
    await user.type(screen.getByLabelText("Preço do item 2"), "2,50");

    const totals = screen.getByLabelText("Totais do pedido");
    expect(within(totals).getByText("R$ 160,00")).toBeTruthy();

    await user.click(screen.getByRole("button", { name: "Salvar Pedido" }));

    await waitFor(() => expect(requests.addDocument).toHaveBeenCalledTimes(2));
    expect(requests.addDocument).toHaveBeenNthCalledWith(1, Endpoints.customers, { name: "Joana", phone: "11912345678", address: undefined });
    const [, saved] = vi.mocked(requests.addDocument).mock.calls[1];
    expect(saved).toMatchObject({
      name: "Joana",
      customerPhone: "11912345678",
      customerId: "customer-1",
      dueDate: "2026-12-08",
      status: "pending",
      paid: false,
      items: [
        { kind: "cake", refId: "c1", description: "Chocolate - Aro 15", quantity: 1, unitPrice: 35, unitCost: 20 },
        { kind: "custom", description: "Brigadeiro", quantity: 50, unitPrice: 2.5, unitCost: undefined },
      ],
    });
  });

  it("autocompletes a saved customer without offering to save again", async () => {
    const user = userEvent.setup();
    renderSales();
    await screen.findByLabelText("Resumo do período");
    await user.click(screen.getByRole("button", { name: /Novo Pedido/ }));

    await user.type(screen.getByLabelText(/Cliente/), "Maria Silva");
    expect(screen.getByLabelText<HTMLInputElement>(/Telefone/).value).toBe("11999990000");
    expect(screen.queryByLabelText("Salvar como cliente")).toBeNull();
  });

  it("does not keep a shorter customer's phone while typing a longer name", async () => {
    db.collections[Endpoints.customers].push({ id: "cu2", name: "Maria", phone: "11911112222" });
    const user = userEvent.setup();
    renderSales();
    await screen.findByLabelText("Resumo do período");
    await user.click(screen.getByRole("button", { name: /Novo Pedido/ }));

    await user.type(screen.getByLabelText(/Cliente/), "Maria");
    expect(screen.getByLabelText<HTMLInputElement>(/Telefone/).value).toBe("11911112222");
    await user.type(screen.getByLabelText(/Cliente/), " Silva");
    expect(screen.getByLabelText<HTMLInputElement>(/Telefone/).value).toBe("11999990000");
    await user.type(screen.getByLabelText(/Cliente/), "na");
    expect(screen.getByLabelText<HTMLInputElement>(/Telefone/).value).toBe("");
  });

  it("re-prices suggested items when the channel changes, keeping edited prices", async () => {
    const user = userEvent.setup();
    renderSales();
    await screen.findByLabelText("Resumo do período");
    await user.click(screen.getByRole("button", { name: /Novo Pedido/ }));

    await user.selectOptions(screen.getByLabelText("Bolo do item 1"), "c1");
    await user.click(screen.getByRole("button", { name: /Adicionar item/ }));
    await user.selectOptions(screen.getByLabelText("Bolo do item 2"), "c1");
    await user.clear(screen.getByLabelText("Preço do item 2"));
    await user.type(screen.getByLabelText("Preço do item 2"), "40");

    await user.selectOptions(screen.getByLabelText("Canal"), "ifood");
    expect(screen.getByLabelText<HTMLInputElement>("Preço do item 1").value).toBe("43,75");
    expect(screen.getByLabelText<HTMLInputElement>("Preço do item 2").value).toBe("40");
    // The iFood commission (20% of 83,75) is shown and not counted as profit
    const totals = screen.getByLabelText("Totais do pedido");
    expect(within(totals).getByText("Comissão iFood (20%)")).toBeTruthy();
    expect(within(totals).getByText("- R$ 16,75")).toBeTruthy();
  });

  it("sells a slice at the slice price and re-prices it for iFood", async () => {
    const user = userEvent.setup();
    renderSales();
    await screen.findByLabelText("Resumo do período");
    await user.click(screen.getByRole("button", { name: /Novo Pedido/ }));
    await user.type(screen.getByLabelText(/Cliente/), "Joana");

    // cost 15 / 8 slices = 1,875 → ×2 = 3,75 + slice packaging 1 = 4,75; iFood 4,75 / 0,8 = 5,94
    await user.selectOptions(screen.getByLabelText("Tipo do item 1"), "slice");
    await user.selectOptions(screen.getByLabelText("Bolo do item 1"), "c1");
    expect(screen.getByLabelText<HTMLInputElement>("Preço do item 1").value).toBe("4,75");
    await user.selectOptions(screen.getByLabelText("Canal"), "ifood");
    expect(screen.getByLabelText<HTMLInputElement>("Preço do item 1").value).toBe("5,94");

    await user.click(screen.getByRole("button", { name: "Salvar Pedido" }));
    await waitFor(() => expect(requests.addDocument).toHaveBeenCalled());
    const [, saved] = vi.mocked(requests.addDocument).mock.calls.at(-1)!;
    const [item] = (saved as unknown as { items: Array<Record<string, unknown>> }).items;
    expect(item).toMatchObject({ kind: "slice", refId: "c1", description: "Chocolate - fatia", unitPrice: 5.94 });
    expect(item.unitCost).toBeCloseTo(2.875);
  });

  it("keeps the link of an item whose kind this version does not know", async () => {
    db.collections[Endpoints.orders][0].items = [{ kind: "future", refId: "c1", description: "Chocolate - mini", quantity: 1, unitPrice: 20 }];
    const user = userEvent.setup();
    renderSales();
    await screen.findByLabelText("Resumo do período");
    await user.selectOptions(screen.getByLabelText("Período"), "all");
    const row = screen.getAllByText("1× Chocolate - mini").map(e => e.closest("tr")).find(Boolean)!;
    await user.click(within(row).getAllByRole("button").at(-1)!);
    await user.click(await screen.findByRole("button", { name: /Editar/ }));
    await user.click(screen.getByRole("button", { name: "Salvar Alterações" }));

    await waitFor(() => expect(requests.updateDocument).toHaveBeenCalled());
    const [, , saved] = vi.mocked(requests.updateDocument).mock.calls.at(-1)!;
    expect((saved as unknown as { items: unknown[] }).items[0]).toMatchObject({ kind: "custom", refId: "c1", description: "Chocolate - mini" });
  });

  it("shows the saved description of an item whose cake was removed", async () => {
    db.collections[Endpoints.orders][0].items = [{ kind: "cake", refId: "gone", description: "Red Velvet - Aro 25", quantity: 1, unitPrice: 90 }];
    const user = userEvent.setup();
    renderSales();
    await screen.findByLabelText("Resumo do período");
    await user.selectOptions(screen.getByLabelText("Período"), "all");
    const row = screen.getAllByText("1× Red Velvet - Aro 25").map(e => e.closest("tr")).find(Boolean)!;
    await user.click(within(row).getAllByRole("button").at(-1)!);
    await user.click(await screen.findByRole("button", { name: /Editar/ }));

    const select = screen.getByLabelText<HTMLSelectElement>("Bolo do item 1");
    expect(select.selectedOptions[0].textContent).toBe("Red Velvet - Aro 25 (removido)");
    // no cost → profit marked as overestimated in the list
    expect(within(row).getByTitle(/lucro está superestimado/)).toBeTruthy();
  });

  it("validates before saving", async () => {
    const user = userEvent.setup();
    renderSales();
    await screen.findByLabelText("Resumo do período");
    await user.click(screen.getByRole("button", { name: /Novo Pedido/ }));
    await user.click(screen.getByRole("button", { name: "Salvar Pedido" }));

    expect(await screen.findByText("Informe o nome do cliente.")).toBeTruthy();
    expect(screen.getByText("Item 1: informe a descrição.")).toBeTruthy();
    expect(requests.addDocument).not.toHaveBeenCalled();
  });
});
