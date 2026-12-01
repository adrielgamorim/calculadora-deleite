import { describe, expect, it } from "vitest";
import type { Bundle } from "@models/Bundle";
import type { Cake } from "@models/Cake";
import type { Ingredient } from "@models/Ingredient";
import { Endpoints } from "@data/Endpoints";
import { planMigration, stableStringify, type RawData } from "@domain/migration";

function legacyData(): RawData {
  return {
    ingredients: [
      { id: "flour", name: "Farinha", price: 6, quantity: 1, unit: "kg" },
      { id: "cocoa", name: "Cacau", price: 20, quantity: 200, unit: "g" },
      { id: "milk", name: "Leite", price: 5, quantity: 1, unit: "l" },
      { id: "sugar", name: "Açúcar", price: "4,00", quantity: 1, unit: "kg" } as unknown as Ingredient,
    ],
    bundles: [
      { id: "ganache", name: "Ganache", ingredients: ["cocoa", "milk"] } as unknown as Bundle,
      { id: "unused", name: "Calda", ingredients: [{ id: "sugar", name: "Açúcar", quantity: 1 }] } as unknown as Bundle,
    ],
    cakes: [
      {
        id: "c15", name: "Chocolate", frame: "frame15",
        ingredients: [{ ingredientId: "flour", quantity: 500 }],
        bundles: [{ id: "ganache", ingredientQuantities: [{ ingredientId: "cocoa", quantity: 100 }, { ingredientId: "milk", quantity: 400 }] }],
      },
      {
        id: "c25", name: "Chocolate", frame: "frame25",
        bundles: [{ bundleId: "ganache", ingredientQuantities: [{ ingredientId: "cocoa", quantity: 200 }, { ingredientId: "milk", quantity: 400 }] }],
      },
      {
        id: "c35", name: "Trufado", frame: "frame35",
        bundles: [{ id: "ganache", ingredientQuantities: [{ ingredientId: { id: "cocoa" }, quantity: 100 }, { ingredientId: "milk", quantity: 400 }] }],
      },
    ] as unknown as Cake[],
  };
}

const find = (plan: ReturnType<typeof planMigration>, id: string) => plan.updates.find(u => u.id === id);

describe("stableStringify", () => {
  it("ignores key order", () => {
    expect(stableStringify({ b: 1, a: [{ y: 2, x: 1 }] })).toBe(stableStringify({ a: [{ x: 1, y: 2 }], b: 1 }));
  });
});

