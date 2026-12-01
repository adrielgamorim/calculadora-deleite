import { describe, expect, it } from "vitest";
import type { Cake } from "@models/Cake";
import type { Config } from "@models/Config";
import type { Ingredient } from "@models/Ingredient";
import type { Size } from "@models/Size";
import { Frames } from "@data/Frames";
import { legacySizes } from "@domain/sizes";
import {
  DEFAULT_CONFIG,
  applyMarketplaceFee,
  applyMarkup,
  calculateCakeBaseCost,
  calculateCakeCost,
  calculateCakePrices,
  calculateIngredientCost,
  markupMultiplier,
  validateSize,
  formatPrice,
  roundSellingPrice,
  roundUpToCents,
  validateConfig,
} from "@domain/pricing";

const flour: Ingredient = { id: "flour", name: "Farinha", price: 6, quantity: 1, unit: "kg" };
const milk: Ingredient = { id: "milk", name: "Leite", price: 5, quantity: 1, unit: "l" };
const egg: Ingredient = { id: "egg", name: "Ovo", price: 18, quantity: 30, unit: "un" };
const cocoa: Ingredient = { id: "cocoa", name: "Cacau", price: 20, quantity: 200, unit: "g" };

const config: Config = {
  ...DEFAULT_CONFIG,
  conversionRate: 40,
  frame15PackagingPrice: 5,
  frame25PackagingPrice: 8,
  frame35PackagingPrice: 12,
  slicePackagingPrice: 1.5,
  ifoodTax: 20,
  roundingStrategy: "none",
};

const [size15, size25, size35] = legacySizes(config);

function makeCake(frame: string = Frames.frame15): Cake {
  return {
    name: "Bolo de chocolate",
    frame,
    hydratedIngredients: [
      { ingredientId: "flour", quantity: 500, ingredient: flour }, // 3,00
      { ingredientId: "egg", quantity: 5, ingredient: egg }, // 3,00
    ],
    hydratedBundles: [
      {
        id: "ganache",
        quantityOverrides: [],
        bundle: {
          id: "ganache",
          name: "Ganache",
          ingredients: [{ ingredientId: "cocoa", quantity: 100 }, { ingredientId: "milk", quantity: 400 }],
        },
        hydratedQuantities: [
          { ingredientId: "cocoa", quantity: 100, recipeQuantity: 100, isOverride: false, ingredient: cocoa }, // 10,00
          { ingredientId: "milk", quantity: 400, recipeQuantity: 400, isOverride: false, ingredient: milk }, // 2,00
        ],
      },
    ],
  };
}

describe("roundUpToCents / formatPrice", () => {
  it("does not inflate values because of floating point noise", () => {
    expect(roundUpToCents(1.1)).toBe(1.1);
    expect(roundUpToCents(4.35)).toBe(4.35);
    expect(roundUpToCents(0.29)).toBe(0.29);
    expect(roundUpToCents(0.1 + 0.2)).toBe(0.3);
  });

  it("rounds real fractions of a cent up", () => {
    expect(roundUpToCents(1.234)).toBe(1.24);
    expect(roundUpToCents(10.001)).toBe(10.01);
  });

  it("formats in Brazilian format", () => {
    expect(formatPrice(1.1)).toBe("1,10");
    expect(formatPrice(10)).toBe("10,00");
    expect(formatPrice(3.456)).toBe("3,46");
  });
});

describe("calculateIngredientCost", () => {
  it("converts kg and l to g and ml", () => {
    expect(calculateIngredientCost(flour, 500)).toBeCloseTo(3);
    expect(calculateIngredientCost(milk, 250)).toBeCloseTo(1.25);
  });

  it("handles units and grams", () => {
    expect(calculateIngredientCost(egg, 3)).toBeCloseTo(1.8);
    expect(calculateIngredientCost(cocoa, 50)).toBeCloseTo(5);
  });

  it("returns 0 instead of Infinity when the package quantity is 0", () => {
    expect(calculateIngredientCost({ ...flour, quantity: 0 }, 100)).toBe(0);
  });
});

describe("calculateCakeBaseCost", () => {
  it("sums direct ingredients and bundle ingredients", () => {
    expect(calculateCakeBaseCost(makeCake())).toBeCloseTo(18);
  });

  it("returns 0 for a cake without hydrated data", () => {
    expect(calculateCakeBaseCost({ name: "Vazio", frame: Frames.frame15 })).toBe(0);
  });
});

