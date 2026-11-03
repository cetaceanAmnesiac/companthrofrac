export type 𝓜 = (typeof 𝓜s)[number];
export const 𝓜s = ['^', '~', '$', '@'] as const;

export type ʼ<T extends 𝓜> = '' | T;
export type Glyphs = `${ʼ<'^'>}${ʼ<'~'>}${ʼ<'$'>}${ʼ<'@'>}`;

export type Modifier = (typeof MODIFIERS)[number];
export const MODIFIERS = ['Control', 'Alt', 'Shift', 'Meta'] as const;

export const getModifierSet = (e: KeyboardEvent) =>
  MODIFIERS.reduce<Set<Modifier>>(
    (acc, mod) => (e.getModifierState(mod) && acc.add(mod), acc),
    new Set(),
  );

export const getGlyphs = (mods: Set<Modifier>): Glyphs => {
  const m = <M extends 𝓜>(name: Modifier, symbol: M): ʼ<M> =>
    mods.has(name) ? symbol : '';
  return `${m('Control', '^')}${m('Alt', '~')}${m('Shift', '$')}${m('Meta', '@')}`;
};
