// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { cleanup, render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import type { ReactNode } from "react";
import { MemoryRouter } from "react-router-dom";

// In-memory Firestore replacement (no Firebase in tests)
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
  replaceDocuments: vi.fn((docs: Array<{ collection: string; id: string; data: Record<string, unknown> }>) => {
    for (const d of docs) {
      const list = (db.collections[d.collection] ??= []);
      const index = list.findIndex(x => x.id === d.id);
      if (index >= 0) list[index] = { id: d.id, ...d.data };
      else list.push({ id: d.id, ...d.data });
    }
    return Promise.resolve();
  }),
}));

import * as requests from "@requests/requests";
import { Endpoints } from "@data/Endpoints";
import { ThemeProvider } from "@contexts/ThemeContext";
import { ToastProvider } from "@contexts/ToastContext";
import { Cakes } from "@pages/Cakes";
import { Bundles } from "@pages/Bundles";
import { Ingredients } from "@pages/Ingredients";
import { DataMigration } from "@components/DataMigration";
import { ConfigModal } from "@components/ConfigModal";
import { Sizes } from "@pages/Sizes";
import { Menu } from "@pages/Menu";
import { DashboardCalculator } from "@pages/Dashboard/DashboardCalculator";
import { helpers } from "@helpers/helpers";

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

const ingredients = [
  { id: "flour", name: "Farinha", price: 6, quantity: 1, unit: "kg" },
  { id: "cocoa", name: "Cacau", price: 20, quantity: 200, unit: "g" },
  { id: "milk", name: "Leite", price: 5, quantity: 1, unit: "l" },
  { id: "sugar", name: "Açúcar", price: 4, quantity: 1, unit: "kg" },
];

/** Data as stored before the migration. */
function useLegacyData() {
  db.collections = {
    [Endpoints.ingredients]: structuredClone(ingredients),
    // Ganache gained "sugar" after the cakes were saved
    [Endpoints.bundles]: [{ id: "ganache", name: "Ganache", ingredients: ["cocoa", "milk", "sugar"] }],
    [Endpoints.cakes]: [
      {
        id: "c1", name: "Chocolate", frame: "frame15",
        ingredients: [{ ingredientId: "flour", quantity: 500 }],
        bundles: [{ bundleId: "ganache", ingredientQuantities: [{ ingredientId: "cocoa", quantity: 100 }, { ingredientId: "milk", quantity: 400 }] }],
      },
      {
        id: "c2", name: "Chocolate", frame: "frame25",
        bundles: [{ id: "ganache", ingredientQuantities: [{ ingredientId: "cocoa", quantity: 200 }, { ingredientId: "milk", quantity: 400 }, { ingredientId: "sugar", quantity: 30 }] }],
      },
    ],
  };
}

/** Data in the current format (recipe in the bundle). */
function useCurrentData() {
  db.collections = {
    [Endpoints.ingredients]: structuredClone(ingredients),
    [Endpoints.bundles]: [{
      id: "ganache", name: "Ganache",
      ingredients: [{ ingredientId: "cocoa", quantity: 100 }, { ingredientId: "milk", quantity: 400 }],
    }],
    [Endpoints.cakes]: [{
      id: "c1", name: "Chocolate", frame: "frame15",
      ingredients: [{ ingredientId: "flour", quantity: 500 }],
      bundles: [{ id: "ganache", quantityOverrides: [] }],
    }],
    [Endpoints.config]: [{
      id: "cfg", name: "Configurações", conversionRate: 50, ifoodTax: 20, slicePackagingPrice: 1, roundingStrategy: "none",
      frame15PackagingPrice: 5, frame25PackagingPrice: 8, frame35PackagingPrice: 12, priceStaleDays: 90,
    }],
  };
}

beforeEach(() => vi.clearAllMocks());
afterEach(cleanup);

async function openRowAction(user: ReturnType<typeof userEvent.setup>, rowText: string, action: RegExp, index = 0) {
  const row = (await screen.findAllByText(rowText))[index].closest("tr")!;
  await user.click(within(row).getAllByRole("button").at(-1)!);
  await user.click(await screen.findByRole("button", { name: action }));
}

