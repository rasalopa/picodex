/**
 * Detection of the Pico Loader / Pico Launcher components installed on an SD
 * card. The loader's marketing version is not embedded in its binaries, but
 * `picoLoader7.bin` starts with a stable ABI header (`pload_header7_t` in the
 * launcher source) whose `apiVersion` field is: u16 LE at offset 0x0A, after
 * `entryPoint` (u32) + `dldiDriver` (u32) + `bootDrive` (u16).
 */

import { BANNER_SIZE, parseBannerTitle } from './banner';

/** Byte offset of the u16 `apiVersion` field inside `picoLoader7.bin`. */
const LOADER_API_VERSION_OFFSET = 0x0a;

/** Highest API version PicoDex knows how to describe. */
const KNOWN_MAX_API_VERSION = 16;

/**
 * Reads the Pico Loader API version from `picoLoader7.bin` bytes.
 *
 * @returns The API version, or `null` when the file is too short or the
 *   value is implausible (0 or far beyond known versions).
 */
export function parseLoaderApiVersion(picoLoader7: Uint8Array): number | null {
  if (picoLoader7.length < LOADER_API_VERSION_OFFSET + 2) {
    return null;
  }
  const view = new DataView(picoLoader7.buffer, picoLoader7.byteOffset, picoLoader7.byteLength);
  const version = view.getUint16(LOADER_API_VERSION_OFFSET, true);
  if (version === 0 || version > KNOWN_MAX_API_VERSION) {
    return null;
  }
  return version;
}

/** The Pico Loader Enhanced part of the header starts at 0x480 with the magic 'PLE1'. */
const ENHANCED_OFFSET = 0x480;
const ENHANCED_MAGIC = 0x31454c50;

/** Where the header ends once it has the `exitComboKeys` word at 0x488. */
const EXIT_KEYS_HEADER_END = 0x48c;

/**
 * Whether `picoLoader7.bin` takes the exit keys the launcher passes it: a Pico Loader
 * Enhanced header whose entry point, right after the header, is past the `exitComboKeys`
 * word. Builds from before that word have code there.
 */
export function loaderTakesExitKeys(picoLoader7: Uint8Array): boolean {
  if (picoLoader7.length < EXIT_KEYS_HEADER_END) {
    return false;
  }
  const view = new DataView(picoLoader7.buffer, picoLoader7.byteOffset, picoLoader7.byteLength);
  return (
    view.getUint32(ENHANCED_OFFSET, true) === ENHANCED_MAGIC &&
    view.getUint32(0, true) >= 0x06000000 + EXIT_KEYS_HEADER_END
  );
}

/** Capability of a Pico Loader API version; labels live in i18n `library.capabilities`. */
export type LoaderCapability = 'gameLoading' | 'returnToLauncher' | 'cheats';

/** Capabilities of a Pico Loader API version, in order, as i18n keys. */
export function loaderApiCapabilities(apiVersion: number): LoaderCapability[] {
  const capabilities: LoaderCapability[] = ['gameLoading'];
  if (apiVersion >= 2) capabilities.push('returnToLauncher');
  if (apiVersion >= 3) capabilities.push('cheats');
  return capabilities;
}

/**
 * Extracts the banner title of an NDS ROM (e.g. `_picoboot.nds`), first line
 * only.
 *
 * @param rom Complete ROM bytes.
 * @param lang Title language slot (0..5), defaults to English.
 * @returns The first title line, or `null` when the ROM has no valid banner.
 */
export function parseNdsRomTitle(rom: Uint8Array, lang = 1): string | null {
  if (rom.length < 0x6c) {
    return null;
  }
  const view = new DataView(rom.buffer, rom.byteOffset, rom.byteLength);
  const bannerOffset = view.getUint32(0x68, true);
  if (bannerOffset === 0 || bannerOffset + BANNER_SIZE > rom.length) {
    return null;
  }
  const title = parseBannerTitle(rom.subarray(bannerOffset, bannerOffset + BANNER_SIZE), lang);
  const firstLine = title.split('\n')[0].trim();
  return firstLine.length > 0 ? firstLine : null;
}

/**
 * The second banner line the Enhanced fork's build stamps into `_picoboot.nds`
 * (its Makefile `GAME_SUBTITLE`). Stock Pico Launcher leaves it out.
 */
const ENHANCED_LAUNCHER_MARKER = 'Enhanced';

/**
 * Whether a launcher ROM is the Pico Launcher Enhanced fork, told from its
 * banner rather than from any file it writes: the fork stamps a second title
 * line "Enhanced" that stock Pico Launcher does not. Read straight from
 * `_picoboot.nds`, so it holds whether or not the launcher has ever run, and
 * on any flashcart. Companion features (favorites, play stats) are shown only
 * when this is true.
 *
 * @param rom Complete `_picoboot.nds` bytes.
 */
export function isEnhancedLauncher(rom: Uint8Array, lang = 1): boolean {
  if (rom.length < 0x6c) {
    return false;
  }
  const view = new DataView(rom.buffer, rom.byteOffset, rom.byteLength);
  const bannerOffset = view.getUint32(0x68, true);
  if (bannerOffset === 0 || bannerOffset + BANNER_SIZE > rom.length) {
    return false;
  }
  const title = parseBannerTitle(rom.subarray(bannerOffset, bannerOffset + BANNER_SIZE), lang);
  return title.split('\n').some((line) => line.trim() === ENHANCED_LAUNCHER_MARKER);
}
