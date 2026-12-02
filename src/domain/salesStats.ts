import type { Customer } from "@models/Customer";
import type { Order, OrderChannel } from "@models/Order";
import { normalizeName } from "@domain/catalog";
import { CHANNEL_LABELS, FULFILLMENT_LABELS, PAYMENT_LABELS, STATUS_LABELS, orderTotals, toISODate } from "@domain/orders";
import { roundUpToCents } from "@domain/pricing";
import { toCsv } from "@domain/csv";
import { formatPhone } from "@domain/whatsapp";

/** Pure functions for sales reports: period stats, best sellers, calendar grid, customer history. */

export interface MonthRange {
  from: string;
  to: string;
}

/** First and last day (YYYY-MM-DD) of the month `offset` months from `today`'s month. */
export function monthRange(today: string, offset = 0): MonthRange {
  const [y, m] = today.split("-").map(Number);
  return {
    from: toISODate(new Date(y, m - 1 + offset, 1)),
    to: toISODate(new Date(y, m + offset, 0)),
  };
}

const inRange = (order: Order, range: MonthRange) => order.dueDate >= range.from && order.dueDate <= range.to;
const active = (order: Order) => order.status !== "cancelled";

export interface TopItem {
  key: string;
  description: string;
  quantity: number;
  revenue: number;
}

export interface SalesStats {
  count: number;
  revenue: number;
  profit: number;
  averageTicket: number;
  /** Some order has items without cost (profit is overestimated) */
  hasUnknownCost: boolean;
  byChannel: Array<{ channel: OrderChannel; count: number; revenue: number }>;
  topItems: TopItem[];
}

/**
 * Stats of non-cancelled orders due in the range. Revenue is the order total (with
 * delivery fee and discount); best sellers group cakes/bundles by id and custom items
 * by their normalized description.
 */
export function computeSalesStats(orders: Order[], range: MonthRange, topLimit = 5): SalesStats {
  const list = orders.filter(o => active(o) && inRange(o, range));
  const totals = list.map(orderTotals);
  const revenue = totals.reduce((t, x) => t + x.total, 0);

  const channels = new Map<OrderChannel, { count: number; revenue: number }>();
  list.forEach((order, i) => {
    const entry = channels.get(order.channel) ?? { count: 0, revenue: 0 };
    channels.set(order.channel, { count: entry.count + 1, revenue: entry.revenue + totals[i].total });
  });

  const items = new Map<string, TopItem>();
  for (const order of list) {
    for (const item of order.items) {
      const key = item.refId ? `${item.kind}:${item.refId}` : `custom:${normalizeName(item.description)}`;
      const entry = items.get(key) ?? { key, description: item.description, quantity: 0, revenue: 0 };
      entry.quantity += item.quantity;
      entry.revenue += item.quantity * item.unitPrice;
      items.set(key, entry);
    }
  }

  return {
    count: list.length,
    revenue,
    profit: totals.reduce((t, x) => t + x.profit, 0),
    averageTicket: list.length ? revenue / list.length : 0,
    hasUnknownCost: totals.some(x => x.hasUnknownCost),
    byChannel: [...channels.entries()]
      .map(([channel, v]) => ({ channel, ...v }))
      .sort((a, b) => b.revenue - a.revenue),
    topItems: [...items.values()]
      .sort((a, b) => b.revenue - a.revenue || b.quantity - a.quantity)
      .slice(0, topLimit),
  };
}

/** Amount still to receive: unpaid, non-cancelled orders (any date). */
export function receivable(orders: Order[]): { count: number; total: number } {
  const unpaid = orders.filter(o => active(o) && !o.paid);
  return { count: unpaid.length, total: unpaid.reduce((t, o) => t + orderTotals(o).total, 0) };
}

/** Percentage change, or null when there is no base to compare. */
export function percentChange(current: number, previous: number): number | null {
  return previous > 0 ? ((current - previous) / previous) * 100 : null;
}

