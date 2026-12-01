import type { Ingredient } from "@models/Ingredient";
import { Frames } from "@data/Frames";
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

  getFrameName(frame: Frames): string {
    switch (frame) {
      case Frames.frame15:
        return "15cm";
      case Frames.frame25:
        return "25cm";
      case Frames.frame35:
        return "35cm";
      default:
        return "Desconhecido";
    }
  },

  getIngredientOptionsForSelect(ingredients: Ingredient[]): { value: string; label: string }[] {
    return ingredients
      .map(ingredient => ({ value: ingredient.id!, label: ingredient.name }))
      .sort((a, b) => a.label.localeCompare(b.label));
  }
};
