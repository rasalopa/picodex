import { useState } from 'react';
import { useSd } from '../state/SdContext';
import { useT } from '../i18n';
import { errorText } from '../i18n/errors';
import {
  removeAssociation,
  serializeSettings,
  setAssociation,
  type ParsedSettings,
} from '../lib/settings';
import { PICO_DIR, SETTINGS_FILE, getDir, writeFileText } from '../lib/sdcard';
import './AssociationsView.css';

/**
 * Emulator paths surfaced as hints and input placeholders. The names and the
 * folder follow the community setup guide (sanrax.github.io/flashcart-guides),
 * so what a user copies from there matches what they see here. Only emulators
 * that take the ROM path from the launcher belong in this list: SNEmulDS and
 * jEnesisDS do not, so an association would launch them without a game.
 */
const EXAMPLE_PATHS = [
  '/_pico/emulators/nesDS.nds',
  '/_pico/emulators/GBARunner3.nds',
  '/_pico/emulators/gameyob.nds',
  '/_pico/emulators/PicoDriveTWL.nds',
  '/_pico/emulators/S8DS.nds',
] as const;

/** Shallow equality of two extension → appPath maps (order-insensitive). */
function associationsEqual(a: Map<string, string>, b: Map<string, string>): boolean {
  if (a.size !== b.size) return false;
  for (const [ext, appPath] of a) {
    if (b.get(ext) !== appPath) return false;
  }
  return true;
}

/**
 * Normalizes a new association through the settings lib (the single authority
 * on extension normalization) without touching real settings.
 *
 * @returns The `[normalizedExt, appPath]` pair, or `null` when the extension
 *   is invalid (empty once dots are stripped).
 */
function normalizeNewAssociation(ext: string, appPath: string): [string, string] | null {
  const probe: ParsedSettings = { raw: {}, associations: new Map() };
  try {
    setAssociation(probe, ext, appPath);
  } catch {
    return null;
  }
  const entry = probe.associations.entries().next();
  return entry.done ? null : entry.value;
}

/**
 * Editor for the launcher's file associations in `/_pico/settings.json`:
 * which application (usually an emulator) Pico Launcher boots for each
 * ROM file extension. Edits accumulate in a local draft and are written back
 * to the SD card only when the user hits “Save to SD”; every other key of the
 * settings file is preserved verbatim.
 */
