import type { Base } from "@models/Base";

/** A product size (e.g. "Aro 15", "Bolo de pote"): slice count and packaging cost. */
export interface Size extends Base {
    slices: number;
    /** Packaging cost for the whole cake in this size */
    packagingPrice: number;
}
