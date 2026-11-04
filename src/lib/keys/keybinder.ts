import { type Colorreducer } from '𝕮⁂𝕮/colormarks/colormarks.model';
import { haversize, sack, type Haversack } from '𝕮⁂𝕮/haversack';
import { NULL_ACTION_CODE, type KeyActionCode } from '𝕮⁂𝕮/keys/key-actions';
import { type Chord } from '𝕮⁂𝕮/keys/keymap';
import { type Key } from '𝕮⁂𝕮/keys/keys';
import { type Glyphs, type 𝓜 } from '𝕮⁂𝕮/keys/mods';

export type Keybinder = {
  map: { [C in Chord]?: KeyActionCode };
  keys: Haversack<Key>;
  mods: Haversack<𝓜>;
  actions: Haversack<KeyActionCode>;
};

export const createBottomKeybinder = (): Keybinder => ({
  map: {},
  keys: {},
  mods: {},
  actions: {},
});

export const isBottomKeybinder = ({ keys }: Keybinder) => haversize(keys) === 0;

export const reduceKeybinder: Colorreducer<'keybinder'> = (prev, next) => {
  const current = prev ?? createBottomKeybinder();
  return {
    map: { ...current.map, ...next.map },
    keys: { ...current.keys, ...next.keys },
    mods: { ...current.mods, ...next.mods },
    actions: { ...current.actions, ...next.actions },
  };
};

export const patchKeybinder = (
  key: Key,
  glyphs: Glyphs,
  actionCode: KeyActionCode | null,
): Keybinder => ({
  map: { [`${glyphs}${key}` as Chord]: actionCode ?? NULL_ACTION_CODE },
  keys: sack(key),
  mods: sack(...(glyphs.split('') as 𝓜[])),
  actions: sack(actionCode ?? NULL_ACTION_CODE),
});
