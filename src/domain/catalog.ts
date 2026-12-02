import type { Bundle, BundleIngredient } from "@models/Bundle";
import type { Cake, CakeBundle, CakeIngredient, EffectiveBundleIngredient } from "@models/Cake";
import { isUnit, type Ingredient } from "@models/Ingredient";

/**
 * Pure catalog functions: normalization of stored data (current and legacy formats),
 * in-memory hydration, usage checks and data-consistency issues.
 *
 * Stored formats
 * - Current: bundle.ingredients = [{ ingredientId, quantity }] (base recipe);
 *            cake.bundles = [{ id, quantityOverrides: [{ ingredientId, quantity }] }]
 * - Legacy:  bundle.ingredients = ["id"] or [{ id, ...ingredient }] (no recipe quantities);
 *            cake.bundles = [{ id | bundleId, ingredientQuantities: [...] }] (all quantities per cake)
 *
 * Legacy cake quantities are read as overrides, so costs stay identical until the
 * data is migrated (see @domain/migration). Exception: quantities for ingredients that
 * were removed from the bundle are no longer charged (that was a bug).
 */

type Raw = Record<string, unknown>;

/** Legacy data stored references either as plain IDs or as `{ id }` objects. */
export function extractId(value: unknown): string | null {
  if (typeof value === "string") return value || null;
  if (value && typeof value === "object" && typeof (value as Raw).id === "string") {
    return ((value as Raw).id as string) || null;
  }
  return null;
}

export function toNumber(value: unknown): number {
  if (typeof value === "number") return Number.isFinite(value) ? value : 0;
  const n = typeof value === "string" ? parseFloat(value.replace(",", ".")) : NaN;
  return Number.isFinite(n) ? n : 0;
}

export function normalizeQuantities(list: unknown): CakeIngredient[] {
  if (!Array.isArray(list)) return [];
  const seen = new Set<string>();
  return list.flatMap(item => {
    const ingredientId = extractId((item as Raw)?.ingredientId);
    if (!ingredientId || seen.has(ingredientId)) return [];
    seen.add(ingredientId);
    return [{ ingredientId, quantity: toNumber((item as Raw).quantity) }];
  });
}

export function normalizeIngredient(raw: Ingredient): Ingredient {
  return {
    id: raw.id,
    name: typeof raw.name === "string" ? raw.name.trim() : "",
    price: toNumber(raw.price),
    quantity: toNumber(raw.quantity),
    unit: raw.unit,
    priceUpdatedAt: typeof raw.priceUpdatedAt === "string" ? raw.priceUpdatedAt : undefined,
    priceHistory: Array.isArray(raw.priceHistory)
      ? raw.priceHistory.map(h => ({ price: toNumber(h?.price), quantity: toNumber(h?.quantity), unit: isUnit(h?.unit) ? h.unit : undefined, date: String(h?.date ?? "") }))
      : undefined,
  };
}

/** True when the stored bundle has no recipe quantities (legacy format). */
export function isLegacyBundle(raw: Bundle): boolean {
  if (!Array.isArray(raw.ingredients)) return true;
  return (raw.ingredients as unknown[]).some(item => !(item && typeof item === "object" && "ingredientId" in item));
}

/** True when the stored cake uses the legacy bundle format. */
export function isLegacyCake(raw: Cake): boolean {
  return Array.isArray(raw.bundles) &&
    (raw.bundles as unknown[]).some(item => !(item && typeof item === "object" && "quantityOverrides" in item));
}

export function normalizeBundle(raw: Bundle): Bundle {
  const seen = new Set<string>();
  const ingredients: BundleIngredient[] = Array.isArray(raw.ingredients)
    ? (raw.ingredients as unknown[]).flatMap(item => {
        const isCurrent = item && typeof item === "object" && "ingredientId" in item;
        const ingredientId = isCurrent ? extractId((item as Raw).ingredientId) : extractId(item);
        if (!ingredientId || seen.has(ingredientId)) return [];
        seen.add(ingredientId);
        // Legacy ingredient objects have a `quantity` (package size), not a recipe quantity
        return [{ ingredientId, quantity: isCurrent ? toNumber((item as Raw).quantity) : 0 }];
      })
    : [];
  return { id: raw.id, name: typeof raw.name === "string" ? raw.name.trim() : "", ingredients };
}

