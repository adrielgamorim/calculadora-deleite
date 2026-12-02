import { describe, expect, it } from "vitest";
import type { Order } from "@models/Order";
import { emptyOrder } from "@domain/orders";
import { computeSalesStats, customerHistory, monthGrid, monthRange, ordersByDay, ordersCsv, percentChange, receivable } from "@domain/salesStats";

function order(overrides: Partial<Order>): Order {
  return { ...emptyOrder("2026-12-01"), name: "Ana", items: [], ...overrides };
}

const cake = (quantity: number, unitPrice: number, unitCost?: number) =>
  ({ kind: "cake" as const, refId: "c1", description: "Chocolate - Aro 15", quantity, unitPrice, unitCost });
const custom = (description: string, quantity: number, unitPrice: number) =>
  ({ kind: "custom" as const, description, quantity, unitPrice, unitCost: 0.5 });

const orders: Order[] = [
  order({ id: "a", dueDate: "2026-12-02", channel: "order", items: [cake(1, 35, 20)], paid: true }),
  order({ id: "b", dueDate: "2026-12-10", channel: "ifood", items: [cake(2, 44, 20), custom("Brigadeiro", 10, 2)], deliveryFee: 8 }),
  order({ id: "c", dueDate: "2026-12-15", channel: "order", items: [custom("brigadeiro ", 40, 2)], discount: 5, paid: true }),
  order({ id: "d", dueDate: "2026-12-20", channel: "order", items: [cake(1, 35, 20)], status: "cancelled" }),
  order({ id: "e", dueDate: "2026-11-30", channel: "counter", items: [custom("Torta", 1, 80)] }),
];

describe("monthRange", () => {
  it("returns the current and previous months", () => {
    expect(monthRange("2026-12-15")).toEqual({ from: "2026-12-01", to: "2026-12-31" });
    expect(monthRange("2026-12-15", -1)).toEqual({ from: "2026-11-01", to: "2026-11-30" });
    expect(monthRange("2027-01-10", -1)).toEqual({ from: "2026-12-01", to: "2026-12-31" });
    expect(monthRange("2024-03-01", -1)).toEqual({ from: "2024-02-01", to: "2024-02-29" });
  });
});

describe("computeSalesStats", () => {
  const stats = computeSalesStats(orders, monthRange("2026-12-01"));

  it("sums non-cancelled orders due in the period", () => {
    // a 35 + b (88 + 20 + 8 fee) 116 + c (80 − 5) 75 = 226
    expect(stats.count).toBe(3);
    expect(stats.revenue).toBe(226);
    expect(stats.averageTicket).toBeCloseTo(226 / 3);
    // profit: a 15 + b (108 − 45) 63 + c (80 − 5 − 20) 55 = 133
    expect(stats.profit).toBeCloseTo(133);
    expect(stats.hasUnknownCost).toBe(false);
  });

  it("groups by channel and best sellers (custom items by normalized description)", () => {
    expect(stats.byChannel).toEqual([
      { channel: "ifood", count: 1, revenue: 116 },
      { channel: "order", count: 2, revenue: 110 },
    ]);
    expect(stats.topItems).toEqual([
      { key: "cake:c1", description: "Chocolate - Aro 15", quantity: 3, revenue: 123 },
      { key: "custom:brigadeiro", description: "Brigadeiro", quantity: 50, revenue: 100 },
    ]);
  });

  it("handles an empty period", () => {
    const empty = computeSalesStats(orders, { from: "2025-01-01", to: "2025-01-31" });
    expect(empty).toMatchObject({ count: 0, revenue: 0, averageTicket: 0, topItems: [], byChannel: [] });
  });
});

describe("receivable and percentChange", () => {
  it("adds unpaid non-cancelled orders of any date", () => {
    expect(receivable(orders)).toEqual({ count: 2, total: 116 + 80 });
  });

  it("compares with the previous period", () => {
    expect(percentChange(150, 100)).toBe(50);
    expect(percentChange(50, 100)).toBe(-50);
    expect(percentChange(10, 0)).toBeNull();
  });
});

