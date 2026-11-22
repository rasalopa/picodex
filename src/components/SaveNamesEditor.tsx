import { useEffect, useId, useRef, useState } from 'react';
import type { GameSaveInfo } from '../lib/gamedata';
import {
  checkSaveName,
  MAX_SAVE_NAME_CHARS,
  tidySaveName,
  type SaveNameProblem,
} from '../lib/saveNames';
import type { LibraryFile } from '../lib/sdcard';
import { useSd } from '../state/SdContext';
import { useT } from '../i18n';
import type { Dict } from '../i18n/en';
import './SaveNamesEditor.css';

export interface SaveNamesEditorProps {
  game: LibraryFile;
  /** Resolved gamecode, or null; stored on the entry, which is found by file name. */
  gameCode: string | null;
  /** The slots the launcher's save picker lists: 0 first, then every save found. */
  slots: readonly number[];
  /** The entry's saves as gamedata.json holds them, undefined for none. */
  saves: Partial<Record<number, GameSaveInfo>> | undefined;
  onClose: () => void;
}

/** A character as an error shows it: quoted, or as its code point when it has no visible shape. */
function shownChar(char: string): string {
  if (!/^[\p{C}\p{M}\p{Z}]$/u.test(char)) return `"${char}"`;
  const hex = (char.codePointAt(0) ?? 0).toString(16).toUpperCase();
  return `U+${hex.padStart(4, '0')}`;
}

function problemText(t: Dict, problem: SaveNameProblem): string {
  return problem.kind === 'cannotDraw'
    ? t.saveNames.cannotDraw(shownChar(problem.char))
    : t.saveNames.tooLong(MAX_SAVE_NAME_CHARS);
}

/**
 * Modal to name a DS game's saves, the names the launcher's save picker shows
 * in place of "Main save" and "Save N". Each row checks its name as it is
 * typed (see checkSaveName) and Save stays off while an edited row has a problem.
 * The last played date is the launcher's and only shown. Writes through the SD
 * context's queued gamedata writer, and only when a name changed.
 */
export function SaveNamesEditor({ game, gameCode, slots, saves, onClose }: SaveNamesEditorProps) {
  const { setSaveNames } = useSd();
  const t = useT();
  const idPrefix = useId();
  const [names, setNames] = useState<Partial<Record<number, string>>>(() =>
    Object.fromEntries(slots.map((slot) => [slot, saves?.[slot]?.name ?? ''])),
  );
  const [saving, setSaving] = useState(false);
  const savingRef = useRef(false);
  const dialogRef = useRef<HTMLDivElement>(null);
  const title = game.fileName.replace(/\.[^.]+$/, '');

  // move focus into the dialog on open, and restore it to the trigger on close
  // (the app's modal convention, as in CompatSheet)
  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    dialogRef.current?.focus();
    return () => {
      previouslyFocused?.focus?.();
    };
  }, []);

  // Escape closes (unless a write is in flight).
  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape' && !savingRef.current) onClose();
    }
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [onClose]);

  const rows = slots.map((slot) => {
    const stored = saves?.[slot]?.name ?? '';
    const typed = names[slot] ?? '';
    const name = tidySaveName(typed);
    return { slot, stored, name, edited: typed !== stored, problem: checkSaveName(name) };
  });
  // a stored name with a problem, written by hand, blocks Save only once it is edited
  const blocked = rows.some((row) => row.edited && row.problem !== null);

  function save() {
    if (savingRef.current || blocked) return;
    const changed: Partial<Record<number, string>> = {};
    for (const { slot, stored, name, edited } of rows) {
      if (edited && name !== stored) changed[slot] = name;
    }
    // nothing to write: a game without an entry must not get one just for opening this
    if (Object.keys(changed).length === 0) {
      onClose();
      return;
    }
    setSaving(true);
    savingRef.current = true;
    void setSaveNames(game.fileName, gameCode, changed).finally(() => {
      onClose();
    });
  }

  return (
    <div
      className="save-names__overlay"
      onClick={(e) => {
        if (e.target === e.currentTarget && !saving) onClose();
      }}
    >
      <div
        ref={dialogRef}
        tabIndex={-1}
        className="save-names"
        role="dialog"
        aria-modal="true"
        aria-label={t.saveNames.dialogLabel(title)}
      >
        <header className="save-names__header">
          <h3 className="save-names__title" title={game.fileName}>
            {t.saveNames.title(title)}
          </h3>
          <button
            type="button"
            className="save-names__close"
            aria-label={t.saveNames.close}
            disabled={saving}
            onClick={onClose}
          >
            <span aria-hidden="true">×</span>
          </button>
        </header>

        <p className="save-names__hint">{t.saveNames.hint}</p>

        <ul className="save-names__list">
          {rows.map(({ slot, name, problem }) => {
            const id = `${idPrefix}-${slot}`;
            const label = slot === 0 ? t.saveNames.mainSave : t.saveNames.slotName(slot);
            const lastPlayed = saves?.[slot]?.lastPlayed;
            return (
              <li key={slot} className="save-names__row">
                <div className="save-names__line">
                  <label className="save-names__label" htmlFor={id}>
                    {label}
                  </label>
                  {lastPlayed !== undefined && (
                    <span className="save-names__date">{t.saveNames.lastPlayed(lastPlayed)}</span>
                  )}
                </div>
                <input
                  id={id}
                  type="text"
                  value={names[slot] ?? ''}
                  // what the launcher shows for a save without a name, in English like the launcher
                  placeholder={slot === 0 ? 'Main save' : `Save ${slot}`}
                  autoComplete="off"
                  spellCheck={false}
                  disabled={saving}
                  aria-invalid={problem !== null}
                  aria-describedby={problem === null ? undefined : `${id}-problem`}
                  onChange={(e) => {
                    const value = e.target.value;
                    setNames((prev) => ({ ...prev, [slot]: value }));
                  }}
                />
                <div className="save-names__line">
                  <span id={`${id}-problem`} className="save-names__problem">
                    {problem === null ? '' : problemText(t, problem)}
                  </span>
                  <span
                    className={
                      problem?.kind === 'tooLong'
                        ? 'save-names__count save-names__count--over'
                        : 'save-names__count'
                    }
                  >
                    {[...name].length}/{MAX_SAVE_NAME_CHARS}
                  </span>
                </div>
              </li>
            );
          })}
        </ul>

        <footer className="save-names__actions">
          <button type="button" disabled={saving} onClick={onClose}>
            {t.saveNames.cancel}
          </button>
          <button type="button" className="primary" disabled={saving || blocked} onClick={save}>
            {saving ? t.saveNames.saving : t.saveNames.save}
          </button>
        </footer>
      </div>
    </div>
  );
}
