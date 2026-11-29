import { describe, expect, it } from 'vitest';
import { checkSaveName, tidySaveName } from './saveNames.ts';

describe('checkSaveName', () => {
  it('takes names the console font draws', () => {
    for (const name of [
      'Nuzlocke',
      'La de mi hermano',
      'Pequeño ¿100%?',
      'ÀÑÇÜ ¡olé!',
      'テトリス ふたり',
      '★ Speedrun → any% ♪',
      'あ'.repeat(20),
      '',
    ]) {
      expect(checkSaveName(name)).toBeNull();
    }
  });

  it('refuses a character the font lacks, before the length', () => {
    for (const char of ['♥', '漢', '«', 'ª', 'ｱ', '\u2014', '🎮', '\n', '\t', '\x7f', '\u0301']) {
      expect(checkSaveName(`a${char}`)).toEqual({ kind: 'cannotDraw', char });
    }
    expect(checkSaveName(`${'a'.repeat(30)}♥`)).toEqual({ kind: 'cannotDraw', char: '♥' });
  });

  it('counts characters, not bytes', () => {
    expect(checkSaveName('テ'.repeat(21))).toEqual({ kind: 'tooLong', length: 21 });
    expect(checkSaveName('a'.repeat(21))).toEqual({ kind: 'tooLong', length: 21 });
  });
});

describe('tidySaveName', () => {
  it('composes accents and trims the ends', () => {
    expect(tidySaveName('  Nuzlocke \u3000')).toBe('Nuzlocke');
    expect(tidySaveName('Pequen\u0303o')).toBe('Pequeño');
    expect(tidySaveName('か\u3099')).toBe('が');
    expect(checkSaveName(tidySaveName('Pequen\u0303o'))).toBeNull();
  });
});
