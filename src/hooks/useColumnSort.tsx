import { useCallback, useMemo, useState } from "react";

type SortDirection = 'ascending' | 'descending';

const CURRENCY = /^-?(\d{1,3}(\.\d{3})+|\d+)(,\d+)?$/;

/**
 * Turns Brazilian formatted numbers ("1.234,56", "10,50") into numbers so they sort
 * numerically; anything else is compared as text.
 */
export function toSortable(value: unknown): number | string {
  if (typeof value === "number") return value;
  if (typeof value === "string") {
    const trimmed = value.replace(/^R\$\s*/, "").trim();
    if (CURRENCY.test(trimmed)) return parseFloat(trimmed.replace(/\./g, "").replace(",", "."));
    return value;
  }
  return value == null ? "" : JSON.stringify(value);
}

export function compareValues(a: unknown, b: unknown): number {
  const x = toSortable(a);
  const y = toSortable(b);
  if (typeof x === "number" && typeof y === "number") return x - y;
  return String(x).localeCompare(String(y), "pt-BR", { sensitivity: "base", numeric: true });
}

export function useColumnSort<T>(initialData: T[]) {
  const [sortColumn, setSortColumn] = useState<keyof T | null>(null);
  const [sortDirection, setSortDirection] = useState<SortDirection>('ascending');

  const data = useMemo(() => {
    if (!sortColumn) return initialData;
    const factor = sortDirection === 'ascending' ? 1 : -1;
    return [...initialData].sort((a, b) => factor * compareValues(a[sortColumn], b[sortColumn]));
  }, [initialData, sortColumn, sortDirection]);

  const handleSort = useCallback((column: keyof T) => {
    setSortDirection(prev => (sortColumn === column && prev === 'ascending' ? 'descending' : 'ascending'));
    setSortColumn(column);
  }, [sortColumn]);

  return { data, sortColumn, sortDirection, handleSort };
}
