export const RUN_SECONDS = 30;

export type Mode = 'professional' | 'sprint';

/** Boards to clear in each mode. */
export const BOARD_COUNTS: Record<Mode, number> = {
  sprint: 10,
  professional: 20,
};

export const modes = Object.keys(BOARD_COUNTS) as Mode[];

/** Tiles per board, growing as the run goes on. */
export const BOARD_SIZES = [3, 6, 9, 12] as const;

export const BASE_COLOR = {
  HUE_SHIFT: { min: 55, max: 150 },
  SATURATION: { min: 52, max: 80 },
  LIGHTNESS: { min: 44, max: 60 },
} as const;

/** How far the odd tile is from the others on the first and last board. */
export const ODD_STEP = {
  hue: { first: 34, last: 12 },
  saturation: { first: 36, last: 16 },
  lightness: { first: 15, last: 5 },
} as const;

export const MAX_SATURATION = 95;
