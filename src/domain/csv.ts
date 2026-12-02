/**
 * CSV for Brazilian spreadsheets: ";" separator (comma is the decimal separator),
 * quoted fields when needed and a BOM so Excel detects UTF-8 accents.
 */
export function toCsv(headers: string[], rows: Array<Array<string | number>>): string {
  const escape = (value: string | number) => {
    if (typeof value === "number") return String(value).replace(".", ",");
    // Spreadsheets run text starting with = + - @ (or tab/CR) as a formula ("+55 11..." breaks,
    // a customer note could inject one). A leading apostrophe keeps it as plain text; phones are
    // exported formatted ("(11) 98765-4321") so they don't need it.
    const text = /^[=+\-@\t\r]/.test(value) ? `'${value}` : value;
    return /[";\n\r]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
  };
  return "﻿" + [headers, ...rows].map(row => row.map(escape).join(";")).join("\r\n");
}
