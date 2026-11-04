import {
  COLORWORDS,
  ColormarkLedger,
  type ColormarkStack,
  type Colorshapes,
  type Colorword,
} from '𝕮⁂𝕮/colormarks/colormarks.model';
import {
  getLedger,
  resolveLedger,
  saveLedger,
  updateLedger,
  updateLedgerMaybe,
} from '𝕮⁂𝕮/colormarks/colormarks.storage';
import { type BooleanColorword } from '𝕮⁂𝕮/colormarks/colormarks.types';
import { type Automorphism } from '𝕮⁂𝕮/utils';

const save = async (ledger: ColormarkLedger) => {
  await saveLedger(ledger);
  return resolveLedger();
};

const update = async (transform: Automorphism<ColormarkLedger>) => {
  await updateLedger(transform);
  return resolveLedger();
};

export const devTools = {
  ColormarkLedger,
  words: COLORWORDS,

  get ledger() {
    return getLedger();
  },

  get stack() {
    const ledger = getLedger();
    return ledger ? structuredClone(ledger.stack) : null;
  },

  resolve: resolveLedger,
  save,
  update,
  updateMaybe: updateLedgerMaybe,

  get: async <Word extends Colorword>(word: Word) =>
    (await resolveLedger()).produce(word),

  set: <Word extends Colorword>(word: Word, value: Colorshapes[Word] | null) =>
    update(ledger => ledger.mark(word, value)),

  reduce: <Word extends Colorword>(word: Word, value: Colorshapes[Word]) =>
    update(ledger => ledger.reduce(word, value)),

  toggle: (word: BooleanColorword) => update(ledger => ledger.toggle(word)),
  hide: (word: Colorword) => update(ledger => ledger.hide(word)),
  lock: (word: Colorword) => update(ledger => ledger.lock(word)),
  reset: (stack: ColormarkStack = {}) =>
    save(new ColormarkLedger(structuredClone(stack))),
};

export type DevTools = typeof devTools;

declare global {
  var __𝕮: DevTools;
}

export const install = (): void => void (window.__𝕮 = devTools);
