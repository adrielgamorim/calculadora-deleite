import type { Cake } from "@models/Cake";
import type { Config, RoundingStrategy } from "@models/Config";
import type { Size } from "@models/Size";

/**
 * Pure pricing functions (no React, no Firebase).
 *
 * Pipeline: cost (ingredients + waste + overhead + labor) → markup (cost percentage)
 * → + packaging → rounding.
 * Packaging is added AFTER the markup, so there is no profit on packaging.
 * iFood price: marketplace fee is grossed up on top of the price with packaging,
 * so that after the platform keeps its fee the store receives the intended amount.
 */

export const DEFAULT_CONFIG: Config = {
  name: "Configurações",
  conversionRate: 100,
  frame15PackagingPrice: 0,
  frame25PackagingPrice: 0,
  frame35PackagingPrice: 0,
  slicePackagingPrice: 0,
  ifoodTax: 0,
  roundingStrategy: "none",
  laborCostPerHour: 0,
  overheadPercentage: 0,
  wastePercentage: 0,
  priceStaleDays: 90,
};

/** Converts to integer cents, removing binary floating point noise (e.g. 1.1 * 100 = 110.00000000000001). */
function toCentsExact(value: number): number {
  return Math.round(value * 1e6) / 1e4;
}

/** Rounds UP to 2 decimal places, immune to floating point noise. */
export function roundUpToCents(value: number): number {
  return Math.ceil(toCentsExact(value)) / 100;
}

/** Formats a price in Brazilian format (2 decimals, comma separator), rounding up to cents. */
export function formatPrice(value: number): string {
  return roundUpToCents(value).toFixed(2).replace(".", ",");
}

export function calculateIngredientCost(
  ingredient: { price: number; quantity: number; unit: string },
  usedQuantity: number
): number {
  let quantity = ingredient.quantity;
  if (!quantity || quantity <= 0) return 0;

  // kg/l are bought in kg/l but used in g/ml inside recipes
  if (ingredient.unit === "kg" || ingredient.unit === "l") {
    quantity *= 1000;
  }

  return (ingredient.price / quantity) * usedQuantity;
}

/** Sum of direct ingredients + bundle ingredients. Requires a hydrated cake. */
export function calculateCakeBaseCost(cake: Cake): number {
  const ingredientsCost = (cake.hydratedIngredients ?? []).reduce(
    (total, item) => total + calculateIngredientCost(item.ingredient, item.quantity),
    0
  );

  const bundlesCost = (cake.hydratedBundles ?? []).reduce(
    (total, cakeBundle) =>
      total +
      (cakeBundle.hydratedQuantities ?? []).reduce(
        (bundleTotal, item) => bundleTotal + calculateIngredientCost(item.ingredient, item.quantity),
        0
      ),
    0
  );

  return ingredientsCost + bundlesCost;
}

/**
 * Applies the markup. `costPercentage` (config.conversionRate) is the share of the
 * selling price that the cost represents (CMV). E.g. 30 → price = cost / 0.30.
 */
export function applyMarkup(cost: number, costPercentage: number): number {
  return cost / (costPercentage / 100);
}

/**
 * Grosses up a price so that, after the marketplace keeps `feePercentage` of it,
 * the store receives `price`. E.g. price 100, fee 20% → 125 (125 - 20% = 100).
 */
export function applyMarketplaceFee(price: number, feePercentage: number): number {
  return price / (1 - feePercentage / 100);
}

/**
 * Rounds a selling price UP according to the strategy, so the final price is never
 * below the calculated one (rounding never eats into the margin).
 * - to_90: next value ending in ,90 (20,30 → 20,90; 20,95 → 21,90)
 * - to_50: next value ending in ,50 (20,30 → 20,50; 20,60 → 21,50)
 * - to_integer: next integer (20,01 → 21,00)
 */
export function roundSellingPrice(value: number, strategy: RoundingStrategy): number {
  const cents = Math.ceil(toCentsExact(value));

  switch (strategy) {
    case "to_90":
      return nextCentsEndingIn(cents, 90) / 100;
    case "to_50":
      return nextCentsEndingIn(cents, 50) / 100;
    case "to_integer":
      return Math.ceil(cents / 100);
    case "none":
    default:
      return cents / 100;
  }
}

function nextCentsEndingIn(cents: number, ending: number): number {
  let target = Math.floor(cents / 100) * 100 + ending;
  if (target < cents) target += 100;
  return target;
}

/** Returns a list of human readable (pt-BR) problems with the configuration. Empty = valid. */
export function validateConfig(config: Config): string[] {
  const errors: string[] = [];
  const isNumber = (v: unknown): v is number => typeof v === "number" && Number.isFinite(v);

  if (!isNumber(config.conversionRate) || config.conversionRate <= 0 || config.conversionRate > 100) {
    errors.push("O custo sobre o preço (CMV) deve ser maior que 0 e no máximo 100%.");
  }
  if (!isNumber(config.ifoodTax) || config.ifoodTax < 0 || config.ifoodTax >= 100) {
    errors.push("A taxa do iFood deve ser de 0% a menos de 100%.");
  }

  if (!isNumber(config.slicePackagingPrice) || config.slicePackagingPrice < 0) {
    errors.push("O valor da embalagem da fatia deve ser um número maior ou igual a 0.");
  }

  const optional: Array<[number | undefined, string]> = [
    [config.laborCostPerHour, "O valor da hora de trabalho"],
    [config.overheadPercentage, "O percentual de gás/energia"],
    [config.wastePercentage, "O percentual de perdas"],
  ];
  for (const [value, label] of optional) {
    if (value !== undefined && (!isNumber(value) || value < 0)) {
      errors.push(`${label} deve ser um número maior ou igual a 0.`);
    }
  }
  if (config.priceStaleDays !== undefined && (!isNumber(config.priceStaleDays) || config.priceStaleDays < 1)) {
    errors.push("O prazo de preço desatualizado deve ser de pelo menos 1 dia.");
  }

  return errors;
}

