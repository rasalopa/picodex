/**
 * Reader/writer for the Pico Enhanced launcher's `/_pico/gamedata.json`.
 *
 * Authoritative writer: `JsonGameDataService.thumb.cpp` (ArduinoJson,
 * pretty-printed with 2-space indent and CRLF line endings). File shape:
 *
 * ```json
 * {
 *   "games": {
 *     "<fileName>": {
 *       "gameCode": "AMCE",
 *       "favorite": true,
 *       "completed": true,
 *       "countStats": false,
 *       "launchCount": 3,
 *       "playMinutes": 125,
 *       "playSeconds": 4830,
 *       "lastPlayed": "2026-07-16 21:30",
 *       "path": "/roms/nds/Mario Kart DS.nds",
 *       "saveSlot": 2,
 *       "gameLanguage": 1,
 *       "saves": {
 *         "0": { "name": "Nuzlocke", "lastPlayed": "2026-07-16 21:30" },
 *         "2": { "name": "100%" }
 *       }
 *     }
 *   },
 *   "sessionGame": "<fileName>",
 *   "sessionGameCode": "AMCE",
 *   "sessionStart": "2026-07-16 21:30"
 * }
 * ```
 *
 * All per-game keys are optional and omitted when falsy/empty, except that a
 * `gameLanguage` of 0 (Japanese) and a `countStats` of false are written; the session keys exist at the top
 * level only while a play session is open (it opens on launch and closes at
 * the next launcher boot). Only the known keys above are modeled: unknown keys
 * are dropped on a parse/serialize round trip, exactly like the launcher
 * itself does.
 */

import { checkSaveName, tidySaveName } from './saveNames.ts';

/** Per-game persisted data, keyed by ROM file name. */
export interface GameDataEntry {
  /**
   * ROM file name (JSON object key), the entry's identity. Matched ignoring
   * the case of A-Z only, see {@link sameFileName}.
   */
  fileName: string;
  /**
   * Internal game code from the NDS/GBA header, undefined when unknown.
   * Kept as information only: no lookup goes by it, see {@link findEntry}.
   */
  gameCode?: string;
  /** Marked as favorite (X button in the launcher). */
  favorite: boolean;
  /**
   * Marked as completed (long-press X in the launcher). Requires Pico
   * Launcher Enhanced v1.1.0+ — older launchers drop the key on save.
   */
  completed: boolean;
  /**
   * False leaves the game out of the play statistics, as the launcher does;
   * undefined counts it. Launchers before it drop the key on save.
   */
  countStats?: false;
  /** Number of times the game was launched. */
  launchCount: number;
  /**
   * Play time in minutes from launchers before the measured play time, which
   * timed a session until the next launcher boot. The launcher keeps it in the
   * file but no longer adds to it or shows it, and neither does PicoDex.
   */
  playMinutes: number;
  /**
   * Play time in seconds, from the frames the game counted, as Pico Loader
   * Enhanced reports them after an in-game exit. Undefined when nothing was
   * measured. The play time PicoDex shows and edits. Launchers before it drop
   * the key on save.
   */
  playSeconds?: number;
  /**
   * "YYYY-MM-DD HH:MM" of the last launch, undefined when never launched.
   * Lexicographic order equals chronological order.
   */
  lastPlayed?: string;
  /**
   * Full path of the file at its last launch, undefined when never launched.
   * Used by the recents list to navigate back to the game.
   */
  path?: string;
  /**
   * The save the game was started on last time, 1 to 9 for
   * `<game name>.sav1` to `.sav9`; undefined means the main save,
   * `<game name>.sav`. The launcher's save picker opens on it; the loader gets
   * the save each launch starts on, not this field. Not editable here, but
   * carried through every write, or the picker would open on the main save.
   */
  saveSlot?: number;
  /**
   * The language Pico Loader starts the game in, by the DS firmware's numbers:
   * 0 Japanese, 1 English, 2 French, 3 German, 4 Italian, 5 Spanish, 6 Chinese,
   * 7 Korean. Undefined leaves it to the loader, which in DS mode keeps the
   * console's. Picked in the launcher's menu; not editable here, but carried
   * through every write. Launchers before it drop the key on save.
   */
  gameLanguage?: number;
  /**
   * The name and last start of the game's saves, by slot (0 for the main save,
   * see {@link GameDataEntry.saveSlot}); only the saves that have either.
   * Undefined when none does. Launchers before it drop the key on save.
   */
  saves?: Partial<Record<number, GameSaveInfo>>;
}