describe("applyMarkup", () => {
  it("treats the rate as the cost percentage of the selling price (CMV)", () => {
    expect(applyMarkup(30, 30)).toBeCloseTo(100);
    expect(applyMarkup(18, 40)).toBeCloseTo(45);
    expect(applyMarkup(18, 100)).toBeCloseTo(18);
  });
});

describe("applyMarketplaceFee", () => {
  it("grosses up the price so the store receives the intended amount", () => {
    const price = applyMarketplaceFee(100, 20);
    expect(price).toBeCloseTo(125);
    expect(price * (1 - 0.2)).toBeCloseTo(100);
  });

  it("is a no-op with 0% fee", () => {
    expect(applyMarketplaceFee(50, 0)).toBe(50);
  });
});

describe("roundSellingPrice", () => {
  it("none: only rounds up to cents", () => {
    expect(roundSellingPrice(20.301, "none")).toBe(20.31);
  });

  it("to_90: next value ending in ,90 and never below the price", () => {
    expect(roundSellingPrice(20.3, "to_90")).toBe(20.9);
    expect(roundSellingPrice(20.9, "to_90")).toBe(20.9);
    expect(roundSellingPrice(20.95, "to_90")).toBe(21.9);
    expect(roundSellingPrice(0.5, "to_90")).toBe(0.9);
  });

  it("to_50: next value ending in ,50", () => {
    expect(roundSellingPrice(20.3, "to_50")).toBe(20.5);
    expect(roundSellingPrice(20.5, "to_50")).toBe(20.5);
    expect(roundSellingPrice(20.6, "to_50")).toBe(21.5);
  });

  it("to_integer: next integer", () => {
    expect(roundSellingPrice(20.01, "to_integer")).toBe(21);
    expect(roundSellingPrice(20, "to_integer")).toBe(20);
    expect(roundSellingPrice(20.4, "to_integer")).toBe(21);
  });

  it("is not fooled by floating point noise", () => {
    expect(roundSellingPrice(1.1, "to_integer")).toBe(2);
    expect(roundSellingPrice(20.9000000000001, "to_90")).toBe(20.9);
  });
});

describe("validateConfig", () => {
  it("accepts a valid config", () => {
    expect(validateConfig(config)).toEqual([]);
    expect(validateConfig(DEFAULT_CONFIG)).toEqual([]);
  });

  it("rejects values that would produce Infinity or negative prices", () => {
    expect(validateConfig({ ...config, conversionRate: 0 })).toHaveLength(1);
    expect(validateConfig({ ...config, conversionRate: 150 })).toHaveLength(1);
    expect(validateConfig({ ...config, ifoodTax: 100 })).toHaveLength(1);
    expect(validateConfig({ ...config, ifoodTax: -1 })).toHaveLength(1);
    expect(validateConfig({ ...config, slicePackagingPrice: NaN })).toHaveLength(1);
    expect(validateConfig({ ...config, laborCostPerHour: -1 })).toHaveLength(1);
    expect(validateConfig({ ...config, wastePercentage: NaN })).toHaveLength(1);
    expect(validateConfig({ ...config, priceStaleDays: 0 })).toHaveLength(1);
  });

  it("accepts legacy configs without the optional fields", () => {
    const legacy: Config = { ...config };
    delete legacy.laborCostPerHour;
    delete legacy.priceStaleDays;
    expect(validateConfig(legacy)).toEqual([]);
  });
});

describe("validateSize / markupMultiplier", () => {
  it("validates sizes", () => {
    expect(validateSize({ name: "Aro 20", slices: 10, packagingPrice: 6 })).toEqual([]);
    expect(validateSize({ name: " ", slices: 0, packagingPrice: -1 })).toHaveLength(3);
    expect(validateSize({ name: "Pote", slices: 1.5, packagingPrice: 0 })).toHaveLength(1);
  });

  it("converts the cost percentage to a multiplier", () => {
    expect(markupMultiplier(100 / 3)).toBeCloseTo(3);
    expect(markupMultiplier(40)).toBeCloseTo(2.5);
    expect(markupMultiplier(0)).toBe(0);
  });
});

