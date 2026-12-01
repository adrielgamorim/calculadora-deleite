import type { Bundle } from "@models/Bundle";
import type { Cake } from "@models/Cake";
import type { Config } from "@models/Config";
import type { Ingredient } from "@models/Ingredient";
import type { Size } from "@models/Size";
import { hydrateBundles, hydrateCakes, indexById } from "@domain/catalog";
import { calculateCakePrices } from "@domain/pricing";

export interface SimulationRow {
  cake: Cake;
  size: Size;
  currentPrice: number;
  simulatedPrice: number;
  currentSlicePrice: number;
  simulatedSlicePrice: number;
}

/**
 * "What if" an ingredient's package price changes: recalculates every cake that uses it.
 * Only affected cakes are returned, biggest selling-price change first.
 */
export function simulateIngredientPrice(
  cakes: Cake[],
  ingredients: Ingredient[],
  bundles: Bundle[],
  sizesById: Map<string, Size>,
  config: Config,
  ingredientId: string,
  newPrice: number
): SimulationRow[] {
  const simulatedIngredients = ingredients.map(i => (i.id === ingredientId ? { ...i, price: newPrice } : i));
  const ingredientsById = indexById(simulatedIngredients);
  const simulatedCakes = hydrateCakes(cakes, ingredientsById, indexById(hydrateBundles(bundles, ingredientsById)));

  return cakes
    .flatMap((cake, index) => {
      const size = sizesById.get(cake.frame);
      const uses =
        cake.hydratedIngredients?.some(i => i.ingredientId === ingredientId) ||
        cake.hydratedBundles?.some(b => b.hydratedQuantities.some(q => q.ingredientId === ingredientId && q.quantity > 0));
      if (!size || !uses) return [];

      const current = calculateCakePrices(cake, config, size);
      const simulated = calculateCakePrices(simulatedCakes[index], config, size);
      return [{
        cake,
        size,
        currentPrice: current.sellingBasePrice,
        simulatedPrice: simulated.sellingBasePrice,
        currentSlicePrice: current.sellingSlicePrice,
        simulatedSlicePrice: simulated.sellingSlicePrice,
      }];
    })
    .sort((a, b) => Math.abs(b.simulatedPrice - b.currentPrice) - Math.abs(a.simulatedPrice - a.currentPrice));
}