/** What the launcher's save picker shows for one of a game's saves. */
export interface GameSaveInfo {
  /** The name given to the save, undefined for none. */
  name?: string;
  /**
   * "YYYY-MM-DD HH:MM" the game was last started on the save, written by the
   * launcher; undefined when it was not started since the launcher began
   * keeping a date for each save.
   */
  lastPlayed?: string;
}

/** Highest save slot the launcher names a save for (`.sav1` to `.sav9`). */
const MAX_SAVE_SLOT = 9;

/** Longest save name the launcher reads, in UTF-8 bytes: 20 kana. */
const MAX_SAVE_NAME_BYTES = 60;

/** Longest save date the launcher reads, "YYYY-MM-DD HH:MM". */
const MAX_SAVE_DATE_BYTES = 16;

/** Highest language number Pico Loader takes (7, Korean). */
const MAX_GAME_LANGUAGE = 7;

/** Open play session, persisted at the top level of gamedata.json. */
export interface GameDataSession {
  /** File name of the launched game (`sessionGame`). */
  game: string;
  /** Game code of the launched game (`sessionGameCode`), when usable. */
  gameCode?: string;
  /** "YYYY-MM-DD HH:MM" launch timestamp (`sessionStart`). */
  start: string;
}

/** Parsed contents of `/_pico/gamedata.json`. */
export interface GameData {
  /** Per-game entries, in file order. */
  entries: GameDataEntry[];
  /** Open play session, undefined when none is open. */
  session?: GameDataSession;
}

/** Aggregate statistics, mirroring the launcher's statistics sheet. */
export interface GameDataTotals {
  /** Entries launched at least once. */
  playedCount: number;
  /** Entries marked as favorite (played or not). */
  favoriteCount: number;
  /** Entries marked as completed (played or not). */
  completedCount: number;
  /** Sum of launchCount over played entries. */
  totalLaunches: number;
  /** Measured play time over played entries, summed in seconds, then whole minutes. */
  totalPlayMinutes: number;
}

/**
 * Whether a game code is worth storing on an entry (and is safe inside the
 * JSON file). Homebrew headers can hold garbage where retail games keep their
 * code, so only non-empty printable-ASCII codes are usable, and `####`, the
 * toolchain placeholder every homebrew without its own code carries, says
 * nothing about the game either.
 * Mirrors the launcher's `JsonGameDataService::isUsableGameCode`. NOTE: this
 * is a different rule from {@link import('./rom').isUsableGameCode}, which
 * governs ROM-header extraction and deliberately keeps `####` — do not
 * unify them.
 */
export function isUsableGameCode(gameCode: string | undefined): gameCode is string {
  if (gameCode === undefined || gameCode.length === 0) return false;
  let allPlaceholder = true;
  for (let i = 0; i < gameCode.length; i++) {
    const c = gameCode.charCodeAt(i);
    if (c < 0x20 || c >= 0x7f) return false;
    if (gameCode[i] !== '#') allPlaceholder = false;
  }
  return !allPlaceholder;
}

function readString(value: unknown): string {
  return typeof value === 'string' ? value : '';
}

/** Largest count the launcher reads: it stores counts as u32 and reads anything above as 0. */
const MAX_COUNT = 0xffffffff;

