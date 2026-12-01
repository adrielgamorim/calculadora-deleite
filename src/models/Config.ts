import type { Base } from "@models/Base";

export type RoundingStrategy = "none" | "to_90" | "to_50" | "to_integer";

export interface Config extends Base {
    /** Cost share of the selling price (CMV %). 33.33 = cost × 3 */
    conversionRate: number;
    /** @deprecated Legacy packaging per frame; now stored in each Size. Used only before migration. */
    frame15PackagingPrice: number;
    /** @deprecated see frame15PackagingPrice */
    frame25PackagingPrice: number;
    /** @deprecated see frame15PackagingPrice */
    frame35PackagingPrice: number;
    slicePackagingPrice: number;
    ifoodTax: number;
    roundingStrategy: RoundingStrategy;
    /** Labor cost per hour (R$/h), multiplied by each cake's prep time */
    laborCostPerHour?: number;
    /** Gas/energy/other overhead as % of the ingredient cost */
    overheadPercentage?: number;
    /** Waste/loss as % of the ingredient cost */
    wastePercentage?: number;
    /** Ingredient prices older than this are flagged as outdated */
    priceStaleDays?: number;
}
