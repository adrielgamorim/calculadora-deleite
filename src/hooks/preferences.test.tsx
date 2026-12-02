// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { act, renderHook } from "@testing-library/react";
import { useColumnVisibility } from "@hooks/useColumnVisibility";
import { usePagination } from "@hooks/usePagination";
import { useSearch } from "@hooks/useSearch";
import { helpers } from "@helpers/helpers";

const data = Array.from({ length: 30 }, (_, i) => i);
const ALL = ["name", "base", "profit"];
const DEFAULTS = ["name", "base"];
const stored = (key: string) => JSON.parse(localStorage.getItem(`calculadora-deleite:${key}`) ?? "null") as unknown;

beforeEach(() => localStorage.clear());
afterEach(() => vi.restoreAllMocks());

describe("useColumnVisibility persistence", () => {
  it("remembers only the user's choices and restores them", () => {
    const first = renderHook(() => useColumnVisibility<string>(DEFAULTS, "calc.cols", ALL));
    act(() => first.result.current.toggleColumn("base"));
    act(() => first.result.current.toggleColumn("profit"));
    expect(stored("calc.cols")).toEqual({ base: false, profit: true });
    first.unmount();

    const second = renderHook(() => useColumnVisibility<string>(DEFAULTS, "calc.cols", ALL));
    expect([...second.result.current.visibleColumns].sort()).toEqual(["name", "profit"]);
  });

  it("shows columns added later with their default visibility", () => {
    localStorage.setItem("calculadora-deleite:calc.cols", JSON.stringify({ base: false }));
    const { result } = renderHook(() => useColumnVisibility<string>([...DEFAULTS, "margin"], "calc.cols", [...ALL, "margin"]));
    expect([...result.current.visibleColumns].sort()).toEqual(["margin", "name"]);
  });

  it("never restores an empty table, and ignores stale or invalid data", () => {
    localStorage.setItem("calculadora-deleite:calc.cols", JSON.stringify({ name: false, base: false, removed: true }));
    expect([...renderHook(() => useColumnVisibility<string>(DEFAULTS, "calc.cols", ALL)).result.current.visibleColumns]).toEqual(DEFAULTS);

    localStorage.setItem("calculadora-deleite:calc.cols", JSON.stringify(["name"])); // old array format
    expect([...renderHook(() => useColumnVisibility<string>(DEFAULTS, "calc.cols", ALL)).result.current.visibleColumns]).toEqual(DEFAULTS);
  });

  it("keeps the checkboxes working after the empty-table fallback", () => {
    const { result } = renderHook(() => useColumnVisibility<string>(DEFAULTS, "calc.cols", ALL));
    act(() => result.current.toggleColumn("name"));
    act(() => result.current.toggleColumn("base")); // nothing left → defaults shown
    expect([...result.current.visibleColumns]).toEqual(DEFAULTS);

    act(() => result.current.toggleColumn("base")); // hides "base" as the checkbox suggests
    expect([...result.current.visibleColumns]).toEqual(["name"]);
    act(() => result.current.toggleColumn("profit"));
    expect([...result.current.visibleColumns].sort()).toEqual(["name", "profit"]);
  });

  it("resets to the defaults", () => {
    const { result } = renderHook(() => useColumnVisibility<string>(DEFAULTS, "calc.cols", ALL));
    act(() => result.current.toggleColumn("profit"));
    act(() => result.current.resetColumns());
    expect([...result.current.visibleColumns]).toEqual(DEFAULTS);
    expect(stored("calc.cols")).toEqual({});
  });

  it("keeps working when storage is blocked", () => {
    vi.spyOn(Storage.prototype, "getItem").mockImplementation(() => { throw new Error("blocked"); });
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => { throw new Error("blocked"); });
    const { result } = renderHook(() => useColumnVisibility<string>(DEFAULTS, "calc.cols", ALL));
    act(() => result.current.toggleColumn("profit"));
    expect(result.current.isColumnVisible("profit")).toBe(true);
  });
});

describe("usePagination pages", () => {
  it("goes back to page 1 when the reset key changes and stays within the last page", () => {
    const { result, rerender } = renderHook(({ items, key }) => usePagination(items, { initialPageSize: 10, resetKey: key }), {
      initialProps: { items: data, key: "" },
    });
    act(() => result.current.goToPage(3));
    expect(result.current.currentPage).toBe(3);

    rerender({ items: data.slice(0, 15), key: "" }); // list shrank to 2 pages
    expect(result.current.currentPage).toBe(2);
    expect(result.current.paginatedData).toEqual(data.slice(10, 15));

    rerender({ items: data, key: "bolo" }); // new search
    expect(result.current.currentPage).toBe(1);
  });
});

describe("downloadTextFile", () => {
  it("clicks a link attached to the page and revokes the URL only later", () => {
    vi.useFakeTimers();
    URL.createObjectURL = vi.fn(() => "blob:file");
    const revoke = vi.fn();
    URL.revokeObjectURL = revoke;
    let attached = false;
    vi.spyOn(HTMLAnchorElement.prototype, "click").mockImplementation(function (this: HTMLAnchorElement) {
      attached = this.isConnected;
    });
    helpers.downloadTextFile("a.csv", "x", "text/csv");
    expect(attached).toBe(true);
    expect(revoke).not.toHaveBeenCalled();
    vi.runAllTimers();
    expect(revoke).toHaveBeenCalledWith("blob:file");
    expect(document.querySelector("a[download]")).toBeNull();
    vi.useRealTimers();
  });
});

describe("useSearch", () => {
  it("ignores case and accents", () => {
    const items = [{ name: "Açúcar" }, { name: "Farinha" }];
    const { result } = renderHook(() => useSearch(items, ["name"]));
    act(() => result.current.setSearchTerm("ACUCAR"));
    expect(result.current.filteredData).toEqual([{ name: "Açúcar" }]);
  });
});

describe("usePagination persistence", () => {
  it("remembers the page size per key", () => {
    const first = renderHook(() => usePagination(data, { initialPageSize: 10, storageKey: "cakes.pageSize" }));
    act(() => first.result.current.setPageSize(25));
    first.unmount();

    expect(renderHook(() => usePagination(data, { initialPageSize: 10, storageKey: "cakes.pageSize" })).result.current.pageSize).toBe(25);
    expect(renderHook(() => usePagination(data, { initialPageSize: 10, storageKey: "other.pageSize" })).result.current.pageSize).toBe(10);
    expect(renderHook(() => usePagination(data, { initialPageSize: 10 })).result.current.pageSize).toBe(10);
  });

  it("ignores stored sizes that are not offered by the selector", () => {
    for (const value of ["-3", "30", '"25"']) {
      localStorage.setItem("calculadora-deleite:cakes.pageSize", value);
      expect(renderHook(() => usePagination(data, { initialPageSize: 10, storageKey: "cakes.pageSize" })).result.current.pageSize).toBe(10);
    }
  });
});
