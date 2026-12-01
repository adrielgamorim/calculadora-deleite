import type { Base } from "@models/Base";
import type { Ingredient } from "@models/Ingredient";

/** One ingredient of the bundle's base recipe. */
export interface BundleIngredient {
    ingredientId: string;
    quantity: number;
}

/** A bundle is a base recipe (e.g. ganache): ingredients with default quantities. */
export interface Bundle extends Base {
    ingredients: BundleIngredient[];
    // Hydrated data (populated in memory by hydrateBundles in @domain/catalog)
    hydratedIngredients?: Array<BundleIngredient & { ingredient: Ingredient }>;
}
