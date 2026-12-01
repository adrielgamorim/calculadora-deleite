// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { cleanup, render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import type { ReactNode } from "react";

// In-memory Firestore replacement (no Firebase in tests)
const db = vi.hoisted(() => ({ collections: {} as Record<string, Array<Record<string, unknown>>> }));

vi.mock("@requests/requests", () => ({
  getDocuments: vi.fn(async (name: string) => structuredClone(db.collections[name] ?? [])),
  getDocumentById: vi.fn(),
  addDocument: vi.fn(async () => "new-id"),
  updateDocument: vi.fn(async () => undefined),
  deleteDocument: vi.fn(async () => undefined),
  replaceDocuments: vi.fn(async (docs: Array<{ collection: string; id: string; data: Record<string, unknown> }>) => {
    for (const d of docs) {
      const list = db.collections[d.collection];
      list[list.findIndex(x => x.id === d.id)] = { id: d.id, ...d.data };
    }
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

function renderPage(page: ReactNode) {
  const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  return render(
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <ToastProvider>{page}</ToastProvider>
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
    expect(requests.getDocuments).toHaveBeenCalledTimes(3);
    expect(requests.getDocumentById).not.toHaveBeenCalled();
  });

  it("prefills bundle quantities from the recipe and stores only the adjusted ones", async () => {
    useCurrentData();
    const user = userEvent.setup();
    renderPage(<Cakes />);
    await openRowAction(user, "Chocolate", /Editar/);

    const cocoa = screen.getByLabelText("Cacau:") as HTMLInputElement;
    expect(cocoa.value).toBe("100");
    expect((screen.getByLabelText("Leite:") as HTMLInputElement).value).toBe("400");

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

    expect((screen.getByLabelText("Leite:") as HTMLInputElement).value).toBe("300");
    await user.click(screen.getByRole("button", { name: "Restaurar" }));
    expect((screen.getByLabelText("Leite:") as HTMLInputElement).value).toBe("400");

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
    expect(await screen.findByText(/3 documento\(s\) para atualizar: 0 ingrediente\(s\), 1 conjunto\(s\), 2 bolo\(s\)/)).toBeTruthy();
    // c1 never had sugar (cost 0); the recipe now has 30g (4,00/kg → 0,12)
    expect(screen.getByText(/Custos que vão mudar/)).toBeTruthy();
    expect(screen.getByText("Chocolate: R$ 15,00 → R$ 15,12")).toBeTruthy();
    expect(screen.getByText("Bolo Chocolate: Ganache não tinha quantidade de Açúcar; passa a usar a receita.")).toBeTruthy();

    const migrate = screen.getByRole("button", { name: /2\. Migrar 3 documento/ });
    expect((migrate as HTMLButtonElement).disabled).toBe(true);

    await user.click(screen.getByRole("button", { name: /Baixar backup/ }));
    expect(click).toHaveBeenCalled();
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