describe("Cakes page", () => {
  it("loads each collection once (no per-document reads) and flags incomplete recipes", async () => {
    useLegacyData();
    renderPage(<Cakes />);

    const badges = await screen.findAllByText("⚠ Revisar");
    expect(badges[0].getAttribute("title")).toBe("Ganache: Açúcar sem quantidade na receita.");
    // ingredients, bundles, cakes, sizes, config: each read once
    expect(requests.getDocuments).toHaveBeenCalledTimes(5);
    expect(requests.getDocumentById).not.toHaveBeenCalled();
  });

  it("prefills bundle quantities from the recipe and stores only the adjusted ones", async () => {
    useCurrentData();
    const user = userEvent.setup();
    renderPage(<Cakes />);
    await openRowAction(user, "Chocolate", /Editar/);

    const cocoa = screen.getByLabelText<HTMLInputElement>("Cacau:");
    expect(cocoa.value).toBe("100");
    expect(screen.getByLabelText<HTMLInputElement>("Leite:").value).toBe("400");

    await user.clear(cocoa);
    await user.type(cocoa, "150");
    expect(screen.getByText(/receita: 100g/)).toBeTruthy();

    await user.click(screen.getByRole("button", { name: "Salvar Alterações" }));
    await waitFor(() => expect(requests.updateDocument).toHaveBeenCalledTimes(1));
    expect(requests.updateDocument).toHaveBeenCalledWith(Endpoints.cakes, "c1", {
      name: "Chocolate",
      frame: "frame15",
      ingredients: [{ ingredientId: "flour", quantity: 500 }],
      bundles: [{ id: "ganache", quantityOverrides: [{ ingredientId: "cocoa", quantity: 150 }] }],
    });
  });

  it("restoring the recipe value removes the override", async () => {
    useCurrentData();
    db.collections[Endpoints.cakes][0].bundles = [{ id: "ganache", quantityOverrides: [{ ingredientId: "milk", quantity: 300 }] }];
    const user = userEvent.setup();
    renderPage(<Cakes />);
    await openRowAction(user, "Chocolate", /Editar/);

    expect(screen.getByLabelText<HTMLInputElement>("Leite:").value).toBe("300");
    await user.click(screen.getByRole("button", { name: "Restaurar" }));
    expect(screen.getByLabelText<HTMLInputElement>("Leite:").value).toBe("400");

    await user.click(screen.getByRole("button", { name: "Salvar Alterações" }));
    await waitFor(() => expect(requests.updateDocument).toHaveBeenCalledTimes(1));
    expect(vi.mocked(requests.updateDocument).mock.calls[0][2]).toMatchObject({
      bundles: [{ id: "ganache", quantityOverrides: [] }],
    });
  });

  it("requires a quantity for extra ingredients and shows an error toast when saving fails", async () => {
    useCurrentData();
    db.collections[Endpoints.cakes][0].ingredients = [{ ingredientId: "flour", quantity: 0 }];
    const user = userEvent.setup();
    renderPage(<Cakes />);
    await openRowAction(user, "Chocolate", /Editar/);

    const save = screen.getByRole("button", { name: "Salvar Alterações" });
    await user.click(save);
    expect(await screen.findByText("Informe uma quantidade maior que 0 para: Farinha.")).toBeTruthy();
    expect(requests.updateDocument).not.toHaveBeenCalled();

    const flour = screen.getByLabelText("Farinha:");
    await user.clear(flour);
    await user.type(flour, "500");
    vi.mocked(requests.updateDocument).mockRejectedValueOnce(new Error("permission-denied"));
    await user.click(save);
    expect(await screen.findByText("Erro ao salvar o bolo. Tente novamente.")).toBeTruthy();
  });
});

