import type { Bundle } from "@models/Bundle";
import type { Cake } from "@models/Cake";
import { isUnit, type Ingredient } from "@models/Ingredient";
import { Endpoints } from "@data/Endpoints";
import type { Config } from "@models/Config";
import type { Size } from "@models/Size";
import { legacySizes, normalizeSize, serializeSize } from "@domain/sizes";
import { DEFAULT_CONFIG } from "@domain/pricing";
import {
  hydrateBundles,
  hydrateCakes,
  indexById,
  isLegacyBundle,
  isLegacyCake,
  normalizeBundle,
  normalizeCake,
  normalizeIngredient,
  normalizeQuantities,
  serializeBundle,
  serializeCake,
  serializeIngredient,
  extractId,
} from "@domain/catalog";
import { calculateCakeBaseCost, calculateIngredientCost } from "@domain/pricing";

/**
 * Pure migration planner: turns the raw Firestore documents into the current format.
 *
 * - Ingredients: numbers as numbers, trimmed names, no extra fields.
 * - Legacy bundles get a base recipe: for each ingredient, the quantity used most often
 *   by the cakes (ties → first cake in the list).
 * - Cakes keep only the quantities that differ from the recipe (`quantityOverrides`).
 * - Sizes: when none are stored, the three legacy frames (15/25/35, packaging from the
 *   config) are created with ids "frame15"/"frame25"/"frame35", matching `cake.frame`.
 *
 * Every document is rewritten as a whole (set without merge), dropping legacy fields.
 */

type Raw = Record<string, unknown>;

export interface RawData {
  ingredients: Ingredient[];
  bundles: Bundle[];
  cakes: Cake[];
  /** Stored sizes; when empty, the three legacy frames are created from `config` */
  sizes?: Size[];
  config?: Config | null;
}

export interface MigrationUpdate {
  collection: string;
  id: string;
  name: string;
  data: Record<string, unknown>;
}

export interface CostChange {
  cakeName: string;
  before: number;
  after: number;
}

export interface MigrationPlan {
  updates: MigrationUpdate[];
  warnings: string[];
  costChanges: CostChange[];
}

/** JSON with sorted keys, so field order from Firestore does not matter. */
export function stableStringify(value: unknown): string {
  if (Array.isArray(value)) return `[${value.map(stableStringify).join(",")}]`;
  if (value && typeof value === "object") {
    return `{${Object.keys(value as Raw)
      .filter(k => (value as Raw)[k] !== undefined)
      .sort()
      .map(k => `${JSON.stringify(k)}:${stableStringify((value as Raw)[k])}`)
      .join(",")}}`;
  }
  return JSON.stringify(value);
}

function withoutId(raw: object): Raw {
  const { id, ...rest } = raw as Raw;
  return rest;
}

function mostCommon(values: number[]): number | undefined {
  const counts = new Map<number, number>();
  for (const v of values) counts.set(v, (counts.get(v) ?? 0) + 1);
  let best: number | undefined;
  let bestCount = 0;
  for (const [v, count] of counts) {
    if (count > bestCount) {
      best = v;
      bestCount = count;
    }
  }
  return best;
}

/** Legacy cost: direct ingredients + every per-cake bundle quantity (as the old code did). */
function legacyCost(raw: Cake, ingredientsById: Map<string, Ingredient>): number {
  const quantities = [
    ...normalizeQuantities(raw.ingredients),
    ...(Array.isArray(raw.bundles) ? raw.bundles : []).flatMap(b => normalizeQuantities((b as unknown as Raw)?.ingredientQuantities)),
  ];
  return quantities.reduce((total, q) => {
    const ingredient = ingredientsById.get(q.ingredientId);
    return ingredient ? total + calculateIngredientCost(ingredient, q.quantity) : total;
  }, 0);
}