export function normalizeCake(raw: Cake): Cake {
  const bundles: CakeBundle[] = Array.isArray(raw.bundles)
    ? (raw.bundles as unknown[]).flatMap(item => {
        const r = item as Raw;
        const id = extractId(r?.id) ?? extractId(r?.bundleId);
        if (!id) return [];
        const overrides = "quantityOverrides" in (r ?? {})
          ? normalizeQuantities(r.quantityOverrides)
          // Legacy: every per-cake quantity becomes an override (0 = not filled → use recipe)
          : normalizeQuantities(r.ingredientQuantities).filter(q => q.quantity > 0);
        return [{ id, quantityOverrides: overrides }];
      })
    : [];

  return {
    id: raw.id,
    name: typeof raw.name === "string" ? raw.name.trim() : "",
    frame: raw.frame,
    prepMinutes: raw.prepMinutes === undefined ? undefined : toNumber(raw.prepMinutes),
    ingredients: normalizeQuantities(raw.ingredients),
    bundles,
  };
}

/** Data written to Firestore (no id, no hydrated fields). */
export function serializeIngredient(i: Ingredient) {
  return {
    name: i.name,
    price: i.price,
    quantity: i.quantity,
    unit: i.unit,
    priceUpdatedAt: i.priceUpdatedAt,
    priceHistory: i.priceHistory,
  };
}

export function serializeBundle(b: Bundle) {
  return {
    name: b.name,
    ingredients: b.ingredients.map(i => ({ ingredientId: i.ingredientId, quantity: i.quantity })),
  };
}

export function serializeCake(c: Cake) {
  return {
    name: c.name,
    frame: c.frame,
    prepMinutes: c.prepMinutes,
    ingredients: (c.ingredients ?? []).map(i => ({ ingredientId: i.ingredientId, quantity: i.quantity })),
    bundles: (c.bundles ?? []).map(b => ({
      id: b.id,
      quantityOverrides: b.quantityOverrides.map(q => ({ ingredientId: q.ingredientId, quantity: q.quantity })),
    })),
  };
}

export function indexById<T extends { id?: string }>(items: T[]): Map<string, T> {
  return new Map(items.filter(i => i.id).map(i => [i.id!, i]));
}

export function hydrateBundles(bundles: Bundle[], ingredientsById: Map<string, Ingredient>): Bundle[] {
  return bundles.map(bundle => ({
    ...bundle,
    hydratedIngredients: bundle.ingredients.flatMap(item => {
      const ingredient = ingredientsById.get(item.ingredientId);
      return ingredient ? [{ ...item, ingredient }] : [];
    }),
  }));
}

/** Recipe quantities with the cake's overrides applied. Overrides outside the recipe are ignored. */
export function getEffectiveQuantities(
  bundle: Bundle,
  cakeBundle: CakeBundle,
  ingredientsById: Map<string, Ingredient>
): EffectiveBundleIngredient[] {
  const overrides = new Map(cakeBundle.quantityOverrides.map(o => [o.ingredientId, o.quantity]));
  return bundle.ingredients.flatMap(item => {
    const ingredient = ingredientsById.get(item.ingredientId);
    if (!ingredient) return [];
    const override = overrides.get(item.ingredientId);
    return [{
      ingredientId: item.ingredientId,
      ingredient,
      recipeQuantity: item.quantity,
      quantity: override ?? item.quantity,
      isOverride: override !== undefined && override !== item.quantity,
    }];
  });
}

