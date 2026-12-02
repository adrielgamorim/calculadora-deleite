import type { Ingredient, PriceHistoryEntry, Unit } from "@models/Ingredient";

export const MAX_PRICE_HISTORY = 20;
const DAY_MS = 24 * 60 * 60 * 1000;

/**
 * Returns the ingredient to save. When the price, package quantity or unit changed (or the
 * ingredient is new), stamps `priceUpdatedAt` and pushes the previous price to the history.
 */
export function applyPriceChange(previous: Ingredient | null, next: Ingredient, now: Date = new Date()): Ingredient {
  const stamp = now.toISOString();
  if (!previous) return { ...next, priceUpdatedAt: stamp, priceHistory: [] };

  const changed = previous.price !== next.price || previous.quantity !== next.quantity || previous.unit !== next.unit;
  if (!changed) {
    return { ...next, priceUpdatedAt: previous.priceUpdatedAt, priceHistory: previous.priceHistory };
  }

  const entry: PriceHistoryEntry = {
    price: previous.price,
    quantity: previous.quantity,
    unit: previous.unit,
    date: previous.priceUpdatedAt ?? "",
  };
  return {
    ...next,
    priceUpdatedAt: stamp,
    priceHistory: [entry, ...(previous.priceHistory ?? [])].slice(0, MAX_PRICE_HISTORY),
  };
}

/**
 * Unit of each history entry (newest first). Entries saved before units were recorded take
 * the unit of the nearest newer entry that has one (the unit in use back then), else the current one.
 */
export function historyUnits(history: PriceHistoryEntry[], currentUnit: Unit): Unit[] {
  let unit = currentUnit;
  return history.map(entry => (unit = entry.unit ?? unit));
}

/** Whole days since an ISO date, or null when unknown. */
export function daysSince(isoDate: string | undefined, now: Date = new Date()): number | null {
  if (!isoDate) return null;
  const time = Date.parse(isoDate);
  if (Number.isNaN(time)) return null;
  return Math.max(0, Math.floor((now.getTime() - time) / DAY_MS));
}

/** Price never dated (legacy) or older than `staleDays`. */
export function isPriceStale(ingredient: Ingredient, staleDays: number, now: Date = new Date()): boolean {
  const days = daysSince(ingredient.priceUpdatedAt, now);
  return days === null || days > staleDays;
}

export function describeAge(isoDate: string | undefined, now: Date = new Date()): string {
  const days = daysSince(isoDate, now);
  if (days === null) return "sem data";
  if (days === 0) return "hoje";
  if (days === 1) return "há 1 dia";
  return `há ${days} dias`;
}

export function formatDate(isoDate: string | undefined): string {
  if (!isoDate) return "sem data";
  const date = new Date(isoDate);
  return Number.isNaN(date.getTime()) ? "sem data" : date.toLocaleDateString("pt-BR");
}