describe("calendar", () => {
  it("builds Sunday-first weeks covering the month", () => {
    const weeks = monthGrid(2026, 12); // 01/12/2026 is a Tuesday
    expect(weeks[0]).toEqual(["2026-11-29", "2026-11-30", "2026-12-01", "2026-12-02", "2026-12-03", "2026-12-04", "2026-12-05"]);
    expect(weeks.at(-1)!.at(-1)).toBe("2027-01-02");
    expect(weeks.every(w => w.length === 7)).toBe(true);
    expect(weeks).toHaveLength(5);
  });

  it("handles a month starting on Sunday", () => {
    expect(monthGrid(2026, 2)[0][0]).toBe("2026-02-01");
    expect(monthGrid(2026, 2)).toHaveLength(4);
  });

  it("groups orders by day sorted by time", () => {
    const byDay = ordersByDay([
      order({ id: "x", dueDate: "2026-12-02" }),
      order({ id: "y", dueDate: "2026-12-02", dueTime: "09:00" }),
      order({ id: "z", dueDate: "2026-12-03", dueTime: "10:00" }),
    ]);
    expect(byDay.get("2026-12-02")!.map(o => o.id)).toEqual(["y", "x"]);
    expect(byDay.get("2026-12-03")!.map(o => o.id)).toEqual(["z"]);
  });
});

describe("customerHistory", () => {
  it("links orders by id, or by name for orders without customerId", () => {
    const savedIds = new Set(["cu1", "other"]);
    const history = customerHistory({ id: "cu1", name: "Maria Silva" }, [
      order({ id: "1", name: "Maria", customerId: "cu1", dueDate: "2026-12-01", items: [cake(1, 35)] }),
      order({ id: "2", name: "maria  silva", dueDate: "2026-12-05", items: [cake(1, 40)] }),
      order({ id: "3", name: "Maria Silva", customerId: "other", dueDate: "2026-12-06", items: [cake(1, 99)] }),
      order({ id: "4", name: "Maria Silva", dueDate: "2026-12-07", items: [cake(1, 50)], status: "cancelled" }),
    ], "2026-12-31", savedIds);
    expect(history.orders.map(o => o.id)).toEqual(["4", "2", "1"]);
    expect(history.count).toBe(2);
    expect(history.totalSpent).toBe(75);
    expect(history.lastOrderDate).toBe("2026-12-05");
  });

  it("keeps the history of a deleted and re-saved customer (orders point to an id that no longer exists)", () => {
    const history = customerHistory({ id: "new", name: "João" }, [
      order({ id: "1", name: "João", customerId: "deleted", dueDate: "2026-11-10", items: [cake(1, 35)] }),
    ], "2026-12-01", new Set(["new"]));
    expect(history.count).toBe(1);
  });

  it("separates the last past order from the next scheduled one", () => {
    const history = customerHistory({ id: "cu1", name: "Ana" }, [
      order({ id: "past", name: "Ana", dueDate: "2026-11-28", items: [cake(1, 35)] }),
      order({ id: "soon", name: "Ana", dueDate: "2026-12-05", items: [cake(1, 35)] }),
      order({ id: "later", name: "Ana", dueDate: "2026-12-20", items: [cake(1, 35)] }),
    ], "2026-12-01");
    expect(history.lastOrderDate).toBe("2026-11-28");
    expect(history.nextOrderDate).toBe("2026-12-05");
  });
});

describe("ordersCsv", () => {
  it("writes one row per order with totals and labels", () => {
    const csv = ordersCsv([order({
      name: "Ana; Maria", dueDate: "2026-12-10", dueTime: "14:00", customerPhone: "+55 11999990000",
      channel: "ifood", marketplaceFee: 20, fulfillment: "delivery", address: "Rua A, 10", deliveryFee: 8, discount: 2,
      items: [cake(1, 35, 20), custom("Brigadeiro", 10, 2)], paid: true, paymentMethod: "pix", notes: "=HYPERLINK(1)",
    })]);
    const [header, row] = csv.replace("﻿", "").split("\r\n");
    expect(header.split(";")[0]).toBe("Entrega");
    // commission 20% of (55 - 2) = 10,6 → profit 55 - 2 - 25 - 10,6 = 17,4
    expect(row).toBe("10/12/2026;14:00;\"Ana; Maria\";(11) 99999-0000;1x Chocolate - Aro 15, 10x Brigadeiro;iFood;Entrega;Rua A, 10;55;2;8;61;25;10,6;17,4;Pendente;Sim;Pix;'=HYPERLINK(1)");
  });
});