describe("Bundles page", () => {
  it("edits the base recipe", async () => {
    useCurrentData();
    const user = userEvent.setup();
    renderPage(<Bundles />);

    expect(await screen.findByText(/Cacau \(100g\)/)).toBeTruthy();
    await openRowAction(user, "Ganache", /Editar/);

    const milk = screen.getByLabelText("Leite:");
    await user.clear(milk);
    await user.type(milk, "500");
    await user.click(screen.getByRole("button", { name: "Salvar Alterações" }));

    await waitFor(() => expect(requests.updateDocument).toHaveBeenCalledTimes(1));
    expect(requests.updateDocument).toHaveBeenCalledWith(Endpoints.bundles, "ganache", {
      name: "Ganache",
      ingredients: [{ ingredientId: "cocoa", quantity: 100 }, { ingredientId: "milk", quantity: 500 }],
    });
    expect(await screen.findByText(/Os bolos que usam este conjunto já seguem a nova receita/)).toBeTruthy();
  });

  it("requires every recipe quantity", async () => {
    useLegacyData();
    const user = userEvent.setup();
    renderPage(<Bundles />);
    await openRowAction(user, "Ganache", /Editar/);

    await user.click(screen.getByRole("button", { name: "Salvar Alterações" }));
    expect(await screen.findByText("Informe a quantidade da receita para: Cacau, Leite, Açúcar.")).toBeTruthy();
    expect(requests.updateDocument).not.toHaveBeenCalled();
  });
});

describe("Ingredients page", () => {
  it("rejects renaming to an existing name, ignoring case and accents", async () => {
    useCurrentData();
    const user = userEvent.setup();
    renderPage(<Ingredients />);
    await openRowAction(user, "Farinha", /Editar/);

    const name = screen.getByLabelText(/Nome/);
    await user.clear(name);
    await user.type(name, "acucar");
    await user.click(screen.getByRole("button", { name: "Salvar Alterações" }));

    expect(await screen.findByText("Já existe um ingrediente com este nome.")).toBeTruthy();
    expect(requests.updateDocument).not.toHaveBeenCalled();
  });

  it("prevents deleting an ingredient used in a bundle without refetching collections", async () => {
    useCurrentData();
    const user = userEvent.setup();
    renderPage(<Ingredients />);
    await screen.findByText("Cacau");
    const callsBefore = vi.mocked(requests.getDocuments).mock.calls.length;

    await openRowAction(user, "Cacau", /Deletar/);

    expect(await screen.findByText(/está sendo usado em um conjunto/)).toBeTruthy();
    expect(requests.deleteDocument).not.toHaveBeenCalled();
    expect(vi.mocked(requests.getDocuments).mock.calls.length).toBe(callsBefore);
  });
});

describe("Data migration", () => {
  it("requires a backup, migrates, and then reports nothing left to migrate", async () => {
    useLegacyData();
    URL.createObjectURL = vi.fn(() => "blob:backup");
    URL.revokeObjectURL = vi.fn();
    const click = vi.spyOn(HTMLAnchorElement.prototype, "click").mockImplementation(() => {});
    const user = userEvent.setup();
    renderPage(<DataMigration />);

    await user.click(screen.getByRole("button", { name: "Verificar dados" }));
    expect(await screen.findByText(/6 documento\(s\) para atualizar: 0 ingrediente\(s\), 1 conjunto\(s\), 2 bolo\(s\), 3 tamanho\(s\)/)).toBeTruthy();
    // c1 never had sugar (cost 0); the recipe now has 30g (4,00/kg → 0,12)
    expect(screen.getByText(/Custos que vão mudar/)).toBeTruthy();
    expect(screen.getByText("Chocolate: R$ 15,00 → R$ 15,12")).toBeTruthy();
    expect(screen.getByText("Bolo Chocolate: Ganache não tinha quantidade de Açúcar; passa a usar a receita.")).toBeTruthy();

    const migrate = screen.getByRole("button", { name: /2\. Migrar 6 documento/ });
    expect((migrate as HTMLButtonElement).disabled).toBe(true);

    await user.click(screen.getByRole("button", { name: "1. Baixar backup (JSON)" }));
    await waitFor(() => expect(click).toHaveBeenCalled());
    // The backup has every collection, sales and customers included
    expect(requests.getDocuments).toHaveBeenCalledWith(Endpoints.orders);
    expect(requests.getDocuments).toHaveBeenCalledWith(Endpoints.customers);
    await waitFor(() => expect((migrate as HTMLButtonElement).disabled).toBe(false));
    await user.click(migrate);
    await user.click(screen.getByRole("button", { name: "Confirmar migração" }));

    expect(await screen.findByText(/Os dados já estão no formato atual/)).toBeTruthy();
    expect(requests.replaceDocuments).toHaveBeenCalledTimes(1);
    expect(db.collections[Endpoints.bundles][0]).toEqual({
      id: "ganache",
      name: "Ganache",
      // sugar: only one cake had it (30g)
      ingredients: [
        { ingredientId: "cocoa", quantity: 100 },
        { ingredientId: "milk", quantity: 400 },
        { ingredientId: "sugar", quantity: 30 },
      ],
    });
    expect(db.collections[Endpoints.cakes][1].bundles).toEqual([
      { id: "ganache", quantityOverrides: [{ ingredientId: "cocoa", quantity: 200 }] },
    ]);
  });
});

