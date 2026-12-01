export const Frames = {
    frame15: "frame15",
    frame25: "frame25",
    frame35: "frame35",
} as const;

export type Frames = typeof Frames[keyof typeof Frames];

export const FRAME_VALUES: readonly Frames[] = Object.values(Frames);

export function isFrame(value: unknown): value is Frames {
    return typeof value === "string" && (FRAME_VALUES as readonly string[]).includes(value);
}
