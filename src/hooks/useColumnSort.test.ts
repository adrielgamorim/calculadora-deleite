import { describe, expect, it } from "vitest";
import { compareValues, toSortable } from "@hooks/useColumnSort";

describe("toSortable", () => {
  it("parses Brazilian numbers, including thousands separators", () => {
    expect(toSortable("1.234,56")).toBe(1234.56);
    expect(toSortable("10,50")).toBe(10.5);
    expect(toSortable("R$ 99,90")).toBe(99.9);
    expect(toSortable("15")).toBe(15);
  });

  it("keeps text as text", () => {
    expect(toSortable("Bolo 1.5 kg")).toBe("Bolo 1.5 kg");
    expect(toSortable("frame15")).toBe("frame15");
  });
});

describe("compareValues", () => {
  it("sorts currency numerically", () => {
    const values = ["1.234,56", "99,90", "100,00"];
    expect([...values].sort(compareValues)).toEqual(["99,90", "100,00", "1.234,56"]);
  });

  it("sorts text with pt-BR rules (accents and case)", () => {
    const values = ["bolo", "Açúcar", "Abacaxi", "ovo"];
    expect([...values].sort(compareValues)).toEqual(["Abacaxi", "Açúcar", "bolo", "ovo"]);
  });
});
