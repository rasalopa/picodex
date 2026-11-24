/**
 * The keys of the in-game exit, `exitCombo` in `/_pico/settings.json`, read the way Pico
 * Launcher Enhanced reads them and checked with the rules of Pico Loader Enhanced, which
 * falls back to L+R+Right+Select for a combo it doesn't take. Keys are bits as in
 * REG_KEYINPUT, like the `exitComboKeys` word the launcher puts in the loader header.
 */

const L = 1 << 9;
const R = 1 << 8;
const UP = 1 << 6;
const DOWN = 1 << 7;
const LEFT = 1 << 5;
const RIGHT = 1 << 4;
const START = 1 << 3;
const SELECT = 1 << 2;

/** The keys the exit can use, in the order PicoDex writes them. */
export const EXIT_KEYS = [
  { name: 'L', bit: L },
  { name: 'R', bit: R },
  { name: 'Up', bit: UP },
  { name: 'Down', bit: DOWN },
  { name: 'Left', bit: LEFT },
  { name: 'Right', bit: RIGHT },
  { name: 'Start', bit: START },
  { name: 'Select', bit: SELECT },
] as const;

/** The loader's own keys, used without `exitCombo` or when it breaks a rule. */
export const DEFAULT_EXIT_KEYS = L | R | RIGHT | SELECT;

/** Every name the launcher reads, lowercase: A, B, X and Y as well, which the loader then refuses. */
const KEY_BITS = new Map<string, number>([
  ...EXIT_KEYS.map(({ name, bit }): [string, number] => [name.toLowerCase(), bit]),
  ['a', 1 << 0],
  ['b', 1 << 1],
  ['x', 1 << 10],
  ['y', 1 << 11],
]);

/**
 * Reads an `exitCombo` text like the launcher: names joined by `+`, any case, with spaces
 * around them.
 *
 * @returns The keys, or 0 for an unknown or empty name, which the launcher also reads as 0.
 */
export function parseExitCombo(text: string): number {
  let keys = 0;
  for (const part of text.split('+')) {
    const bit = KEY_BITS.get(part.replace(/^ +| +$/g, '').toLowerCase());
    if (bit === undefined) return 0;
    keys |= bit;
  }
  return keys;
}

/** The rule of the loader a combo breaks; labels live in i18n `exitCombo.problems`. */
export type ExitComboProblem =
  'otherKeys' | 'tooFew' | 'noStartOrSelect' | 'leftAndRight' | 'upAndDown' | 'resetKeys';

/**
 * The first rule of the loader the keys break, in the order of `getExitComboMask` in
 * `ExitComboArm7Patch.cpp`, or `null` when the loader takes them.
 */
export function exitComboProblem(keys: number): ExitComboProblem | null {
  const allowed = EXIT_KEYS.reduce((all, key) => all | key.bit, 0);
  let count = 0;
  for (let bits = keys; bits !== 0; bits &= bits - 1) count++;
  if ((keys & ~allowed) !== 0) return 'otherKeys';
  if (count < 3) return 'tooFew';
  if ((keys & (START | SELECT)) === 0) return 'noStartOrSelect';
  if ((keys & (LEFT | RIGHT)) === (LEFT | RIGHT)) return 'leftAndRight';
  if ((keys & (UP | DOWN)) === (UP | DOWN)) return 'upAndDown';
  // many games reset themselves on these four first
  if ((keys & (L | R | START | SELECT)) === (L | R | START | SELECT)) return 'resetKeys';
  return null;
}

/** The text PicoDex writes for the keys, like `L+R+Down+Start`. */
export function formatExitCombo(keys: number): string {
  return EXIT_KEYS.filter(({ bit }) => (keys & bit) !== 0)
    .map(({ name }) => name)
    .join('+');
}
