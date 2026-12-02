import type { Base } from "@models/Base";

export const UNITS = ["kg", "g", "l", "ml", "un"] as const;
export type Unit = typeof UNITS[number];

export function isUnit(value: unknown): value is Unit {
    return typeof value === "string" && (UNITS as readonly string[]).includes(value);
}

export interface PriceHistoryEntry {
    price: number;
    quantity: number;
    /** Unit of `quantity` at that time (missing in entries saved before units were recorded) */
    unit?: Unit;
    /** ISO date */
    date: string;
}

export interface Ingredient extends Base {
    price: number;
    quantity: number;
    unit: Unit;
    /** ISO date of the last price/quantity change */
    priceUpdatedAt?: string;
    /** Previous prices, newest first (capped) */
    priceHistory?: PriceHistoryEntry[];
}
