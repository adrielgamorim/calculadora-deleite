import type { PriceBreakdown } from "@domain/pricing";

/** One calculator row: numeric values, formatted only for display/export. */
export interface PriceRow extends PriceBreakdown {
    id: string;
    name: string;
    sizeName: string;
}
