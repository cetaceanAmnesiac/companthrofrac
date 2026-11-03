import { type Writable } from '𝕮⁂𝕮/utils';

export type Companthroflag = 'progress-thumb';

export type Haversack<Flag extends string = string> = {
  readonly [F in Flag]?: true;
};

export const raise = <Flag extends string = string>(
  bag: Haversack<Flag>,
  flag: Flag,
): Haversack<Flag> => ({ ...bag, [flag]: true });

export const lower = <Flag extends string = string>(
  bag: Haversack<Flag>,
  flag: Flag,
): Haversack<Flag> => {
  const { [flag]: _, ...next } = bag;
  return next as Haversack<Flag>;
};

export const has = <Flag extends string = string>(
  bag: Haversack<Flag>,
  flag: Flag,
) => !!bag[flag];

export const sack = <Flag extends string>(
  ...flags: readonly Flag[]
): Haversack<Flag> => {
  type Sack = Writable<Haversack<Flag>>;
  return flags.reduce<Sack>(
    (bag, flag) => ((bag[flag] = true), bag),
    {} as Sack,
  );
};

export const haversize = <Flag extends string>(bag: Haversack<Flag>) =>
  Object.keys(bag).length;
