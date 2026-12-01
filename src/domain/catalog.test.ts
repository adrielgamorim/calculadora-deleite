import { describe, expect, it } from "vitest";
import type { Bundle } from "@models/Bundle";
import type { Cake } from "@models/Cake";
import type { Ingredient } from "@models/Ingredient";
import { Frames } from "@data/Frames";
import {
  getBundleIssues,
  getCakeIssues,
  hasDuplicateName,
  hydrateBundles,
  hydrateCakes,
  indexById,
  isBundleUsedInCakes,
  isIngredientUsedInBundles,
  isIngredientUsedInCakes,
  isLegacyBundle,
  isLegacyCake,
  normalizeBundle,
  normalizeCake,
  normalizeIngredient,
  normalizeName,
  serializeCake,
} from "@domain/catalog";
import { calculateCakeBaseCost } from "@domain/pricing";

const ingredients: Ingredient[] = [
  { id: "flour", name: "Farinha", price: 6, quantity: 1, unit: "kg" },
  { id: "cocoa", name: "Cacau", price: 20, quantity: 200, unit: "g" },
  { id: "milk", name: "Leite", price: 5, quantity: 1, unit: "l" },
];
// Recipe: 100g cocoa (10,00) + 400ml milk (2,00)
const ganache: Bundle = {
  id: "ganache",
  name: "Ganache",
  ingredients: [{ ingredientId: "cocoa", quantity: 100 }, { ingredientId: "milk", quantity: 400 }],
};
const cake: Cake = {
  id: "c1",
  name: "Chocolate",
  frame: Frames.frame15,
  ingredients: [{ ingredientId: "flour", quantity: 500 }], // 3,00 (extra)
  bundles: [{ id: "ganache", quantityOverrides: [] }],
};

const ingredientsById = indexById(ingredients);
const bundlesById = indexById([ganache]);

describe("normalization", () => {
  it("reads legacy bundles (IDs or ingredient objects) as a recipe without quantities", () => {
    const legacy = { id: "b", name: "B", ingredients: [{ id: "flour", name: "x", quantity: 1000 }, "milk", null] } as unknown as Bundle;
    expect(isLegacyBundle(legacy)).toBe(true);
    // the legacy object's `quantity` is the package size, not a recipe quantity
    expect(normalizeBundle(legacy).ingredients).toEqual([
      { ingredientId: "flour", quantity: 0 },
      { ingredientId: "milk", quantity: 0 },
    ]);
  });

  it("reads current bundles", () => {
    expect(isLegacyBundle(ganache)).toBe(false);
    expect(normalizeBundle(ganache).ingredients).toEqual(ganache.ingredients);
  });

  it("reads legacy cakes: bundleId, ingredientId objects, per-cake quantities become overrides", () => {
    const legacy = {
      id: "c",
      name: " C ",
      frame: "frame25",
      ingredients: [{ ingredientId: { id: "flour" }, quantity: "250" }],
      bundles: [{ bundleId: "ganache", ingredientQuantities: [{ ingredientId: "cocoa", quantity: 50 }, { ingredientId: "milk", quantity: 0 }] }],
    } as unknown as Cake;

    expect(isLegacyCake(legacy)).toBe(true);
    expect(normalizeCake(legacy)).toEqual({
      id: "c",
      name: "C",
      frame: "frame25",
      ingredients: [{ ingredientId: "flour", quantity: 250 }],
      // 0 = never filled → not an override (uses the recipe)
      bundles: [{ id: "ganache", quantityOverrides: [{ ingredientId: "cocoa", quantity: 50 }] }],
    });
  });

  it("keeps 0 overrides in the current format (ingredient removed from this cake)", () => {
    const current = { ...cake, bundles: [{ id: "ganache", quantityOverrides: [{ ingredientId: "milk", quantity: 0 }] }] };
    expect(isLegacyCake(current)).toBe(false);
    expect(normalizeCake(current).bundles).toEqual(current.bundles);
  });

  it("normalizes ingredient numbers", () => {
    const raw = { id: "i", name: " Sal ", price: "2,50", quantity: "1", unit: "kg" } as unknown as Ingredient;
    expect(normalizeIngredient(raw)).toEqual({ id: "i", name: "Sal", price: 2.5, quantity: 1, unit: "kg" });
  });

  it("serializes without id or hydrated fields", () => {
    const [hydrated] = hydrateCakes([cake], ingredientsById, bundlesById);
    expect(serializeCake(hydrated)).toEqual({
      name: "Chocolate",
      frame: "frame15",
      ingredients: [{ ingredientId: "flour", quantity: 500 }],
      bundles: [{ id: "ganache", quantityOverrides: [] }],
    });
  });
});