describe("Sizes page", () => {
  it("shows the legacy frames and stores them before the first change", async () => {
    useCurrentData();
    const user = userEvent.setup();
    renderPage(<Sizes />);

    expect(await screen.findByText("Aro 15")).toBeTruthy();
    expect(screen.getByText("R$ 5,00")).toBeTruthy();

    await user.click(screen.getByRole("button", { name: /Adicionar Tamanho/ }));
    await user.type(screen.getByLabelText(/Nome/), "Aro 20");
    await user.type(screen.getByLabelText(/Fatias/), "10");
    await user.type(screen.getByLabelText(/Embalagem/), "6,50");
    await user.click(screen.getAllByRole("button", { name: "Adicionar Tamanho" }).at(-1)!);

    await waitFor(() => expect(requests.addDocument).toHaveBeenCalledTimes(1));
    expect(vi.mocked(requests.replaceDocuments).mock.calls[0][0].map(d => d.id)).toEqual(["frame15", "frame25", "frame35"]);
    expect(requests.addDocument).toHaveBeenCalledWith(Endpoints.sizes, { name: "Aro 20", slices: 10, packagingPrice: 6.5 });
  });

  it("does not delete a size used by a cake", async () => {
    useCurrentData();
    const user = userEvent.setup();
    renderPage(<Sizes />);
    await openRowAction(user, "Aro 15", /Deletar/);
    expect(await screen.findByText(/está sendo usado em um bolo/)).toBeTruthy();
    expect(requests.deleteDocument).not.toHaveBeenCalled();
  });
});

describe("Cake duplication", () => {
  it("prefills a copy and saves it as a new cake", async () => {
    useCurrentData();
    const user = userEvent.setup();
    renderPage(<Cakes />);
    await openRowAction(user, "Chocolate", /Duplicar/);

    expect(screen.getByText("Duplicar Bolo")).toBeTruthy();
    expect(screen.getByLabelText<HTMLInputElement>(/Nome/).value).toBe("Chocolate (cópia)");
    await user.selectOptions(screen.getByLabelText(/Tamanho/), "frame25");
    await user.click(screen.getByRole("button", { name: "Salvar cópia" }));

    await waitFor(() => expect(requests.addDocument).toHaveBeenCalledTimes(1));
    expect(requests.addDocument).toHaveBeenCalledWith(Endpoints.cakes, {
      name: "Chocolate (cópia)",
      frame: "frame25",
      prepMinutes: undefined,
      ingredients: [{ ingredientId: "flour", quantity: 500 }],
      bundles: [{ id: "ganache", quantityOverrides: [] }],
    });
  });
});

