import { type KeyAction } from '𝕮⁂𝕮/keys/key-actions';
import { type Key } from '𝕮⁂𝕮/keys/keys';
import { type Glyphs } from '𝕮⁂𝕮/keys/mods';

export type Chord = `${Glyphs}${Key}`;

export type Keymap = { [K in Chord]?: KeyAction };
const DEFAULT_KEYMAP: Keymap = {
  Space: { type: 'reveal' },
  Left: { type: 'nav', step: '≺' },
  Right: { type: 'nav', step: '≻' },
  $Left: { type: 'nav', step: '≪' },
  $Right: { type: 'nav', step: '≫' },
  A: { type: 'nav', step: '≺' },
  D: { type: 'nav', step: '≻' },
  $A: { type: 'nav', step: '≪' },
  $D: { type: 'nav', step: '≫' },
  F: { type: 'extremify' },
  $F: { type: 'cycleExtreme' },
  Q: { type: 'setUiMode', mode: 'normal' },
  Z: { type: 'setUiMode', mode: 'zen' },
  J: { type: 'setUiMode', mode: 'custom' },
  '1': { type: 'restation', key: 1 },
  '2': { type: 'restation', key: 2 },
  '3': { type: 'restation', key: 3 },
  // M: { type: 'moor' },
  // $0: { type: 'panopticalize' },
};

export type Actionizer = (chord: Chord) => KeyAction | null;

export const createActionizer =
  (keymap: Keymap): Actionizer =>
  chord =>
    keymap[chord] ?? null;

export const DEFAULT_ACTIONIZER = createActionizer(DEFAULT_KEYMAP);
