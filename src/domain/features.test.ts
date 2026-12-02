import { describe, expect, it } from "vitest";
import type { Bundle } from "@models/Bundle";
import type { Cake } from "@models/Cake";
import type { Config } from "@models/Config";
import type { Ingredient } from "@models/Ingredient";
import { hydrateBundles, hydrateCakes, indexById } from "@domain/catalog";
import { DEFAULT_CONFIG } from "@domain/pricing";
import { legacySizes } from "@domain/sizes";
import { simulateIngredientPrice } from "@domain/simulation";
import { computeOverview } from "@domain/overview";
import { toCsv } from "@domain/csv";

const ingredients: Ingredient[] = [
  { id: "flour", name: "Farinha", price: 6, quantity: 1, unit: "kg" },
  { id: "cocoa", name: "Cacau", price: 20, quantity: 200, unit: "g" },
  { id: "milk", name: "Leite", price: 5, quantity: 1, unit: "l" },
];
const rawBundles: Bundle[] = [{ id: "ganache", name: "Ganache", ingredients: [{ ingredientId: "cocoa", quantity: 100 }, { ingredientId: "milk", quantity: 400 }] }];
const rawCakes: Cake[] = [
  { id: "a", name: "Chocolate", frame: "frame15", ingredients: [{ ingredientId: "flour", quantity: 500 }], bundles: [{ id: "ganache", quantityOverrides: [] }] },
  { id: "b", name: "Branco", frame: "frame25", ingredients: [{ ingredientId: "flour", quantity: 1000 }], bundles: [] },
  { id: "c", name: "Sem leite", frame: "frame15", bundles: [{ id: "ganache", quantityOverrides: [{ ingredientId: "milk", quantity: 0 }] }] },
];
const config: Config = { ...DEFAULT_CONFIG, conversionRate: 50 };
const ingredientsById = indexById(ingredients);
const bundles = hydrateBundles(rawBundles, ingredientsById);
const cakes = hydrateCakes(rawCakes, ingredientsById, indexById(bundles));
const sizes = legacySizes(config);

describe("simulateIngredientPrice", () => {
  it("recalculates only the cakes that use the ingredient", () => {
    // milk 5 → 10 per liter: cake "a" uses 400ml (+2,00 cost → +4,00 price at 50% CMV)
    const rows = simulateIngredientPrice(cakes, ingredients, bundles, indexById(sizes), config, "milk", 10);
    expect(rows.map(r => r.cake.id)).toEqual(["a"]); // "c" overrides milk to 0
    expect(rows[0].simulatedPrice - rows[0].currentPrice).toBeCloseTo(4);
  });

  it("returns nothing for unused ingredients", () => {
    expect(simulateIngredientPrice(cakes, ingredients, bundles, indexById(sizes), config, "other", 1)).toEqual([]);
  });
});

describe("computeOverview", () => {
  it("computes costs, usage and size distribution", () => {
    const stats = computeOverview(cakes, ingredients, bundles, sizes, config);
    // a: 3 + 10 + 2 = 15; b: 6; c: 10
    expect(stats.topCakes.map(t => t.cake.id)).toEqual(["a", "c", "b"]);
    expect(stats.averageCost).toBeCloseTo((15 + 6 + 10) / 3);
    expect(stats.costRange).toMatchObject({ min: 6, max: 15 });
    expect(stats.mostUsedIngredients[0]).toMatchObject({ ingredient: { id: "flour" }, count: 2 });
    // milk is not counted for "c" (0 override)
    expect(stats.mostUsedIngredients.find(i => i.ingredient.id === "milk")?.count).toBe(1);
    expect(stats.mostUsedBundles).toEqual([{ bundle: bundles[0], count: 2 }]);
    expect(stats.sizeDistribution.map(d => [d.size.name, d.count])).toEqual([["Aro 15", 2], ["Aro 25", 1], ["Aro 35", 0]]);
    expect(stats.costComposition.map(c => [c.cake.id, c.ingredients, c.indirect])).toEqual([["a", 15, 0], ["c", 10, 0], ["b", 6, 0]]);
  });

  it("handles an empty catalog", () => {
    const stats = computeOverview([], [], [], sizes, config);
    expect(stats.averageCost).toBe(0);
    expect(stats.costRange).toEqual({ min: 0, max: 0, diff: 0 });
  });
});

describe("toCsv", () => {
  it("uses ; and decimal commas, quotes when needed and adds a BOM", () => {
    const csv = toCsv(["Nome", "Preço"], [["Bolo; especial", 10.5], ['Bolo "fit"', 7]]);
    expect(csv).toBe('﻿Nome;Preço\r\n"Bolo; especial";10,5\r\n"Bolo ""fit""";7');
  });
});
