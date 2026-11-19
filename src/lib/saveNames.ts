/**
 * What a name for one of a DS game's saves can hold. The launcher keeps the
 * names in gamedata.json (`GameDataEntry.saves`) and draws them in its save
 * picker with its NotoSansJP Regular 10 font, which has no kanji.
 */

/** The most characters a save name can have: 20 kana are the launcher's 60 bytes. */
export const MAX_SAVE_NAME_CHARS = 20;

// What the launcher's font draws, as the first and last code point of each
// run, read from its NotoSansJP-Regular-10.nft2: the space and every
// character with a glyph but U+007F, whose glyph is a crossed box. Any other
// character shows as a 2 px gap on the console.
const DRAWABLE = [
  0x20, 0x7e, 0xa1, 0xa3, 0xa8, 0xa9, 0xae, 0xae, 0xb0, 0xb1, 0xb4, 0xb4, 0xb7, 0xb7, 0xbf, 0xdd,
  0xdf, 0xfd, 0x152, 0x153, 0x2c6, 0x2c6, 0x2dc, 0x2dc, 0x2010, 0x2010, 0x2015, 0x2015, 0x2018,
  0x201a, 0x201c, 0x201e, 0x2022, 0x2022, 0x2026, 0x2026, 0x2032, 0x2033, 0x203a, 0x203b, 0x20ac,
  0x20ac, 0x2122, 0x2122, 0x2190, 0x2193, 0x221e, 0x221e, 0x2234, 0x2234, 0x25a0, 0x25a1, 0x25b2,
  0x25b3, 0x25bc, 0x25bd, 0x25c6, 0x25c7, 0x25cb, 0x25cb, 0x25ce, 0x25cf, 0x2605, 0x2606, 0x266a,
  0x266a, 0x266d, 0x266d, 0x266f, 0x266f, 0x3000, 0x3002, 0x3005, 0x3005, 0x3008, 0x3009, 0x300c,
  0x300d, 0x3012, 0x3012, 0x3014, 0x3015, 0x3041, 0x3093, 0x309b, 0x309e, 0x30a1, 0x30f6, 0x30fb,
  0x30fc, 0xff01, 0xff01, 0xff06, 0xff06, 0xff08, 0xff09, 0xff0b, 0xff0f, 0xff1a, 0xff1b, 0xff1d,
  0xff1d, 0xff1f, 0xff1f, 0xff3b, 0xff40, 0xff5b, 0xff5e, 0xffe3, 0xffe3,
];

function canDraw(codePoint: number): boolean {
  for (let i = 0; i < DRAWABLE.length; i += 2) {
    if (codePoint < DRAWABLE[i]) return false;
    if (codePoint <= DRAWABLE[i + 1]) return true;
  }
  return false;
}

/**
 * Tidies a typed save name the way PicoDex stores it: composed (NFC), so an
 * accent pasted as a separate mark joins the letter the font has, and with no
 * spaces at either end.
 */
export function tidySaveName(name: string): string {
  return name.normalize('NFC').trim();
}

/** Why a save name can't be stored, see {@link checkSaveName}. */
export type SaveNameProblem =
  { kind: 'cannotDraw'; char: string } | { kind: 'tooLong'; length: number };

/**
 * Checks a save name, after {@link tidySaveName}, against what the console
 * shows: only characters its font draws, and at most
 * {@link MAX_SAVE_NAME_CHARS} of them.
 *
 * @returns The first problem, a character the font lacks before the length,
 *   or `null` when the name can be stored.
 */
export function checkSaveName(name: string): SaveNameProblem | null {
  const chars = [...name];
  const char = chars.find((c) => !canDraw(c.codePointAt(0) ?? 0));
  if (char !== undefined) {
    return { kind: 'cannotDraw', char };
  }
  return chars.length > MAX_SAVE_NAME_CHARS ? { kind: 'tooLong', length: chars.length } : null;
}