describe("Calculator", () => {
  it("shows profit, exports CSV and simulates an ingredient price", async () => {
    useCurrentData();
    const download = vi.spyOn(helpers, "downloadTextFile").mockImplementation(() => {});
    const user = userEvent.setup();
    renderPage(<DashboardCalculator />);

    // cost 15 → 15 / 0,50 = 30 + packaging 5 = 35; profit 35 − 20 = 15; iFood 35 / 0,8 = 43,75
    const row = (await screen.findByText("Chocolate")).closest("tr")!;
    expect(within(row).getByText("R$ 35,00")).toBeTruthy();
    expect(within(row).getAllByText("R$ 15,00")).toHaveLength(2); // total cost and profit
    expect(within(row).getByText("R$ 43,75")).toBeTruthy();

    await user.click(screen.getByRole("button", { name: /Exportar CSV/ }));
    const [fileName, csv] = download.mock.calls[0];
    expect(fileName).toMatch(/^precos-.*\.csv$/);
    expect(csv).toContain("Chocolate;Aro 15;15;35;");

    await user.click(screen.getByRole("button", { name: /Simular preço/ }));
    await user.selectOptions(screen.getByLabelText("Ingrediente"), "milk");
    await user.type(screen.getByLabelText(/Novo preço/), "10");
    // milk 400ml: +2,00 cost → +4,00 price
    expect(await screen.findByText("+ R$ 4,00")).toBeTruthy();

    // A negative price is reported, not shown as "no cake uses it"
    await user.clear(screen.getByLabelText(/Novo preço/));
    await user.type(screen.getByLabelText(/Novo preço/), "-5");
    expect(screen.getByText("Informe um preço válido (0 ou mais).")).toBeTruthy();
    expect(screen.queryByText("Nenhum bolo usa este ingrediente.")).toBeNull();
  });
});

describe("Menu", () => {
  it("lists selling prices by size and prints", async () => {
    useCurrentData();
    const print = vi.fn();
    window.print = print;
    const user = userEvent.setup();
    renderPage(<Menu />);

    expect(await screen.findByRole("heading", { name: "Aro 15" })).toBeTruthy();
    const row = screen.getByText("Chocolate").closest("tr")!;
    expect(within(row).getByText("R$ 35,00")).toBeTruthy();
    expect(screen.queryByText("iFood")).toBeNull();

    await user.click(screen.getByLabelText("Preços iFood"));
    expect(within(row).getByText("R$ 43,75")).toBeTruthy();
    await user.click(screen.getByRole("button", { name: /Imprimir/ }));
    expect(print).toHaveBeenCalled();
  });
});

describe("Ingredient price history", () => {
  it("flags undated prices and records the previous price on change", async () => {
    useCurrentData();
    const user = userEvent.setup();
    renderPage(<Ingredients />);

    expect((await screen.findAllByText("Desatualizado")).length).toBe(4);
    await openRowAction(user, "Farinha", /Editar/);
    const price = screen.getByLabelText(/Preço/);
    await user.clear(price);
    await user.type(price, "7,50");
    await user.click(screen.getByRole("button", { name: "Salvar Alterações" }));

    await waitFor(() => expect(requests.updateDocument).toHaveBeenCalledTimes(1));
    const saved = vi.mocked(requests.updateDocument).mock.calls[0][2] as Record<string, unknown>;
    expect(saved).toMatchObject({ name: "Farinha", price: 7.5, priceHistory: [{ price: 6, quantity: 1, date: "" }] });
    expect(typeof saved.priceUpdatedAt).toBe("string");
  });
});

describe("Config modal", () => {
  it("reports an invalid number instead of keeping the old value, and saves only once on a double click", async () => {
    db.collections = { [Endpoints.config]: [] }; // no config document yet
    let resolveAdd: (id: string) => void = () => undefined;
    vi.mocked(requests.addDocument).mockImplementationOnce(() => new Promise<string>(resolve => { resolveAdd = resolve; }));
    const user = userEvent.setup();
    renderPage(<ConfigModal isOpen onClose={() => undefined} />);

    const ifood = await screen.findByLabelText("Taxa do iFood (%)");
    await user.clear(ifood);
    await user.type(ifood, "abc");
    await user.click(screen.getByRole("button", { name: "Salvar Configurações" }));
    expect(await screen.findByText("Taxa do iFood (%): valor inválido.")).toBeTruthy();
    expect(requests.addDocument).not.toHaveBeenCalled();

    await user.clear(ifood);
    await user.type(ifood, "20");
    await user.dblClick(screen.getByRole("button", { name: "Salvar Configurações" }));
    resolveAdd("cfg");
    await screen.findByText("Configurações salvas com sucesso!");
    expect(requests.addDocument).toHaveBeenCalledTimes(1);
  });
});