export function AssociationsView() {
  const { root, loading, settings, settingsProblem, launcherFilesRead, refresh } = useSd();
  const t = useT();
  /** Local edits; `null` mirrors the settings from the SD card (pristine). */
  const [draft, setDraft] = useState<Map<string, string> | null>(null);
  const [newExt, setNewExt] = useState('');
  const [newPath, setNewPath] = useState('');
  const [addError, setAddError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);

  if (!root) {
    return (
      <section className="associations-view">
        <h2>{t.associations.title}</h2>
        <p className="associations-view__info">{t.associations.openCard}</p>
      </section>
    );
  }

  // Until the launcher files are read, a missing settings.json cannot be told
  // apart from one that was never looked at.
  if (!launcherFilesRead) {
    return (
      <section className="associations-view">
        <h2>{t.associations.title}</h2>
        {!loading && <p className="associations-view__info">{t.associations.notRead}</p>}
      </section>
    );
  }

  if (!settings && settingsProblem !== null) {
    const [before, after] =
      settingsProblem.kind === 'bom'
        ? [t.associations.settingsBom1, t.associations.settingsBom2]
        : settingsProblem.kind === 'notObject'
          ? [t.associations.settingsNotObject1, t.associations.settingsNotObject2]
          : settingsProblem.kind === 'invalid'
            ? [t.associations.settingsInvalid1, t.associations.settingsInvalid2]
            : [t.associations.settingsUnreadable1, t.associations.settingsUnreadable2];
    return (
      <section className="associations-view">
        <h2>{t.associations.title}</h2>
        <p className="associations-view__warning" role="alert">
          {before}
          <code>/_pico/settings.json</code>
          {after}
        </p>
        {(settingsProblem.kind === 'invalid' || settingsProblem.kind === 'unreadable') && (
          <p className="associations-view__hint">
            {t.associations.settingsDetail}
            <code>{settingsProblem.detail}</code>
          </p>
        )}
      </section>
    );
  }

  if (!settings) {
    return (
      <section className="associations-view">
        <h2>{t.associations.title}</h2>
        <p className="associations-view__info">
          {t.associations.noSettings1}
          <code>settings.json</code>
          {t.associations.noSettings2}
          <code>/_pico/settings.json</code>
          {t.associations.noSettings3}
        </p>
      </section>
    );
  }

  const shown = draft ?? settings.associations;
  const dirty = draft !== null && !associationsEqual(draft, settings.associations);
  const hasEmptyPath = [...shown.values()].some((appPath) => appPath.trim().length === 0);

  const mutateDraft = (mutate: (next: Map<string, string>) => void) => {
    setDraft((previous) => {
      const next = new Map(previous ?? settings.associations);
      mutate(next);
      return next;
    });
  };

  const handlePathChange = (ext: string, appPath: string) => {
    mutateDraft((next) => next.set(ext, appPath));
  };

  const handleRemove = (ext: string) => {
    mutateDraft((next) => next.delete(ext));
  };

  const handleAdd = () => {
    setAddError(null);
    const normalized = normalizeNewAssociation(newExt, newPath.trim());
    if (normalized === null) {
      setAddError(t.associations.invalidExt);
      return;
    }
    const [ext, appPath] = normalized;
    mutateDraft((next) => next.set(ext, appPath));
    setNewExt('');
    setNewPath('');
  };

  const handleDiscard = () => {
    setDraft(null);
    setSaveError(null);
  };

  const handleSave = async () => {
    if (draft === null || saving || loading) return;
    setSaving(true);
    setSaveError(null);
    try {
      const next: ParsedSettings = {
        raw: structuredClone(settings.raw),
        associations: new Map(settings.associations),
      };
      for (const ext of settings.associations.keys()) {
        if (!draft.has(ext)) removeAssociation(next, ext);
      }
      for (const [ext, appPath] of draft) {
        setAssociation(next, ext, appPath);
      }
      const text = serializeSettings(next);
      const picoDir = await getDir(root, [PICO_DIR]);
      if (picoDir === null) {
        throw new Error(t.associations.picoMissing);
      }
      await writeFileText(picoDir, SETTINGS_FILE, text);
      setDraft(null);
      await refresh();
    } catch (e) {
      setSaveError(errorText(t, e));
    } finally {
      setSaving(false);
    }
  };

  return (
    <section className="associations-view">
      <header>
        <h2>{t.associations.title}</h2>
        <p className="associations-view__intro">
          {t.associations.intro1}
          <code>/_pico/settings.json</code>
          {t.associations.intro2}
        </p>
      </header>

      {shown.size === 0 ? (
        <p className="associations-view__info">{t.associations.emptyList}</p>
      ) : (
        <div className="associations-view__table-wrap">
          <table className="associations-view__table">
            <thead>
              <tr>
                <th scope="col">{t.associations.extension}</th>
                <th scope="col">{t.associations.appPath}</th>
                <th scope="col">
                  <span className="associations-view__sr-only">{t.associations.actions}</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {[...shown.entries()].map(([ext, appPath]) => (
                <tr key={ext}>
                  <th scope="row">
                    <code>.{ext}</code>
                  </th>
                  <td>
                    <input
                      type="text"
                      className="associations-view__path-input"
                      value={appPath}
                      placeholder={EXAMPLE_PATHS[0]}
                      aria-label={t.associations.pathFor(ext)}
                      onChange={(event) => handlePathChange(ext, event.target.value)}
                    />
                  </td>
                  <td className="associations-view__row-actions">
                    <button
                      type="button"
                      onClick={() => handleRemove(ext)}
                      aria-label={t.associations.removeFor(ext)}
                    >
                      {t.associations.remove}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <form
        className="associations-view__add"
        onSubmit={(event) => {
          event.preventDefault();
          handleAdd();
        }}
      >
        <label className="associations-view__field associations-view__field--ext">
          <span>{t.associations.extension}</span>
          <input
            type="text"
            value={newExt}
            placeholder="nes"
            onChange={(event) => setNewExt(event.target.value)}
          />
        </label>
        <label className="associations-view__field associations-view__field--path">
          <span>{t.associations.appPath}</span>
          <input
            type="text"
            className="associations-view__path-input"
            value={newPath}
            placeholder={EXAMPLE_PATHS[0]}
            onChange={(event) => setNewPath(event.target.value)}
          />
        </label>
        <button type="submit" disabled={newExt.trim().length === 0 || newPath.trim().length === 0}>
          {t.associations.add}
        </button>
      </form>
      {addError !== null && (
        <p className="associations-view__error" role="alert">
          {addError}
        </p>
      )}

      <p className="associations-view__hint">
        {t.associations.hint}
        {EXAMPLE_PATHS.map((path, index) => (
          <span key={path}>
            {index > 0 && ', '}
            <code>{path}</code>
          </span>
        ))}
        .
      </p>

      {dirty && (
        <div className="associations-view__save-bar card">
          <p className="associations-view__warning" role="status">
            {t.associations.restartWarning}
          </p>
          {hasEmptyPath && (
            <p className="associations-view__error" role="alert">
              {t.associations.emptyPaths}
            </p>
          )}
          {saveError !== null && (
            <p className="associations-view__error" role="alert">
              {saveError}
            </p>
          )}
          <div className="associations-view__save-actions">
            <button type="button" onClick={handleDiscard} disabled={saving}>
              {t.associations.discard}
            </button>
            <button
              type="button"
              className="primary"
              onClick={() => void handleSave()}
              disabled={saving || loading || hasEmptyPath}
            >
              {saving ? t.associations.saving : t.associations.saveToSd}
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