/** Non-negative integer up to {@link MAX_COUNT}, or 0, mirroring ArduinoJson's `| 0u` u32 default. */
function readCount(value: unknown): number {
  return typeof value === 'number' && Number.isInteger(value) && value >= 0 && value <= MAX_COUNT
    ? value
    : 0;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function utf8Length(text: string): number {
  return new TextEncoder().encode(text).length;
}

/**
 * Reads a game's `saves` like the launcher: keys "0" to "9" only, and a name
 * or date longer than the launcher keeps is dropped, not cut.
 */
function readSaves(value: unknown): GameDataEntry['saves'] {
  if (!isRecord(value)) return undefined;
  const saves: Partial<Record<number, GameSaveInfo>> = {};
  let found = false;
  for (const [key, saveValue] of Object.entries(value)) {
    if (!/^\d$/.test(key) || Number(key) > MAX_SAVE_SLOT) continue;
    const save = isRecord(saveValue) ? saveValue : {};
    const info: GameSaveInfo = {};
    const name = readString(save['name']);
    if (name.length > 0 && utf8Length(name) <= MAX_SAVE_NAME_BYTES) info.name = name;
    const lastPlayed = readString(save['lastPlayed']);
    if (lastPlayed.length > 0 && utf8Length(lastPlayed) <= MAX_SAVE_DATE_BYTES)
      info.lastPlayed = lastPlayed;
    if (info.name === undefined && info.lastPlayed === undefined) continue;
    saves[Number(key)] = info;
    found = true;
  }
  return found ? saves : undefined;
}

/**
 * A game's `saves` as the launcher writes them: in slot order, only the saves
 * with a name or a date; undefined when none has either.
 */
function writeSaves(
  saves: GameDataEntry['saves'],
): Record<string, Record<string, string>> | undefined {
  if (saves === undefined) return undefined;
  const json: Record<string, Record<string, string>> = {};
  let found = false;
  for (let slot = 0; slot <= MAX_SAVE_SLOT; slot++) {
    const save = saves[slot];
    const saveJson: Record<string, string> = {};
    if (save?.name !== undefined && save.name.length > 0) saveJson['name'] = save.name;
    if (save?.lastPlayed !== undefined && save.lastPlayed.length > 0)
      saveJson['lastPlayed'] = save.lastPlayed;
    if (Object.keys(saveJson).length === 0) continue;
    json[slot] = saveJson;
    found = true;
  }
  return found ? json : undefined;
}

/**
 * Parses the text of `/_pico/gamedata.json` into a {@link GameData}.
 *
 * Tolerant of missing keys at every level: `"{}"` yields an empty result
 * (stock SD cards don't have the file at all — the caller handles that case
 * and can treat it as `"{}"`), per-game values of the wrong type fall back to
 * their defaults, and a session is only reported when `sessionStart` is a
 * non-empty string (the same gate the launcher uses). Malformed JSON throws
 * a `SyntaxError` (from `JSON.parse`) so callers never silently overwrite a
 * corrupt file with empty data.
 */
export function parseGameData(text: string): GameData {
  const root: unknown = JSON.parse(text);
  const data: GameData = { entries: [] };
  if (!isRecord(root)) return data;

  const games = root['games'];
  if (isRecord(games)) {
    for (const [fileName, value] of Object.entries(games)) {
      const game = isRecord(value) ? value : {};
      const entry: GameDataEntry = {
        fileName,
        favorite: game['favorite'] === true,
        completed: game['completed'] === true,
        launchCount: readCount(game['launchCount']),
        playMinutes: readCount(game['playMinutes']),
      };
      // the launcher reads anything but false as counted
      if (game['countStats'] === false) entry.countStats = false;
      const playSeconds = readCount(game['playSeconds']);
      if (playSeconds > 0) entry.playSeconds = playSeconds;
      const gameCode = readString(game['gameCode']);
      if (gameCode.length > 0) entry.gameCode = gameCode;
      const lastPlayed = readString(game['lastPlayed']);
      if (lastPlayed.length > 0) entry.lastPlayed = lastPlayed;
      const path = readString(game['path']);
      if (path.length > 0) entry.path = path;
      // the launcher reads a slot it can't name a save for as slot 0
      const saveSlot = readCount(game['saveSlot']);
      if (saveSlot > 0 && saveSlot <= MAX_SAVE_SLOT) entry.saveSlot = saveSlot;
      // the launcher reads anything but 0 to 7 as no language
      const gameLanguage = game['gameLanguage'];
      if (
        typeof gameLanguage === 'number' &&
        Number.isInteger(gameLanguage) &&
        gameLanguage >= 0 &&
        gameLanguage <= MAX_GAME_LANGUAGE
      )
        entry.gameLanguage = gameLanguage;
      const saves = readSaves(game['saves']);
      if (saves !== undefined) entry.saves = saves;
      data.entries.push(entry);
    }
  }

  const start = readString(root['sessionStart']);
  if (start.length > 0) {
    const session: GameDataSession = { game: readString(root['sessionGame']), start };
    const sessionGameCode = readString(root['sessionGameCode']);
    if (sessionGameCode.length > 0) session.gameCode = sessionGameCode;
    data.session = session;
  }
  return data;
}

/**
 * Serializes a {@link GameData} to the exact byte format the launcher writes:
 * pretty JSON with 2-space indent, `": "` separators and CRLF line endings
 * (ArduinoJson's `serializeJsonPretty`), no trailing newline.
 *
 * Field omission matches the launcher's `SaveAsync`: `favorite` only when
 * true, `countStats` only when false, counts and `saveSlot` only when > 0, `gameLanguage` whenever set,
 * strings only when non-empty, `saves` only for the saves with a name or a
 * date, and the session keys at the top level only while a session is open
 * (non-empty `start`). Entries reset back to all-default state (not favorite,
 * never launched, no play time, slot 0, no language, no save names or dates)
 * are pruned. Only known keys are written.
 */
export function serializeGameData(data: GameData): string {
  const games: Record<string, unknown> = {};
  for (const entry of data.entries) {
    const saves = writeSaves(entry.saves);
    // entries reset back to all-default state are pruned on write
    if (
      !entry.favorite &&
      !entry.completed &&
      entry.countStats !== false &&
      entry.launchCount <= 0 &&
      entry.playMinutes <= 0 &&
      !(entry.playSeconds !== undefined && entry.playSeconds > 0) &&
      !(entry.saveSlot !== undefined && entry.saveSlot > 0) &&
      entry.gameLanguage === undefined &&
      saves === undefined
    )
      continue;
    const game: Record<string, unknown> = {};
    if (entry.gameCode !== undefined && entry.gameCode.length > 0)
      game['gameCode'] = entry.gameCode;
    if (entry.favorite) game['favorite'] = true;
    if (entry.completed) game['completed'] = true;
    if (entry.countStats === false) game['countStats'] = false;
    if (entry.launchCount > 0) game['launchCount'] = entry.launchCount;
    if (entry.playMinutes > 0) game['playMinutes'] = entry.playMinutes;
    if (entry.playSeconds !== undefined && entry.playSeconds > 0)
      game['playSeconds'] = entry.playSeconds;
    if (entry.lastPlayed !== undefined && entry.lastPlayed.length > 0)
      game['lastPlayed'] = entry.lastPlayed;
    if (entry.path !== undefined && entry.path.length > 0) game['path'] = entry.path;
    if (entry.saveSlot !== undefined && entry.saveSlot > 0) game['saveSlot'] = entry.saveSlot;
    if (entry.gameLanguage !== undefined) game['gameLanguage'] = entry.gameLanguage;
    if (saves !== undefined) game['saves'] = saves;
    games[entry.fileName] = game;
  }

  const root: Record<string, unknown> = { games };
  if (data.session !== undefined && data.session.start.length > 0) {
    root['sessionGame'] = data.session.game;
    if (data.session.gameCode !== undefined && data.session.gameCode.length > 0) {
      root['sessionGameCode'] = data.session.gameCode;
    }
    root['sessionStart'] = data.session.start;
  }
  return JSON.stringify(root, null, 2).replace(/\n/g, '\r\n');
}

/**
 * Orders two file names the way the launcher's `strcasecmp` does: A-Z count as
 * their lowercase letters and every other character as itself, so
 * "Pokémon.nds" and "POKéMON.NDS" are the same file but "POKÉMON.NDS" is not.
 */
export function compareFileNames(a: string, b: string): number {
  const length = Math.min(a.length, b.length);
  for (let i = 0; i < length; i++) {
    let x = a.charCodeAt(i);
    let y = b.charCodeAt(i);
    if (x >= 0x41 && x <= 0x5a) x += 0x20;
    if (y >= 0x41 && y <= 0x5a) y += 0x20;
    if (x !== y) return x - y;
  }
  return a.length - b.length;
}

export function sameFileName(a: string, b: string): boolean {
  return compareFileNames(a, b) === 0;
}

/**
 * Finds the entry for a game by file name only, mirroring the launcher's
 * `GetEntry`. The game code plays no part: a game and its hack share one, and
 * the launcher (since v1.5.0) keeps their marks and play time apart by name.
 * A rom renamed on the PC finds nothing here, the same as on the console.
 */
export function findEntry(data: GameData, fileName: string): GameDataEntry | undefined {
  return data.entries.find((entry) => sameFileName(entry.fileName, fileName));
}

/** User-editable boolean marks on a game entry. */
export type GameFlag = 'favorite' | 'completed';

/**
 * Resolves the entry a change goes to, mirroring the launcher's
 * `GetOrCreateEntry`: the one with that file name ({@link findEntry}), or a
 * fresh all-default entry appended for it. A usable code
 * ({@link isUsableGameCode}) is written onto the entry in both cases, as the
 * latest reading of the file's header; it never picks the entry. Works on a
 * copy of the entries and returns it with the index of the entry to change.
 */
function getOrCreateEntry(
  data: GameData,
  fileName: string,
  gameCode: string | null | undefined,
): { entries: GameDataEntry[]; index: number } {
  const entries = [...data.entries];
  let index = entries.findIndex((entry) => sameFileName(entry.fileName, fileName));
  if (index < 0) {
    entries.push({ fileName, favorite: false, completed: false, launchCount: 0, playMinutes: 0 });
    index = entries.length - 1;
  }
  const code = gameCode ?? undefined;
  if (isUsableGameCode(code)) entries[index] = { ...entries[index], gameCode: code };
  return { entries, index };
}

/**
 * Toggles one of a game's boolean flags, mirroring the launcher's
 * `ToggleFavorite`/`ToggleCompleted` (X press / X long-press) on the entry
 * {@link getOrCreateEntry} resolves by file name.
 *
 * Returns a new {@link GameData} — the input is never mutated; the session
 * and all unaffected entries are carried over untouched. An entry toggled
 * back to all-default state (no flags, never launched, no play time, main save,
 * no language, no save names or dates) is kept in `entries`:
 * {@link serializeGameData} prunes it on write, exactly like the launcher does.
 */
export function toggleFlag(
  data: GameData,
  fileName: string,
  gameCode: string | null | undefined,
  flag: GameFlag,
): GameData {
  const { entries, index } = getOrCreateEntry(data, fileName, gameCode);
  const next: GameDataEntry = { ...entries[index] };
  next[flag] = !next[flag];
  entries[index] = next;
  return { ...data, entries };
}

/** Toggles a game's favorite flag — see {@link toggleFlag}. */
export function toggleFavorite(
  data: GameData,
  fileName: string,
  gameCode?: string | null,
): GameData {
  return toggleFlag(data, fileName, gameCode, 'favorite');
}

/** Toggles a game's completed flag — see {@link toggleFlag}. */
export function toggleCompleted(
  data: GameData,
  fileName: string,
  gameCode?: string | null,
): GameData {
  return toggleFlag(data, fileName, gameCode, 'completed');
}

/** Explicit play-stat values a manual edit sets (non-negative integers). */
export interface GameStats {
  launchCount: number;
  /** Measured play time in seconds, see {@link GameDataEntry.playSeconds}. */
  playSeconds: number;
}

/**
 * Overwrites a game's launch count and measured play time with explicit values,
 * for manual correction (e.g. time played on hardware before tracking existed).
 * The play minutes of older launchers are left as they are.
 * The entry is resolved like {@link toggleFlag}'s, by file name through
 * {@link getOrCreateEntry}, but the counts are SET rather than toggled, and
 * flags, lastPlayed and path are kept on the returned entry. Negative, fractional or
 * non-finite inputs are clamped to non-negative integers. Returns a new
 * {@link GameData}; the input is never mutated. Setting both counts to 0
 * makes the entry default-valued, so, unless a flag (favorite/completed), a
 * save slot, a language, save names or dates, or play minutes from an older
 * launcher keep it, {@link serializeGameData} prunes it on write, dropping its
 * lastPlayed/path too (the game leaves recents). That mirrors the launcher,
 * which prunes the same entry on its next save, so preserving those fields
 * here would only diverge from it for a single reload.
 */
export function setGameStats(
  data: GameData,
  fileName: string,
  gameCode: string | null | undefined,
  stats: GameStats,
): GameData {
  const clampCount = (n: number) =>
    Number.isFinite(n) ? Math.min(MAX_COUNT, Math.max(0, Math.trunc(n))) : 0;
  const { entries, index } = getOrCreateEntry(data, fileName, gameCode);
  const playSeconds = clampCount(stats.playSeconds);
  const edited: GameDataEntry = { ...entries[index], launchCount: clampCount(stats.launchCount) };
  if (playSeconds > 0) edited.playSeconds = playSeconds;
  else delete edited.playSeconds;
  entries[index] = edited;
  return { ...data, entries };
}

/**
 * Sets the names of a game's saves, by save slot, as typed in the save names
 * editor. Each name is tidied ({@link tidySaveName}) and an empty one clears
 * that save's name. The date the launcher keeps for each save stays; a save
 * left with neither is dropped, and so is `saves` once none is left. An
 * undefined name, one {@link checkSaveName} refuses, or a slot outside 0 to 9
 * leaves that save as it was. The entry is resolved like
 * {@link toggleFlag}'s. Returns a new {@link GameData}; the input is never
 * mutated.
 */
export function setGameSaveNames(
  data: GameData,
  fileName: string,
  gameCode: string | null | undefined,
  names: Partial<Record<number, string>>,
): GameData {
  const { entries, index } = getOrCreateEntry(data, fileName, gameCode);
  const saves: Partial<Record<number, GameSaveInfo>> = { ...entries[index].saves };
  for (const [key, typed] of Object.entries(names)) {
    if (typed === undefined || !/^\d$/.test(key) || Number(key) > MAX_SAVE_SLOT) continue;
    const slot = Number(key);
    const name = tidySaveName(typed);
    if (checkSaveName(name) !== null) continue;
    const info: GameSaveInfo = { ...saves[slot] };
    if (name.length > 0) info.name = name;
    else delete info.name;
    if (info.name === undefined && info.lastPlayed === undefined) delete saves[slot];
    else saves[slot] = info;
  }
  const edited: GameDataEntry = { ...entries[index] };
  if (Object.keys(saves).length > 0) edited.saves = saves;
  else delete edited.saves;
  entries[index] = edited;
  return { ...data, entries };
}

/**
 * Aggregate totals: favorites and completed count over all entries, launches
 * and measured play time over entries launched at least once and not left out
 * with `countStats`, the rule the launcher's `StatisticsViewModel` uses.
 */
export function gameDataTotals(data: GameData): GameDataTotals {
  const totals: GameDataTotals = {
    playedCount: 0,
    favoriteCount: 0,
    completedCount: 0,
    totalLaunches: 0,
    totalPlayMinutes: 0,
  };
  let totalPlaySeconds = 0;
  for (const entry of data.entries) {
    if (entry.favorite) totals.favoriteCount++;
    if (entry.completed) totals.completedCount++;
    if (entry.launchCount <= 0 || entry.countStats === false) continue;
    totals.playedCount++;
    totals.totalLaunches += entry.launchCount;
    totalPlaySeconds += entry.playSeconds ?? 0;
  }
  totals.totalPlayMinutes = Math.floor(totalPlaySeconds / 60);
  return totals;
}

/**
 * Entries launched at least once, most recent first, mirroring the
 * launcher's recents list. "YYYY-MM-DD HH:MM" sorts chronologically as a
 * plain string, so no date parsing is needed. Returns a new array of the
 * original entry objects; ties keep file order (stable sort).
 */
export function sortedByLastPlayed(data: GameData): GameDataEntry[] {
  return data.entries
    .filter(
      (entry) =>
        entry.lastPlayed !== undefined && entry.lastPlayed.length > 0 && entry.countStats !== false,
    )
    .sort((a, b) => {
      const left = a.lastPlayed ?? '';
      const right = b.lastPlayed ?? '';
      return left < right ? 1 : left > right ? -1 : 0;
    });
}

/**
 * Entries launched at least once, ranked like the launcher's statistics top
 * list: by launch count, ties by file name (see {@link compareFileNames}).
 * Returns a new array of the original entry objects.
 */
export function sortedByMostPlayed(data: GameData): GameDataEntry[] {
  return data.entries
    .filter((entry) => entry.launchCount > 0 && entry.countStats !== false)
    .sort((a, b) => b.launchCount - a.launchCount || compareFileNames(a.fileName, b.fileName));
}