describe("calculateCakeCost (indirect costs)", () => {
  it("adds waste, overhead and labor to the ingredient cost", () => {
    const cost = calculateCakeCost(
      { ...makeCake(), prepMinutes: 90 },
      { ...config, wastePercentage: 5, overheadPercentage: 10, laborCostPerHour: 20 }
    );
    expect(cost.ingredients).toBeCloseTo(18);
    expect(cost.waste).toBeCloseTo(0.9);
    expect(cost.overhead).toBeCloseTo(1.8);
    expect(cost.labor).toBeCloseTo(30);
    expect(cost.total).toBeCloseTo(50.7);
  });

  it("is a no-op with default/legacy config (prices do not change)", () => {
    const legacy: Config = { ...config };
    delete legacy.laborCostPerHour;
    delete legacy.overheadPercentage;
    delete legacy.wastePercentage;
    expect(calculateCakeCost({ ...makeCake(), prepMinutes: 60 }, legacy).total).toBeCloseTo(18);
  });
});

describe("calculateCakePrices", () => {
  it("computes the full pipeline for a whole cake and a slice", () => {
    const p = calculateCakePrices(makeCake(Frames.frame15), config, size15);

    expect(p.ingredientsCost).toBeCloseTo(18);
    expect(p.indirectCost).toBe(0);
    expect(p.base).toBeCloseTo(18);
    expect(p.baseWithPackaging).toBeCloseTo(23);
    expect(p.baseSlice).toBeCloseTo(18 / 8);
    expect(p.baseSliceWithPackaging).toBeCloseTo(18 / 8 + 1.5);

    // markup: 18 / 0.40 = 45 → + packaging 5 = 50 (no profit on packaging)
    expect(p.converted).toBeCloseTo(45);
    expect(p.convertedWithPackaging).toBeCloseTo(50);
    expect(p.convertedSlice).toBeCloseTo(5.625);
    expect(p.convertedSliceWithPackaging).toBeCloseTo(7.125);

    expect(p.sellingBasePrice).toBe(50);
    expect(p.sellingSlicePrice).toBe(7.13);

    // iFood 20%: 50 / 0.8 = 62.5; 7.125 / 0.8 = 8.90625 → 8.91
    expect(p.ifoodSellingBasePrice).toBe(62.5);
    expect(p.ifoodSellingSlicePrice).toBe(8.91);

    // profit = selling − (cost + packaging); iFood keeps 80% of its price
    expect(p.profitBase).toBeCloseTo(50 - 23);
    expect(p.profitSlice).toBeCloseTo(7.13 - (2.25 + 1.5));
    expect(p.ifoodProfitBase).toBeCloseTo(62.5 * 0.8 - 23);
    expect(p.ifoodProfitSlice).toBeCloseTo(8.91 * 0.8 - 3.75);
  });

  it("applies markup over the total cost, including indirect costs", () => {
    const p = calculateCakePrices({ ...makeCake(), prepMinutes: 60 }, { ...config, laborCostPerHour: 12 }, size15);
    // (18 + 12) / 0.40 = 75 → + 5 packaging
    expect(p.indirectCost).toBeCloseTo(12);
    expect(p.sellingBasePrice).toBe(80);
  });

  it("uses any registered size", () => {
    const pote: Size = { id: "pote", name: "Bolo de pote", slices: 1, packagingPrice: 2 };
    const p = calculateCakePrices(makeCake("pote"), config, pote);
    expect(p.convertedWithPackaging).toBeCloseTo(47);
    expect(p.baseSlice).toBeCloseTo(18);
  });

  it("uses the packaging and slice count of each frame", () => {
    const p25 = calculateCakePrices(makeCake(Frames.frame25), config, size25);
    expect(p25.convertedWithPackaging).toBeCloseTo(45 + 8);
    expect(p25.baseSlice).toBeCloseTo(18 / 12);

    const p35 = calculateCakePrices(makeCake(Frames.frame35), config, size35);
    expect(p35.convertedWithPackaging).toBeCloseTo(45 + 12);
    expect(p35.baseSlice).toBeCloseTo(18 / 16);
  });

  it("applies the rounding strategy to selling and iFood prices", () => {
    const p = calculateCakePrices(makeCake(), { ...config, roundingStrategy: "to_90" }, size15);
    expect(p.sellingBasePrice).toBe(50.9);
    expect(p.sellingSlicePrice).toBe(7.9);
    expect(p.ifoodSellingBasePrice).toBe(62.9);
    // 8.90625 → rounds up to cents first (8,91), so the next ,90 is 9,90
    expect(p.ifoodSellingSlicePrice).toBe(9.9);
  });

  it("throws on an invalid size instead of dividing by zero", () => {
    expect(() => calculateCakePrices(makeCake(), config, { ...size15, slices: 0 })).toThrow();
  });
});
