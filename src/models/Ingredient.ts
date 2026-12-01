import type { Base } from "@models/Base";

export const UNITS = ["kg", "g", "l", "ml", "un"] as const;
export type Unit = typeof UNITS[number];

export function isUnit(value: unknown): value is Unit {
    return typeof value === "string" && (UNITS as readonly string[]).includes(value);
}

export interface Ingredient extends Base {
    price: number;
    quantity: number;
    unit: Unit;
}
