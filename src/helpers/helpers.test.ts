import { describe, expect, it } from "vitest";
import { helpers } from "@helpers/helpers";

describe("parseDecimal", () => {
  it("reads Brazilian decimals and thousands separators", () => {
    expect(helpers.parseDecimal("10,50")).toBe(10.5);
    expect(helpers.parseDecimal("1.200,00")).toBe(1200);
    expect(helpers.parseDecimal("1.200")).toBe(1200);
    expect(helpers.parseDecimal("12.345.678,9")).toBe(12345678.9);
    expect(helpers.parseDecimal(" 35 ")).toBe(35);
  });

  it("keeps a dot used as decimal separator when it is not a thousands group", () => {
    expect(helpers.parseDecimal("2.5")).toBe(2.5);
    expect(helpers.parseDecimal("0.75")).toBe(0.75);
  });

  it("returns NaN for invalid text", () => {
    expect(helpers.parseDecimal("abc")).toBeNaN();
    expect(helpers.parseDecimal("")).toBeNaN();
  });
});
