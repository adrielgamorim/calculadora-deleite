import type { Base } from "@models/Base";
import type { Ingredient } from "@models/Ingredient";
import type { Bundle } from "@models/Bundle";

export interface CakeIngredient {
    ingredientId: string;
    quantity: number;
}

/**
 * A bundle used in a cake. The cake uses the bundle's recipe; `quantityOverrides`
 * only stores the quantities this cake changed (0 = not used in this cake).
 * Recipe edits therefore update every non-overridden quantity.
 */
export interface CakeBundle {
    id: string;
    quantityOverrides: CakeIngredient[];
}

/** Effective quantity of a bundle ingredient in a cake. */
export interface EffectiveBundleIngredient extends CakeIngredient {
    ingredient: Ingredient;
    recipeQuantity: number;
    isOverride: boolean;
}

export interface Cake extends Base {
    /** Extra ingredients specific to this cake (outside any bundle). */
    ingredients?: CakeIngredient[];
    bundles?: CakeBundle[];
    /** Size id (legacy ids: "frame15", "frame25", "frame35") */
    frame: string;
    /** Hands-on preparation time, for the labor cost */
    prepMinutes?: number;
    // Hydrated data (populated in memory by hydrateCakes in @domain/catalog)
    hydratedIngredients?: Array<CakeIngredient & { ingredient: Ingredient }>;
    hydratedBundles?: Array<CakeBundle & {
        bundle: Bundle;
        /** Recipe quantities with this cake's overrides applied (used for pricing). */
        hydratedQuantities: EffectiveBundleIngredient[];
    }>;
}
