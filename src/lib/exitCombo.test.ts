import { describe, expect, it } from 'vitest';
import { DEFAULT_EXIT_KEYS, exitComboProblem, formatExitCombo, parseExitCombo } from './exitCombo';

describe('parseExitCombo', () => {
  it('reads names in any case and order, with spaces around them', () => {
    expect(parseExitCombo('L+R+Right+Select')).toBe(0x0314);
    expect(parseExitCombo(' select + right+r +l ')).toBe(0x0314);
    expect(parseExitCombo('L+R+Start+Down')).toBe(0x0388);
  });

  it('gives 0 for what the launcher reads as 0', () => {
    for (const text of ['', ' ', 'L+R+', '+L+R+Start', 'L+R+Strat', 'L R Start', 'L+R\t+Start']) {
      expect(parseExitCombo(text)).toBe(0);
    }
  });

  it('reads A, B, X and Y, which the loader refuses', () => {
    expect(parseExitCombo('A+B+X+Y')).toBe(0x0c03);
  });
});

describe('exitComboProblem', () => {
  it('takes the default and other valid combos', () => {
    expect(exitComboProblem(DEFAULT_EXIT_KEYS)).toBeNull();
    expect(exitComboProblem(parseExitCombo('L+R+Start+Down'))).toBeNull();
    expect(exitComboProblem(parseExitCombo('Up+Left+Select'))).toBeNull();
  });

  it('names the rule a combo breaks', () => {
    expect(exitComboProblem(parseExitCombo('L+R+Start+A'))).toBe('otherKeys');
    expect(exitComboProblem(parseExitCombo('L+Start'))).toBe('tooFew');
    expect(exitComboProblem(parseExitCombo('L+R+Up'))).toBe('noStartOrSelect');
    expect(exitComboProblem(parseExitCombo('Left+Right+Start'))).toBe('leftAndRight');
    expect(exitComboProblem(parseExitCombo('Up+Down+Select'))).toBe('upAndDown');
    expect(exitComboProblem(parseExitCombo('L+R+Start+Select+Up'))).toBe('resetKeys');
  });
});

describe('formatExitCombo', () => {
  it('writes the keys in a fixed order that reads back the same', () => {
    expect(formatExitCombo(DEFAULT_EXIT_KEYS)).toBe('L+R+Right+Select');
    const keys = parseExitCombo('start+down+r+l');
    expect(formatExitCombo(keys)).toBe('L+R+Down+Start');
    expect(parseExitCombo(formatExitCombo(keys))).toBe(keys);
  });
});