describe("hydration with recipe + overrides", () => {
  it("hydrates bundles", () => {
    const [b] = hydrateBundles([ganache], ingredientsById);
    expect(b.hydratedIngredients?.map(i => `${i.ingredient.name}:${i.quantity}`)).toEqual(["Cacau:100", "Leite:400"]);
  });

  it("uses the recipe when the cake has no overrides", () => {
    const [c] = hydrateCakes([cake], ingredientsById, bundlesById);
    expect(calculateCakeBaseCost(c)).toBeCloseTo(15);
    expect(c.hydratedBundles?.[0].hydratedQuantities.every(q => !q.isOverride)).toBe(true);
  });

  it("applies overrides on top of the recipe", () => {
    const adjusted = { ...cake, bundles: [{ id: "ganache", quantityOverrides: [{ ingredientId: "cocoa", quantity: 200 }] }] };
    const [c] = hydrateCakes([adjusted], ingredientsById, bundlesById);
    const cocoa = c.hydratedBundles![0].hydratedQuantities.find(q => q.ingredientId === "cocoa")!;
    expect(cocoa).toMatchObject({ quantity: 200, recipeQuantity: 100, isOverride: true });
    expect(calculateCakeBaseCost(c)).toBeCloseTo(25);
  });

  it("recipe edits reach cakes that did not override that ingredient", () => {
    const adjusted = { ...cake, bundles: [{ id: "ganache", quantityOverrides: [{ ingredientId: "cocoa", quantity: 200 }] }] };
    const newRecipe = indexById([{ ...ganache, ingredients: [{ ingredientId: "cocoa", quantity: 50 }, { ingredientId: "milk", quantity: 800 }] }]);
    const [c] = hydrateCakes([adjusted], ingredientsById, newRecipe);
    // cocoa keeps the override (200g = 20,00); milk follows the recipe (800ml = 4,00)
    expect(calculateCakeBaseCost(c)).toBeCloseTo(3 + 20 + 4);
  });

  it("a 0 override removes the ingredient from that cake", () => {
    const noMilk = { ...cake, bundles: [{ id: "ganache", quantityOverrides: [{ ingredientId: "milk", quantity: 0 }] }] };
    const [c] = hydrateCakes([noMilk], ingredientsById, bundlesById);
    expect(calculateCakeBaseCost(c)).toBeCloseTo(13);
  });

  it("skips deleted references instead of crashing and does not mutate input", () => {
    const input = structuredClone({ ...cake, bundles: [{ id: "gone", quantityOverrides: [] }] });
    const copy = structuredClone(input);
    const [c] = hydrateCakes([input], indexById(ingredients.slice(1)), bundlesById);
    expect(c.hydratedIngredients).toEqual([]);
    expect(c.hydratedBundles).toEqual([]);
    expect(input).toEqual(copy);
  });
});

describe("usage checks", () => {
  it("finds ingredient usage in bundles and cakes", () => {
    expect(isIngredientUsedInBundles("cocoa", [ganache])).toBe(true);
    expect(isIngredientUsedInBundles("flour", [ganache])).toBe(false);
    expect(isIngredientUsedInCakes("flour", [cake])).toBe(true);
    expect(isIngredientUsedInCakes("sugar", [cake])).toBe(false);
  });

  it("finds bundle usage in cakes", () => {
    expect(isBundleUsedInCakes("ganache", [cake])).toBe(true);
    expect(isBundleUsedInCakes("other", [cake])).toBe(false);
  });
});

describe("issues", () => {
  it("returns nothing for consistent data", () => {
    expect(getCakeIssues(cake, ingredientsById, bundlesById)).toEqual([]);
    expect(getBundleIssues(ganache, ingredientsById)).toEqual([]);
  });

  it("flags extra ingredients with quantity 0", () => {
    const c = { ...cake, ingredients: [{ ingredientId: "flour", quantity: 0 }] };
    expect(getCakeIssues(c, ingredientsById, bundlesById)).toEqual(["Farinha está com quantidade 0."]);
  });

  it("flags incomplete recipes unless the cake overrides that ingredient", () => {
    const incomplete = { ...ganache, ingredients: [{ ingredientId: "cocoa", quantity: 0 }, { ingredientId: "milk", quantity: 400 }] };
    expect(getBundleIssues(incomplete, ingredientsById)).toEqual(["Cacau sem quantidade na receita."]);
    expect(getCakeIssues(cake, ingredientsById, indexById([incomplete]))).toEqual(["Ganache: Cacau sem quantidade na receita."]);

    const overridden = { ...cake, bundles: [{ id: "ganache", quantityOverrides: [{ ingredientId: "cocoa", quantity: 80 }] }] };
    expect(getCakeIssues(overridden, ingredientsById, indexById([incomplete]))).toEqual([]);
  });

  it("flags overrides for ingredients no longer in the recipe", () => {
    const c = { ...cake, bundles: [{ id: "ganache", quantityOverrides: [{ ingredientId: "flour", quantity: 10 }] }] };
    expect(getCakeIssues(c, ingredientsById, bundlesById)).toEqual([
      "Ganache: ajuste de Farinha ignorado (não faz mais parte da receita).",
    ]);
  });

  it("flags deleted ingredients and bundles", () => {
    expect(getCakeIssues(cake, indexById(ingredients.slice(1)), new Map())).toEqual([
      "Usa um ingrediente que foi removido.",
      "Usa um conjunto que foi removido.",
    ]);
  });
});

describe("names", () => {
  it("normalizes accents, case and spaces", () => {
    expect(normalizeName("  Açúcar   Refinado ")).toBe("acucar refinado");
  });

  it("detects duplicates ignoring the item being edited, with optional grouping", () => {
    expect(hasDuplicateName(ingredients, "farinha")).toBe(true);
    expect(hasDuplicateName(ingredients, "Farinha", "flour")).toBe(false);
    expect(hasDuplicateName([cake], "chocolate", null, c => c.frame === Frames.frame15)).toBe(true);
    expect(hasDuplicateName([cake], "chocolate", null, c => c.frame === Frames.frame25)).toBe(false);
  });
});