describe("planMigration", () => {
  it("builds the bundle recipe from the most common quantity", () => {
    const plan = planMigration(legacyData());
    expect(find(plan, "ganache")?.data).toEqual({
      name: "Ganache",
      ingredients: [{ ingredientId: "cocoa", quantity: 100 }, { ingredientId: "milk", quantity: 400 }],
    });
  });

  it("keeps only the quantities that differ from the recipe as overrides", () => {
    const plan = planMigration(legacyData());
    expect(find(plan, "c15")?.data).toEqual({
      name: "Chocolate",
      frame: "frame15",
      ingredients: [{ ingredientId: "flour", quantity: 500 }],
      bundles: [{ id: "ganache", quantityOverrides: [] }],
    });
    expect(find(plan, "c25")?.data.bundles).toEqual([
      { id: "ganache", quantityOverrides: [{ ingredientId: "cocoa", quantity: 200 }] },
    ]);
    expect(find(plan, "c35")?.data.bundles).toEqual([{ id: "ganache", quantityOverrides: [] }]);
  });

  it("preserves the cost of every consistent cake", () => {
    expect(planMigration(legacyData()).costChanges).toEqual([]);
  });

  it("fixes ingredient numbers and warns about bundles without any quantity", () => {
    const plan = planMigration(legacyData());
    expect(find(plan, "sugar")?.data).toEqual({ name: "Açúcar", price: 4, quantity: 1, unit: "kg" });
    expect(find(plan, "unused")?.data).toEqual({ name: "Calda", ingredients: [{ ingredientId: "sugar", quantity: 0 }] });
    expect(plan.warnings).toContain("Conjunto Calda: nenhum bolo tem quantidade para Açúcar. Preencha a receita.");
    expect(find(plan, "flour")).toBeUndefined();
  });

  it("reports cost changes for inconsistent legacy cakes", () => {
    const data = legacyData();
    // milk never filled in this cake (cost 0 before) → now uses the recipe (400ml = 2,00)
    // flour is no longer in the bundle but was being charged (3,00) → stops being charged
    data.cakes.push({
      id: "bad", name: "Inconsistente", frame: "frame15",
      bundles: [{ id: "ganache", ingredientQuantities: [{ ingredientId: "cocoa", quantity: 100 }, { ingredientId: "flour", quantity: 500 }] }],
    } as unknown as Cake);

    const plan = planMigration(data);
    expect(plan.costChanges).toHaveLength(1);
    expect(plan.costChanges[0].cakeName).toBe("Inconsistente");
    expect(plan.costChanges[0].before).toBeCloseTo(13);
    expect(plan.costChanges[0].after).toBeCloseTo(12);
    expect(plan.warnings).toContain("Bolo Inconsistente: Ganache não tinha quantidade de Leite; passa a usar a receita.");
    expect(plan.warnings).toContain("Bolo Inconsistente: Farinha não faz mais parte de Ganache e deixa de ser cobrado.");
  });

  it("is idempotent: migrated data needs no further updates", () => {
    const first = planMigration(legacyData());
    const migrated = legacyData();
    migrated.sizes = [];
    for (const update of first.updates) {
      const list = (update.collection === Endpoints.ingredients ? migrated.ingredients
        : update.collection === Endpoints.bundles ? migrated.bundles
        : update.collection === Endpoints.sizes ? migrated.sizes
        : migrated.cakes) as unknown as Array<Record<string, unknown>>;
      const index = list.findIndex(d => d.id === update.id);
      if (index >= 0) list[index] = { id: update.id, ...update.data };
      else list.push({ id: update.id, ...update.data });
    }
    const second = planMigration(migrated);
    expect(second.updates).toEqual([]);
    expect(second.costChanges).toEqual([]);
  });

  it("creates the three legacy sizes from the config packaging prices", () => {
    const data = legacyData();
    data.config = { name: "Configurações", conversionRate: 40, frame15PackagingPrice: 5, frame25PackagingPrice: 8, frame35PackagingPrice: 12, slicePackagingPrice: 1, ifoodTax: 0, roundingStrategy: "none" };
    const plan = planMigration(data);
    expect(plan.updates.filter(u => u.collection === Endpoints.sizes)).toEqual([
      { collection: Endpoints.sizes, id: "frame15", name: "Aro 15", data: { name: "Aro 15", slices: 8, packagingPrice: 5 } },
      { collection: Endpoints.sizes, id: "frame25", name: "Aro 25", data: { name: "Aro 25", slices: 12, packagingPrice: 8 } },
      { collection: Endpoints.sizes, id: "frame35", name: "Aro 35", data: { name: "Aro 35", slices: 16, packagingPrice: 12 } },
    ]);
  });

  it("keeps stored sizes and warns about cakes with an unknown size", () => {
    const data = legacyData();
    data.sizes = [{ id: "frame15", name: "Aro 15", slices: 8, packagingPrice: 5 }];
    const plan = planMigration(data);
    expect(plan.updates.filter(u => u.collection === Endpoints.sizes)).toEqual([]);
    expect(plan.warnings).toContain("Bolo Chocolate: tamanho inválido (frame25).");
  });

  it("drops references to deleted bundles with a warning", () => {
    const data = legacyData();
    data.bundles = data.bundles.filter(b => b.id !== "ganache");
    const plan = planMigration(data);
    expect(find(plan, "c25")?.data.bundles).toEqual([]);
    expect(plan.warnings).toContain("Bolo Chocolate: usa um conjunto que foi removido. A referência será retirada.");
  });
});