export function planMigration(raw: RawData): MigrationPlan {
  const updates: MigrationUpdate[] = [];
  const warnings: string[] = [];

  const push = (collection: string, rawDoc: { id?: string; name?: string }, data: Raw) => {
    if (rawDoc.id && stableStringify(withoutId(rawDoc)) !== stableStringify(data)) {
      const name = typeof data.name === "string" ? data.name : rawDoc.name ?? rawDoc.id;
      updates.push({ collection, id: rawDoc.id, name, data });
    }
  };

  // Sizes
  let sizes = (raw.sizes ?? []).map(normalizeSize);
  if (sizes.length === 0) {
    sizes = legacySizes(raw.config ?? DEFAULT_CONFIG);
    for (const size of sizes) {
      updates.push({ collection: Endpoints.sizes, id: size.id!, name: size.name, data: serializeSize(size) });
    }
  } else {
    (raw.sizes ?? []).forEach((rawSize, i) => push(Endpoints.sizes, rawSize, serializeSize(sizes[i])));
  }
  const sizeIds = new Set(sizes.map(s => s.id));

  // Ingredients
  const ingredients = raw.ingredients.map(normalizeIngredient);
  ingredients.forEach((ingredient, i) => {
    if (!isUnit(ingredient.unit)) warnings.push(`Ingrediente ${ingredient.name}: unidade inválida (${String(ingredient.unit)}).`);
    push(Endpoints.ingredients, raw.ingredients[i], serializeIngredient(ingredient));
  });
  const ingredientsById = indexById(ingredients);
  const ingredientName = (id: string) => ingredientsById.get(id)?.name ?? `ingrediente removido (${id})`;

  // Legacy per-cake quantities, grouped by bundle → ingredient → values (in cake order)
  const usedQuantities = new Map<string, Map<string, number[]>>();
  for (const rawCake of raw.cakes) {
    if (!Array.isArray(rawCake.bundles)) continue;
    for (const item of rawCake.bundles as unknown as Raw[]) {
      const bundleId = extractId(item?.id) ?? extractId(item?.bundleId);
      if (!bundleId || !("ingredientQuantities" in (item ?? {}))) continue;
      const byIngredient = usedQuantities.get(bundleId) ?? new Map<string, number[]>();
      for (const q of normalizeQuantities(item.ingredientQuantities)) {
        if (q.quantity > 0) byIngredient.set(q.ingredientId, [...(byIngredient.get(q.ingredientId) ?? []), q.quantity]);
      }
      usedQuantities.set(bundleId, byIngredient);
    }
  }

  // Bundles: legacy ones get a recipe from the most common quantity
  const bundles = raw.bundles.map(rawBundle => {
    const bundle = normalizeBundle(rawBundle);
    if (isLegacyBundle(rawBundle)) {
      const byIngredient = usedQuantities.get(bundle.id!) ?? new Map<string, number[]>();
      bundle.ingredients = bundle.ingredients.map(item => ({
        ingredientId: item.ingredientId,
        quantity: mostCommon(byIngredient.get(item.ingredientId) ?? []) ?? 0,
      }));
    }
    for (const item of bundle.ingredients) {
      if (!ingredientsById.has(item.ingredientId)) {
        warnings.push(`Conjunto ${bundle.name}: usa um ingrediente que foi removido (${item.ingredientId}).`);
      } else if (!(item.quantity > 0)) {
        warnings.push(`Conjunto ${bundle.name}: nenhum bolo tem quantidade para ${ingredientName(item.ingredientId)}. Preencha a receita.`);
      }
    }
    push(Endpoints.bundles, rawBundle, serializeBundle(bundle));
    return bundle;
  });
  const bundlesById = indexById(bundles);

  // Cakes: keep only quantities that differ from the recipe
  const cakes = raw.cakes.map(rawCake => {
    const cake = normalizeCake(rawCake);
    if (!sizeIds.has(cake.frame)) warnings.push(`Bolo ${cake.name}: tamanho inválido (${String(cake.frame)}).`);

    cake.bundles = (cake.bundles ?? []).flatMap(cakeBundle => {
      const bundle = bundlesById.get(cakeBundle.id);
      if (!bundle) {
        warnings.push(`Bolo ${cake.name}: usa um conjunto que foi removido. A referência será retirada.`);
        return [];
      }
      const recipe = new Map(bundle.ingredients.map(i => [i.ingredientId, i.quantity]));

      if (isLegacyCake(rawCake)) {
        const filled = new Set(cakeBundle.quantityOverrides.map(o => o.ingredientId));
        for (const item of bundle.ingredients) {
          if (!filled.has(item.ingredientId) && item.quantity > 0) {
            warnings.push(`Bolo ${cake.name}: ${bundle.name} não tinha quantidade de ${ingredientName(item.ingredientId)}; passa a usar a receita.`);
          }
        }
      }

      const overrides = cakeBundle.quantityOverrides.filter(o => {
        if (!recipe.has(o.ingredientId)) {
          warnings.push(`Bolo ${cake.name}: ${ingredientName(o.ingredientId)} não faz mais parte de ${bundle.name} e deixa de ser cobrado.`);
          return false;
        }
        return o.quantity !== recipe.get(o.ingredientId);
      });
      return [{ id: cakeBundle.id, quantityOverrides: overrides }];
    });

    push(Endpoints.cakes, rawCake, serializeCake(cake));
    return cake;
  });

  // Cost check: base cost before (as the data reads today) vs after
  const after = hydrateCakes(cakes, ingredientsById, indexById(hydrateBundles(bundles, ingredientsById)));
  const currentBundlesById = indexById(hydrateBundles(raw.bundles.map(normalizeBundle), ingredientsById));
  const costChanges = raw.cakes.flatMap((rawCake, i) => {
    const before = isLegacyCake(rawCake)
      ? legacyCost(rawCake, ingredientsById)
      : calculateCakeBaseCost(hydrateCakes([normalizeCake(rawCake)], ingredientsById, currentBundlesById)[0]);
    const afterCost = calculateCakeBaseCost(after[i]);
    return Math.abs(before - afterCost) > 0.005 ? [{ cakeName: cakes[i].name, before, after: afterCost }] : [];
  });

  return { updates, warnings, costChanges };
}
