import type { Config } from "@models/Config";
import type { Size } from "@models/Size";
import { Frames } from "@data/Frames";
import { slices } from "@data/slices";
import { toNumber } from "@domain/catalog";

/**
 * Sizes used before they were stored in Firestore: the three fixed frames, with
 * packaging prices from the legacy config fields. Ids match the values stored in
 * `cake.frame`, so existing cakes keep working.
 */
export function legacySizes(config: Config): Size[] {
  return [
    { id: Frames.frame15, name: "Aro 15", slices: slices.frame15, packagingPrice: config.frame15PackagingPrice ?? 0 },
    { id: Frames.frame25, name: "Aro 25", slices: slices.frame25, packagingPrice: config.frame25PackagingPrice ?? 0 },
    { id: Frames.frame35, name: "Aro 35", slices: slices.frame35, packagingPrice: config.frame35PackagingPrice ?? 0 },
  ];
}

export function normalizeSize(raw: Size): Size {
  return {
    id: raw.id,
    name: typeof raw.name === "string" ? raw.name.trim() : "",
    slices: Math.round(toNumber(raw.slices)),
    packagingPrice: toNumber(raw.packagingPrice),
  };
}

export function serializeSize(size: Size) {
  return { name: size.name, slices: size.slices, packagingPrice: size.packagingPrice };
}

export function isSizeUsedInCakes(sizeId: string, cakes: Array<{ frame: string }>): boolean {
  return cakes.some(cake => cake.frame === sizeId);
}

/** Display name of a cake's size. */
export function sizeName(sizeId: string, sizesById: Map<string, Size>): string {
  return sizesById.get(sizeId)?.name ?? "Tamanho removido";
}
