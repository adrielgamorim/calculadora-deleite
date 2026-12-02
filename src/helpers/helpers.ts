import type { Ingredient } from "@models/Ingredient";
import { calculateIngredientCost, formatPrice, roundUpToCents } from "@domain/pricing";

export const helpers = {
  /** Parses Brazilian numbers: "10,50" → 10.5, "1.200,00" → 1200 (dots as thousands separators). */
  parseDecimal(value: string): number {
    const trimmed = value.trim();
    const normalized = /^-?\d{1,3}(\.\d{3})+(,\d*)?$/.test(trimmed) ? trimmed.replace(/\./g, "") : trimmed;
    return parseFloat(normalized.replace(',', '.'));
  },

  ceilDecimal(value: number): number {
    return roundUpToCents(value);
  },

  humanizePrice(price: number): string {
    return formatPrice(price);
  },

  convertUnitForDisplay(unit: string): string {
    // Convert kg to g and l to ml for better readability in cakes
    if (unit === 'kg') {
      return 'g';
    }
    if (unit === 'l') {
      return 'ml';
    }
    // Keep other units as-is (g, ml, un)
    return unit;
  },

  calculateIngredientCost(ingredient: { price: number; quantity: number; unit: string }, usedQuantity: number): number {
    return calculateIngredientCost(ingredient, usedQuantity);
  },

  getIngredientOptionsForSelect(ingredients: Ingredient[]): { value: string; label: string }[] {
    return ingredients
      .map(ingredient => ({ value: ingredient.id!, label: ingredient.name }))
      .sort((a, b) => a.label.localeCompare(b.label, "pt-BR"));
  },

  /** Triggers a browser download of a text file. */
  downloadTextFile(fileName: string, content: string, mimeType: string): void {
    const url = URL.createObjectURL(new Blob([content], { type: mimeType }));
    const link = document.createElement("a");
    link.href = url;
    link.download = fileName;
    link.style.display = "none";
    // Firefox needs the link in the document, and revoking the URL right after the click
    // can cancel the download (Safari/iOS): clean up a bit later
    document.body.appendChild(link);
    link.click();
    setTimeout(() => {
      link.remove();
      URL.revokeObjectURL(url);
    }, 1000);
  },
};
