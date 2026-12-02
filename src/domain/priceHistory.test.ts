import { describe, expect, it } from "vitest";
import type { Ingredient } from "@models/Ingredient";
import { MAX_PRICE_HISTORY, applyPriceChange, daysSince, describeAge, historyUnits, isPriceStale } from "@domain/priceHistory";

const now = new Date("2026-12-01T12:00:00Z");
const base: Ingredient = { id: "i", name: "Farinha", price: 6, quantity: 1, unit: "kg", priceUpdatedAt: "2026-10-01T12:00:00Z", priceHistory: [] };

describe("applyPriceChange", () => {
  it("stamps new ingredients", () => {
    const { id: _id, ...next } = base;
    expect(applyPriceChange(null, next as Ingredient, now)).toMatchObject({ priceUpdatedAt: now.toISOString(), priceHistory: [] });
  });

  it("keeps date and history when only the name changes", () => {
    const saved = applyPriceChange(base, { ...base, name: "Farinha de trigo" }, now);
    expect(saved.priceUpdatedAt).toBe(base.priceUpdatedAt);
    expect(saved.priceHistory).toEqual([]);
  });

  it("pushes the previous price when the price or package changes", () => {
    const saved = applyPriceChange(base, { ...base, price: 7.5 }, now);
    expect(saved.priceUpdatedAt).toBe(now.toISOString());
    expect(saved.priceHistory).toEqual([{ price: 6, quantity: 1, unit: "kg", date: "2026-10-01T12:00:00Z" }]);

    const again = applyPriceChange(saved, { ...saved, quantity: 5 }, now);
    expect(again.priceHistory?.map(h => h.price)).toEqual([7.5, 6]);
  });

  it("caps the history", () => {
    let current = base;
    for (let i = 0; i < MAX_PRICE_HISTORY + 5; i++) current = applyPriceChange(current, { ...current, price: current.price + 1 }, now);
    expect(current.priceHistory).toHaveLength(MAX_PRICE_HISTORY);
  });

  it("records legacy prices without date", () => {
    const legacy = { ...base, priceUpdatedAt: undefined, priceHistory: undefined };
    expect(applyPriceChange(legacy, { ...legacy, price: 8 }, now).priceHistory).toEqual([{ price: 6, quantity: 1, unit: "kg", date: "" }]);
  });

  it("records a unit change, even with the same price and quantity", () => {
    const saved = applyPriceChange(base, { ...base, unit: "g" }, now);
    expect(saved.priceUpdatedAt).toBe(now.toISOString());
    expect(saved.priceHistory).toEqual([{ price: 6, quantity: 1, unit: "kg", date: "2026-10-01T12:00:00Z" }]);
  });
});

describe("staleness", () => {
  it("counts days and flags old or undated prices", () => {
    expect(daysSince(base.priceUpdatedAt, now)).toBe(61);
    expect(isPriceStale(base, 90, now)).toBe(false);
    expect(isPriceStale(base, 60, now)).toBe(true);
    expect(isPriceStale({ ...base, priceUpdatedAt: undefined }, 90, now)).toBe(true);
    expect(describeAge(undefined, now)).toBe("sem data");
    expect(describeAge(now.toISOString(), now)).toBe("hoje");
  });
});

describe("historyUnits", () => {
  it("gives legacy entries the unit of the nearest newer recorded entry", () => {
    const history = [
      { price: 7, quantity: 1, unit: "g" as const, date: "" },
      { price: 6, quantity: 1, unit: "kg" as const, date: "" },
      { price: 5, quantity: 1, date: "" },
    ];
    expect(historyUnits(history, "un")).toEqual(["g", "kg", "kg"]);
    expect(historyUnits([{ price: 5, quantity: 1, date: "" }], "l")).toEqual(["l"]);
  });
});
