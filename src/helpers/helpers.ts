import type { Ingredient } from "@models/Ingredient";
import { calculateIngredientCost, formatPrice, roundUpToCents } from "@domain/pricing";

export const helpers = {
  parseDecimal(value: string): number {
    return parseFloat(value.replace(',', '.'));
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
    link.click();
    URL.revokeObjectURL(url);
  },
};
