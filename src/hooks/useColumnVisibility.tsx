import { useEffect, useMemo, useState } from "react";
import { readPreference, writePreference } from "@helpers/preferences";

type Choices = Record<string, boolean>;

const isChoices = (value: unknown): value is Choices =>
  typeof value === "object" && value !== null && !Array.isArray(value) &&
  Object.values(value).every(v => typeof v === "boolean");

/**
 * Custom hook to manage column visibility in tables.
 *
 * Only the user's explicit choices are stored (column → shown/hidden), on top of the
 * defaults: columns added later keep their default visibility, and stale keys are ignored.
 *
 * @param defaultVisibleColumns - Keys of the columns visible by default
 * @param storageKey - When set, the choices are remembered in this browser (localStorage)
 * @param allColumns - Every column key; when given and no known column would be visible,
 *   the defaults are used (an empty table is never restored)
 *
 * @example
 * const { visibleColumns, toggleColumn, isColumnVisible } = useColumnVisibility(
 *   ['name', 'base', 'converted'], 'calculator.columns', allKeys
 * );
 */
export function useColumnVisibility<T extends string>(
  defaultVisibleColumns: T[],
  storageKey?: string,
  allColumns?: T[]
) {
  const [choices, setChoices] = useState<Choices>(() =>
    storageKey ? readPreference(storageKey, {}, isChoices) : {}
  );

  useEffect(() => {
    if (storageKey) writePreference(storageKey, choices);
  }, [storageKey, choices]);

  const { visibleColumns, isFallback } = useMemo(() => {
    const keys = new Set<T>([...defaultVisibleColumns, ...(allColumns ?? []), ...(Object.keys(choices) as T[])]);
    const visible = new Set([...keys].filter(key => choices[key] ?? defaultVisibleColumns.includes(key)));
    if (allColumns && !allColumns.some(key => visible.has(key))) {
      return { visibleColumns: new Set(defaultVisibleColumns), isFallback: true };
    }
    return { visibleColumns: visible, isFallback: false };
  }, [choices, defaultVisibleColumns, allColumns]);

  const toggleColumn = (column: T) => {
    // While the defaults are shown as a fallback (nothing would be visible), start the
    // choices over from the defaults so the toggle does what the checkbox shows
    setChoices(prev => ({ ...(isFallback ? {} : prev), [column]: !visibleColumns.has(column) }));
  };

  const isColumnVisible = (column: T): boolean => {
    return visibleColumns.has(column);
  };

  const showAllColumns = (columns: T[]) => {
    setChoices(Object.fromEntries(columns.map(c => [c, true])));
  };

  const hideAllColumns = () => {
    setChoices(Object.fromEntries([...visibleColumns].map(c => [c, false])));
  };

  /** Forgets the stored choices and goes back to the defaults */
  const resetColumns = () => setChoices({});

  return {
    visibleColumns,
    toggleColumn,
    isColumnVisible,
    showAllColumns,
    hideAllColumns,
    resetColumns,
  };
}