/** Problems with a size (pt-BR messages). Empty = valid. */
export function validateSize(size: Pick<Size, "name" | "slices" | "packagingPrice">): string[] {
  const errors: string[] = [];
  if (!size.name.trim()) errors.push("Informe o nome do tamanho.");
  if (!Number.isInteger(size.slices) || size.slices < 1) errors.push("O número de fatias deve ser um inteiro maior que 0.");
  if (!Number.isFinite(size.packagingPrice) || size.packagingPrice < 0) errors.push("O valor da embalagem deve ser maior ou igual a 0.");
  return errors;
}

export interface CostBreakdown {
  ingredients: number;
  waste: number;
  overhead: number;
  labor: number;
  /** ingredients + waste + overhead + labor */
  total: number;
}

/** Full production cost (before markup and packaging). */
export function calculateCakeCost(cake: Cake, config: Config): CostBreakdown {
  const ingredients = calculateCakeBaseCost(cake);
  const waste = ingredients * ((config.wastePercentage ?? 0) / 100);
  const overhead = ingredients * ((config.overheadPercentage ?? 0) / 100);
  const labor = ((cake.prepMinutes ?? 0) / 60) * (config.laborCostPerHour ?? 0);
  return { ingredients, waste, overhead, labor, total: ingredients + waste + overhead + labor };
}

/** Selling price multiplier equivalent to a cost percentage (33.33% → 3). */
export function markupMultiplier(costPercentage: number): number {
  return costPercentage > 0 ? 100 / costPercentage : 0;
}

export interface PriceBreakdown {
  /** Ingredient cost only */
  ingredientsCost: number;
  /** Waste + overhead + labor */
  indirectCost: number;
  /** Total production cost (ingredients + indirect) */
  base: number;
  baseWithPackaging: number;
  baseSlice: number;
  baseSliceWithPackaging: number;
  converted: number;
  convertedWithPackaging: number;
  convertedSlice: number;
  convertedSliceWithPackaging: number;
  sellingBasePrice: number;
  sellingSlicePrice: number;
  ifoodSellingBasePrice: number;
  ifoodSellingSlicePrice: number;
  /** Selling price − (cost + packaging) */
  profitBase: number;
  profitSlice: number;
  /** What the store keeps from iFood (price − fee) − (cost + packaging) */
  ifoodProfitBase: number;
  ifoodProfitSlice: number;
}

/** Full price breakdown for a hydrated cake. Assumes config and size are valid. */
export function calculateCakePrices(cake: Cake, config: Config, size: Size): PriceBreakdown {
  if (!(size.slices > 0)) throw new Error(`Tamanho inválido: ${size.name}`);
  const framePackaging = size.packagingPrice;
  const cost = calculateCakeCost(cake, config);

  const base = cost.total;
  const baseSlice = base / size.slices;

  const converted = applyMarkup(base, config.conversionRate);
  const convertedSlice = applyMarkup(baseSlice, config.conversionRate);

  // Packaging added AFTER markup (no profit on packaging)
  const convertedWithPackaging = converted + framePackaging;
  const convertedSliceWithPackaging = convertedSlice + config.slicePackagingPrice;

  const sellingBasePrice = roundSellingPrice(convertedWithPackaging, config.roundingStrategy);
  const sellingSlicePrice = roundSellingPrice(convertedSliceWithPackaging, config.roundingStrategy);
  const ifoodSellingBasePrice = roundSellingPrice(applyMarketplaceFee(convertedWithPackaging, config.ifoodTax), config.roundingStrategy);
  const ifoodSellingSlicePrice = roundSellingPrice(applyMarketplaceFee(convertedSliceWithPackaging, config.ifoodTax), config.roundingStrategy);
  const netOfFee = (price: number) => price * (1 - config.ifoodTax / 100);

  return {
    ingredientsCost: cost.ingredients,
    indirectCost: cost.waste + cost.overhead + cost.labor,
    base,
    baseWithPackaging: base + framePackaging,
    baseSlice,
    baseSliceWithPackaging: baseSlice + config.slicePackagingPrice,
    converted,
    convertedWithPackaging,
    convertedSlice,
    convertedSliceWithPackaging,
    sellingBasePrice,
    sellingSlicePrice,
    ifoodSellingBasePrice,
    ifoodSellingSlicePrice,
    profitBase: sellingBasePrice - (base + framePackaging),
    profitSlice: sellingSlicePrice - (baseSlice + config.slicePackagingPrice),
    ifoodProfitBase: netOfFee(ifoodSellingBasePrice) - (base + framePackaging),
    ifoodProfitSlice: netOfFee(ifoodSellingSlicePrice) - (baseSlice + config.slicePackagingPrice),
  };
}
