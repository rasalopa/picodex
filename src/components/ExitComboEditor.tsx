import { useState } from 'react';
import { useSd } from '../state/SdContext';
import { useT } from '../i18n';
import { errorText } from '../i18n/errors';
import {
  DEFAULT_EXIT_KEYS,
  EXIT_KEYS,
  exitComboProblem,
  formatExitCombo,
  parseExitCombo,
} from '../lib/exitCombo';
import {
  getExitCombo,
  serializeSettings,
  setExitCombo,
  type ParsedSettings,
} from '../lib/settings';
import { PICO_DIR, SETTINGS_FILE, getDir, writeFileText } from '../lib/sdcard';
import './ExitComboEditor.css';

/**
 * Picks the keys held in a DS game to go back to the launcher, `exitCombo` in
 * `/_pico/settings.json`. Only the keys the loader takes are offered, keys that break one
 * of its rules can't be saved, and the default keys are saved as no `exitCombo` at all.
 * Shown only with Pico Launcher Enhanced on the card, the launcher that passes the keys on.
 */
export function ExitComboEditor() {
  const { root, loading, settings, cardInfo, refresh } = useSd();
  const t = useT();
  /** Keys picked here; `null` shows the keys the exit uses now. */
  const [draft, setDraft] = useState<number | null>(null);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);

  // the file associations below say why there are no settings to show
  if (!root || !settings || !cardInfo.isEnhancedFork) return null;

  const stored = getExitCombo(settings);
  const storedKeys = stored === null || stored === '' ? DEFAULT_EXIT_KEYS : parseExitCombo(stored);
  // text the launcher can't read, or keys the loader doesn't take, give the default
  const storedTaken = storedKeys !== 0 && exitComboProblem(storedKeys) === null;
  const keys = draft ?? (storedTaken ? storedKeys : DEFAULT_EXIT_KEYS);
  const problem = exitComboProblem(keys);
  const text = keys === DEFAULT_EXIT_KEYS ? null : formatExitCombo(keys);
  const dirty = draft !== null && text !== stored;

  const handleSave = async () => {
    if (saving || loading || problem !== null) return;
    setSaving(true);
    setSaveError(null);
    try {
      const next: ParsedSettings = {
        raw: structuredClone(settings.raw),
        associations: new Map(settings.associations),
      };
      setExitCombo(next, text);
      const picoDir = await getDir(root, [PICO_DIR]);
      if (picoDir === null) {
        throw new Error(t.associations.picoMissing);
      }
      await writeFileText(picoDir, SETTINGS_FILE, serializeSettings(next));
      await refresh();
      setDraft(null);
    } catch (e) {
      setSaveError(errorText(t, e));
    } finally {
      setSaving(false);
    }
  };

  return (
    <section className="associations-view exit-combo">
      <header>
        <h2>{t.exitCombo.title}</h2>
        <p className="associations-view__intro">{t.exitCombo.intro}</p>
      </header>

      {!cardInfo.loaderTakesExitKeys && (
        <p className="associations-view__warning">{t.exitCombo.oldLoader}</p>
      )}
      <p className="associations-view__hint">{t.exitCombo.launcher}</p>
      {stored !== null && stored !== '' && !storedTaken && (
        <p className="associations-view__warning">{t.exitCombo.storedIgnored(stored)}</p>
      )}

      <div className="exit-combo__row">
        <div className="exit-combo__keys" role="group" aria-label={t.exitCombo.keys}>
          {EXIT_KEYS.map(({ name, bit }) => (
            <button
              key={name}
              type="button"
              className="exit-combo__key"
              aria-pressed={(keys & bit) !== 0}
              disabled={saving}
              onClick={() => setDraft(keys ^ bit)}
            >
              {t.exitCombo.keyNames[name]}
            </button>
          ))}
        </div>
        <button
          type="button"
          // also on for a text the exit ignores, so it can be taken out
          disabled={saving || (keys === DEFAULT_EXIT_KEYS && (draft !== null || storedTaken))}
          onClick={() => setDraft(DEFAULT_EXIT_KEYS)}
        >
          {t.exitCombo.useDefault}
        </button>
      </div>
      {problem !== null && (
        <p className="associations-view__error" role="status">
          {t.exitCombo.problems[problem]}
        </p>
      )}

      {dirty && (
        <div className="associations-view__save-bar card">
          <p className="associations-view__warning" role="status">
            {t.associations.restartWarning}
          </p>
          {saveError !== null && (
            <p className="associations-view__error" role="alert">
              {saveError}
            </p>
          )}
          <div className="associations-view__save-actions">
            <button type="button" onClick={() => setDraft(null)} disabled={saving}>
              {t.associations.discard}
            </button>
            <button
              type="button"
              className="primary"
              onClick={() => void handleSave()}
              disabled={saving || loading || problem !== null}
            >
              {saving ? t.associations.saving : t.associations.saveToSd}
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
