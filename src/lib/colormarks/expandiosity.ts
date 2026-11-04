import {
  type Colorreducer,
  type Colorword,
  type SparseColormap,
} from '𝕮⁂𝕮/colormarks/colormarks.model';

export type Expandiosity = SparseColormap<boolean>;

export const createBottomExpandiosity = (): Expandiosity => ({});

export const isBottomExpandiosity = (value: Expandiosity) =>
  !Object.values(value).some(Boolean);

export const createDefaultExpandiosity = (): Expandiosity => ({
  anthrofolia: true,
});

export const isApparentExpandiosity = (value: Expandiosity) =>
  Object.keys(value).length >= 5;

export const reduceExpandiosity: Colorreducer<'expandiosity'> = (
  current,
  incoming,
) =>
  (Object.entries(incoming) as [Colorword, boolean][]).reduce<Expandiosity>(
    (acc, [w, e]) => (e ? (acc[w] = true) : delete acc[w], acc),
    { ...(current ?? {}) },
  );

export const glossExpandiosity = (value: Expandiosity) => {
  const c = Object.keys(value).length;
  return c === 0 ? '∅' : `+${c}`;
};