export function hydrateCakes(
  cakes: Cake[],
  ingredientsById: Map<string, Ingredient>,
  bundlesById: Map<string, Bundle>
): Cake[] {
  return cakes.map(cake => ({
    ...cake,
    hydratedIngredients: (cake.ingredients ?? []).flatMap(item => {
      const ingredient = ingredientsById.get(item.ingredientId);
      return ingredient ? [{ ...item, ingredient }] : [];
    }),
    hydratedBundles: (cake.bundles ?? []).flatMap(cakeBundle => {
      const bundle = bundlesById.get(cakeBundle.id);
      if (!bundle) return [];
      return [{ ...cakeBundle, bundle, hydratedQuantities: getEffectiveQuantities(bundle, cakeBundle, ingredientsById) }];
    }),
  }));
}

export function isIngredientUsedInBundles(ingredientId: string, bundles: Bundle[]): boolean {
  return bundles.some(bundle => bundle.ingredients.some(i => i.ingredientId === ingredientId));
}

export function isIngredientUsedInCakes(ingredientId: string, cakes: Cake[]): boolean {
  return cakes.some(cake =>
    cake.ingredients?.some(item => item.ingredientId === ingredientId) ||
    cake.bundles?.some(b => b.quantityOverrides.some(item => item.ingredientId === ingredientId))
  );
}

export function isBundleUsedInCakes(bundleId: string, cakes: Cake[]): boolean {
  return cakes.some(cake => cake.bundles?.some(b => b.id === bundleId));
}

/** Problems with a bundle's recipe (pt-BR messages). */
export function getBundleIssues(bundle: Bundle, ingredientsById: Map<string, Ingredient>): string[] {
  const issues: string[] = [];
  for (const item of bundle.ingredients) {
    const ingredient = ingredientsById.get(item.ingredientId);
    if (!ingredient) issues.push("Usa um ingrediente que foi removido.");
    else if (!(item.quantity > 0)) issues.push(`${ingredient.name} sem quantidade na receita.`);
  }
  return issues;
}

/**
 * Lists consistency problems that make a cake's cost wrong (pt-BR messages):
 * deleted ingredients/bundles, extra ingredients with quantity <= 0, incomplete bundle
 * recipes (not overridden by the cake) and overrides for ingredients no longer in the recipe.
 */
export function getCakeIssues(
  cake: Cake,
  ingredientsById: Map<string, Ingredient>,
  bundlesById: Map<string, Bundle>
): string[] {
  const issues: string[] = [];
  const name = (id: string) => ingredientsById.get(id)?.name ?? "ingrediente removido";

  for (const item of cake.ingredients ?? []) {
    if (!ingredientsById.has(item.ingredientId)) {
      issues.push("Usa um ingrediente que foi removido.");
    } else if (!(item.quantity > 0)) {
      issues.push(`${name(item.ingredientId)} está com quantidade 0.`);
    }
  }

  for (const cakeBundle of cake.bundles ?? []) {
    const bundle = bundlesById.get(cakeBundle.id);
    if (!bundle) {
      issues.push("Usa um conjunto que foi removido.");
      continue;
    }

    const overrides = new Map(cakeBundle.quantityOverrides.map(o => [o.ingredientId, o.quantity]));
    for (const item of bundle.ingredients) {
      if (!overrides.has(item.ingredientId) && !(item.quantity > 0)) {
        issues.push(`${bundle.name}: ${name(item.ingredientId)} sem quantidade na receita.`);
      }
    }
    for (const ingredientId of overrides.keys()) {
      if (!bundle.ingredients.some(i => i.ingredientId === ingredientId)) {
        issues.push(`${bundle.name}: ajuste de ${name(ingredientId)} ignorado (não faz mais parte da receita).`);
      }
    }
  }

  return issues;
}

/** Name comparison key: trimmed, lowercase, without accents and repeated spaces. */
export function normalizeName(name: string): string {
  return name
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .trim()
    .replace(/\s+/g, " ")
    .toLowerCase();
}

/** True when another item (different id) already has the same normalized name. */
export function hasDuplicateName<T extends { id?: string; name: string }>(
  items: T[],
  name: string,
  ignoreId?: string | null,
  sameGroup: (item: T) => boolean = () => true
): boolean {
  const key = normalizeName(name);
  return items.some(item => item.id !== ignoreId && sameGroup(item) && normalizeName(item.name) === key);
}