/** Calendar weeks (Sunday first) covering the month, as YYYY-MM-DD; days outside the month included. */
export function monthGrid(year: number, month: number): string[][] {
  const first = new Date(year, month - 1, 1);
  const start = new Date(year, month - 1, 1 - first.getDay());
  const last = new Date(year, month, 0);
  const weeks: string[][] = [];
  const cursor = new Date(start);
  while (cursor <= last || weeks.length === 0 || weeks[weeks.length - 1].length < 7) {
    if (!weeks.length || weeks[weeks.length - 1].length === 7) weeks.push([]);
    weeks[weeks.length - 1].push(toISODate(cursor));
    cursor.setDate(cursor.getDate() + 1);
  }
  return weeks;
}

/** Orders grouped by due date, sorted by time (orders without time last). */
export function ordersByDay(orders: Order[]): Map<string, Order[]> {
  const byDay = new Map<string, Order[]>();
  for (const order of orders) {
    const list = byDay.get(order.dueDate) ?? [];
    list.push(order);
    byDay.set(order.dueDate, list);
  }
  for (const list of byDay.values()) {
    list.sort((a, b) => (a.dueTime ?? "99:99").localeCompare(b.dueTime ?? "99:99"));
  }
  return byDay;
}

export interface CustomerHistory {
  orders: Order[];
  count: number;
  /** Total of non-cancelled orders */
  totalSpent: number;
  /** Most recent due date up to today */
  lastOrderDate?: string;
  /** Next scheduled due date after today */
  nextOrderDate?: string;
}

/**
 * Orders of a customer, newest first: linked by id, or by the same normalized name when the
 * order is not linked to any saved customer (no customerId, or its customer was deleted).
 */
export function customerHistory(
  customer: Customer,
  orders: Order[],
  today: string,
  savedCustomerIds: ReadonlySet<string | undefined> = new Set([customer.id])
): CustomerHistory {
  const name = normalizeName(customer.name);
  const list = orders
    .filter(o =>
      o.customerId === customer.id ||
      ((!o.customerId || !savedCustomerIds.has(o.customerId)) && normalizeName(o.name) === name)
    )
    .sort((a, b) => b.dueDate.localeCompare(a.dueDate));
  const valid = list.filter(active);
  const future = valid.filter(o => o.dueDate > today);
  return {
    orders: list,
    count: valid.length,
    totalSpent: valid.reduce((t, o) => t + orderTotals(o).total, 0),
    lastOrderDate: valid.find(o => o.dueDate <= today)?.dueDate,
    nextOrderDate: future[future.length - 1]?.dueDate,
  };
}

const CSV_HEADERS = [
  "Entrega", "Horário", "Cliente", "Telefone", "Itens", "Canal", "Retirada/Entrega", "Endereço",
  "Subtotal", "Desconto", "Taxa de entrega", "Total", "Custo", "Comissão", "Lucro", "Situação", "Pago", "Pagamento", "Observações",
];

/** One CSV row per order (Brazilian spreadsheet format, see toCsv). */
export function ordersCsv(orders: Order[]): string {
  const brDate = (iso: string) => iso.split("-").reverse().join("/");
  return toCsv(
    CSV_HEADERS,
    orders.map(order => {
      const totals = orderTotals(order);
      return [
        brDate(order.dueDate),
        order.dueTime ?? "",
        order.name,
        // Formatted: digits alone become a number in spreadsheets (1,2E+10), "+55" a formula
        formatPhone(order.customerPhone),
        order.items.map(item => `${item.quantity}x ${item.description}`).join(", "),
        CHANNEL_LABELS[order.channel],
        FULFILLMENT_LABELS[order.fulfillment],
        order.address ?? "",
        roundUpToCents(totals.subtotal),
        roundUpToCents(order.discount),
        roundUpToCents(order.deliveryFee),
        roundUpToCents(totals.total),
        roundUpToCents(totals.cost),
        roundUpToCents(totals.fees),
        roundUpToCents(totals.profit),
        STATUS_LABELS[order.status],
        order.paid ? "Sim" : "Não",
        order.paymentMethod ? PAYMENT_LABELS[order.paymentMethod] : "",
        order.notes ?? "",
      ];
    })
  );
}
