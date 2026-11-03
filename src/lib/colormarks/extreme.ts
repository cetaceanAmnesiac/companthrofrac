import { createCycler } from '𝕮⁂𝕮/utils';

export type Extreme = 'min' | 'max' | 'pix';
export const DEFAULT_EXTREME: Extreme = 'min';

export type ExtremeHandle = readonly [extreme: Extreme, desc: string];
export const EXTREME_HANDLES: readonly ExtremeHandle[] = [
  ['min', 'Scale to fit device (no scroll)'],
  ['max', 'Scale to fit device (1D scroll)'],
  ['pix', 'Scale to pixel-perfect size'],
];

export const { getNext: getNextExtreme, cycle: cycleExtreme } = createCycler<
  Extreme,
  ExtremeHandle
>(EXTREME_HANDLES, DEFAULT_EXTREME);
