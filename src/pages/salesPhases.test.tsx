// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { cleanup, render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { MemoryRouter } from "react-router-dom";
import type { ReactNode } from "react";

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
  addDocument: vi.fn(() => Promise.resolve("new-id")),
  updateDocument: vi.fn(() => Promise.resolve()),
  deleteDocument: vi.fn(() => Promise.resolve()),
  replaceDocuments: vi.fn(() => Promise.resolve()),
}));

import * as requests from "@requests/requests";
import { Endpoints } from "@data/Endpoints";
import { ThemeProvider } from "@contexts/ThemeContext";
import { ToastProvider } from "@contexts/ToastContext";
import { helpers } from "@helpers/helpers";
import { Sales } from "@pages/Sales";
import { Customers } from "@pages/Customers";
import { SalesOverview } from "@pages/Dashboard/SalesOverview";

function renderPage(page: ReactNode) {
  const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  return render(
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <MemoryRouter>
          <ToastProvider>{page}</ToastProvider>
        </MemoryRouter>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

const base = { channel: "order", orderDate: "2026-12-01", fulfillment: "pickup", deliveryFee: 0, discount: 0, status: "pending", paid: false };
const cakeItem = (quantity: number, unitPrice: number) =>
  ({ kind: "cake", refId: "c1", description: "Chocolate - Aro 15", quantity, unitPrice, unitCost: 20 });

beforeEach(() => {
  vi.clearAllMocks();
  vi.useFakeTimers({ toFake: ["Date"] });
  vi.setSystemTime(new Date(2026, 11, 1, 10, 0)); // 01/12/2026
  db.collections = {
    [Endpoints.ingredients]: [],
    [Endpoints.bundles]: [],
    [Endpoints.cakes]: [],
    [Endpoints.config]: [],
    [Endpoints.customers]: [{ id: "cu1", name: "Maria Silva", phone: "11999990000", address: "Rua B, 2" }],
    [Endpoints.orders]: [
      { ...base, id: "o1", name: "Maria Silva", customerId: "cu1", dueDate: "2026-12-03", dueTime: "14:00", items: [cakeItem(1, 35)], paid: true },
      { ...base, id: "o2", name: "Maria Silva", customerId: "cu1", dueDate: "2026-12-10", channel: "ifood", items: [cakeItem(2, 44)] },
      { ...base, id: "o3", name: "João", customerPhone: "11888887777", dueDate: "2026-12-10", items: [{ kind: "custom", description: "Brigadeiro", quantity: 50, unitPrice: 2, unitCost: 0.8 }], paid: true },
      { ...base, id: "o4", name: "Ana", dueDate: "2026-11-20", items: [cakeItem(1, 100)], paid: true },
      { ...base, id: "o5", name: "Bia", dueDate: "2026-12-12", items: [cakeItem(1, 35)], status: "cancelled" },
    ],
  };
});

afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

describe("Phase 2: sales overview", () => {
  it("shows this month's revenue vs last month, profit, ticket, receivable, best sellers and channels", async () => {
    renderPage(<SalesOverview />);
    const section = await screen.findByRole("region", { name: "Vendas do mês" });

    expect(within(section).getByText("Vendas de dezembro")).toBeTruthy();
    // 35 + 88 + 100 = 223 (cancelled ignored); November 100 → +123%
    expect(within(section).getByText("R$ 223,00")).toBeTruthy();
    expect(within(section).getByText(/▲ 123% vs. mês passado/)).toBeTruthy();
    // profit: 15 + 48 + 60 = 123
    expect(within(section).getByText("R$ 123,00")).toBeTruthy();
    expect(within(section).getByText("3 · R$ 74,34")).toBeTruthy();
    // receivable (any date): o2 = 88
    expect(within(section).getByText("A receber, todos os meses (1)")).toBeTruthy();
    expect(within(section).getByText("R$ 88,00")).toBeTruthy();

    expect(within(section).getByText("Chocolate - Aro 15: 3 un. · R$ 123,00")).toBeTruthy();
    expect(within(section).getByText("Encomenda: 2 pedidos · R$ 135,00")).toBeTruthy();
    expect(within(section).getByText("iFood: 1 pedido · R$ 88,00")).toBeTruthy();
  });
});

describe("Phase 2: sales CSV", () => {
  it("exports the filtered orders", async () => {
    const download = vi.spyOn(helpers, "downloadTextFile").mockImplementation(() => {});
    const user = userEvent.setup();
    renderPage(<Sales />);
    await screen.findByLabelText("Resumo do período");

    await user.click(screen.getByRole("button", { name: /Exportar CSV/ }));
    const [fileName, csv] = download.mock.calls[0];
    expect(fileName).toBe("vendas-2026-12-01.csv");
    const lines = csv.split("\r\n");
    expect(lines).toHaveLength(5); // header + 4 orders of December (cancelled included, as in the list)
    expect(lines.some(l => l.startsWith("03/12/2026;14:00;Maria Silva;"))).toBe(true);
  });
});

describe("Phase 3: calendar", () => {
  it("shows orders on their days, opens an order and creates one on an empty day", async () => {
    const user = userEvent.setup();
    renderPage(<Sales />);
    await screen.findByLabelText("Resumo do período");
    await user.click(screen.getByRole("button", { name: /Calendário/ }));

    const calendar = screen.getByRole("region", { name: "Calendário de pedidos" });
    expect(within(calendar).getByText("Dezembro de 2026")).toBeTruthy();
    const day10 = within(calendar).getByRole("gridcell", { name: "10/12: 2 pedidos" });
    expect(within(day10).getByText("João")).toBeTruthy();
    expect(within(calendar).getByRole("gridcell", { name: "03/12: 1 pedido" })).toBeTruthy();

    await user.click(within(calendar).getByText("14:00 Maria Silva"));
    expect(await screen.findByText("Editar Pedido")).toBeTruthy();
    await user.click(screen.getByRole("button", { name: "Cancelar" }));

    await user.click(within(calendar).getByRole("gridcell", { name: "18/12: 0 pedidos" }));
    // header button + modal title
    await waitFor(() => expect(screen.getAllByText("Novo Pedido").length).toBeGreaterThan(1));
    expect(screen.getByLabelText<HTMLInputElement>(/Entrega \/ retirada/).value).toBe("2026-12-18");

    await user.click(screen.getByRole("button", { name: "Cancelar" }));
    // keyboard: Enter on a focused day also creates an order
    within(calendar).getByRole("gridcell", { name: "19/12: 0 pedidos" }).focus();
    await user.keyboard("{Enter}");
    expect(screen.getByLabelText<HTMLInputElement>(/Entrega \/ retirada/).value).toBe("2026-12-19");
    await user.click(screen.getByRole("button", { name: "Cancelar" }));
    expect(within(calendar).getAllByRole("row")).toHaveLength(6); // weekday header + 5 weeks

    await user.click(within(calendar).getByRole("button", { name: "Mês anterior" }));
    expect(within(calendar).getByText("Novembro de 2026")).toBeTruthy();
    expect(within(calendar).getByText("Ana")).toBeTruthy();
  });
});

describe("Phase 4: customers", () => {
  it("lists saved customers with history and offers to save customers from orders", async () => {
    const user = userEvent.setup();
    renderPage(<Customers />);

    const row = (await screen.findByText("Maria Silva")).closest("tr")!;
    expect(within(row).getByRole("link", { name: "Abrir conversa no WhatsApp com Maria Silva" })).toBeTruthy();
    expect(within(row).getByText("R$ 123,00")).toBeTruthy();
    // last order up to today (03/12 is still ahead on 01/12), next one shown separately
    expect(within(row).getByText("—")).toBeTruthy();
    expect(within(row).getByText("próx. 03/12/2026")).toBeTruthy();

    await user.click(within(row).getByRole("button", { name: "Histórico de Maria Silva" }));
    const history = await screen.findByRole("list", { name: "Histórico de pedidos" });
    expect(within(history).getAllByRole("listitem")).toHaveLength(2);
    expect(within(history).getByText("A receber")).toBeTruthy();
    await user.keyboard("{Escape}");

    const unsaved = screen.getByRole("region", { name: "Clientes de pedidos não salvos" });
    expect(within(unsaved).queryByText("Maria Silva")).toBeNull();
    const joao = within(unsaved).getByText("João").closest("li")!;
    await user.click(within(joao).getByRole("button", { name: /Salvar/ }));
    expect(screen.getByLabelText<HTMLInputElement>(/Telefone/).value).toBe("11888887777");
    await user.click(screen.getByRole("button", { name: "Salvar Cliente" }));

    await waitFor(() => expect(requests.addDocument).toHaveBeenCalledWith(Endpoints.customers, {
      name: "João", phone: "11888887777", address: undefined, notes: undefined,
    }));
  });

  it("rejects a duplicate name", async () => {
    const user = userEvent.setup();
    renderPage(<Customers />);
    await screen.findByText("Maria Silva");
    await user.click(screen.getByRole("button", { name: /Adicionar Cliente/ }));
    await user.type(screen.getByLabelText(/Nome/), "maria silva");
    await user.click(screen.getByRole("button", { name: "Salvar Cliente" }));
    expect(await screen.findByText("Já existe um cliente com este nome.")).toBeTruthy();
    expect(requests.addDocument).not.toHaveBeenCalled();
  });
});
