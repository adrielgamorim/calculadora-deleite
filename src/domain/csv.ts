/**
 * CSV for Brazilian spreadsheets: ";" separator (comma is the decimal separator),
 * quoted fields when needed and a BOM so Excel detects UTF-8 accents.
 */
export function toCsv(headers: string[], rows: Array<Array<string | number>>): string {
  const escape = (value: string | number) => {
    const text = typeof value === "number" ? String(value).replace(".", ",") : value;
    return /[";\n\r]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
  };
  return "﻿" + [headers, ...rows].map(row => row.map(escape).join(";")).join("\r\n");
}
