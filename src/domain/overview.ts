import type { Bundle } from "@models/Bundle";
import type { Cake } from "@models/Cake";
import type { Config } from "@models/Config";
import type { Ingredient } from "@models/Ingredient";
import type { Size } from "@models/Size";
import { calculateCakeCost } from "@domain/pricing";

export interface OverviewStats {
  averageCost: number;
  topCakes: Array<{ cake: Cake; cost: number }>;
  mostUsedIngredients: Array<{ ingredient: Ingredient; count: number }>;
  mostUsedBundles: Array<{ bundle: Bundle; count: number }>;
  costRange: { min: number; max: number; diff: number };
  sizeDistribution: Array<{ size: Size; count: number; percentage: number }>;
  /** Cost composition of the most expensive cakes (for the chart) */
  costComposition: Array<{ cake: Cake; sizeId: string; ingredients: number; indirect: number; total: number }>;
}

function topByCount<T extends { id?: string }>(counts: Map<string, number>, items: T[], limit: number) {
  const byId = new Map(items.map(i => [i.id, i]));
  return [...counts.entries()]
    .flatMap(([id, count]) => {
      const item = byId.get(id);
      return item ? [{ item, count }] : [];
    })
    .sort((a, b) => b.count - a.count)
    .slice(0, limit);
}

/** Dashboard statistics. Costs are production costs (ingredients + indirect), before markup. */
export function computeOverview(
  cakes: Cake[],
  ingredients: Ingredient[],
  bundles: Bundle[],
  sizes: Size[],
  config: Config
): OverviewStats {
  const breakdowns = cakes.map(cake => ({ cake, breakdown: calculateCakeCost(cake, config) }));
  const costs = breakdowns.map(({ cake, breakdown }) => ({ cake, cost: breakdown.total }));
  const values = costs.map(c => c.cost);
  const min = values.length ? Math.min(...values) : 0;
  const max = values.length ? Math.max(...values) : 0;

  // Usage counted once per cake
  const ingredientUsage = new Map<string, number>();
  const bundleUsage = new Map<string, number>();
  for (const cake of cakes) {
    const used = new Set<string>();
    cake.hydratedIngredients?.forEach(i => used.add(i.ingredientId));
    cake.hydratedBundles?.forEach(b => {
      b.hydratedQuantities.filter(q => q.quantity > 0).forEach(q => used.add(q.ingredientId));
      bundleUsage.set(b.id, (bundleUsage.get(b.id) ?? 0) + 1);
    });
    used.forEach(id => ingredientUsage.set(id, (ingredientUsage.get(id) ?? 0) + 1));
  }

  const total = cakes.length || 1;
  return {
    averageCost: values.length ? values.reduce((a, b) => a + b, 0) / values.length : 0,
    topCakes: [...costs].sort((a, b) => b.cost - a.cost).slice(0, 3),
    mostUsedIngredients: topByCount(ingredientUsage, ingredients, 3).map(({ item, count }) => ({ ingredient: item, count })),
    mostUsedBundles: topByCount(bundleUsage, bundles, 3).map(({ item, count }) => ({ bundle: item, count })),
    costRange: { min, max, diff: max - min },
    costComposition: [...breakdowns]
      .sort((a, b) => b.breakdown.total - a.breakdown.total)
      .slice(0, 8)
      .map(({ cake, breakdown }) => ({
        cake,
        sizeId: cake.frame,
        ingredients: breakdown.ingredients,
        indirect: breakdown.total - breakdown.ingredients,
        total: breakdown.total,
      })),
    sizeDistribution: sizes.map(size => {
      const count = cakes.filter(c => c.frame === size.id).length;
      return { size, count, percentage: (count / total) * 100 };
    }),
  };
}
