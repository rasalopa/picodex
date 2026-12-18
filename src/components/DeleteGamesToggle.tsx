import { useState } from 'react';
import { useSd } from '../state/SdContext';
import { useT } from '../i18n';
import { errorText } from '../i18n/errors';
import { getDeleteGames, serializeSettings, setDeleteGames } from '../lib/settings';
import { PICO_DIR, SETTINGS_FILE, getDir, writeFileText } from '../lib/sdcard';
import './DeleteGamesToggle.css';

/**
 * Turns Delete game in the launcher menu on or off, `deleteGames` in `/_pico/settings.json`.
 * Shown only with Pico Launcher Enhanced on the card, the launcher that reads it.
 */
export function DeleteGamesToggle() {
  const { root, loading, settings, cardInfo, refresh } = useSd();
  const t = useT();
  const [draft, setDraft] = useState<boolean | null>(null);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);

  if (!root || !settings || !cardInfo.isEnhancedFork) return null;

  const stored = getDeleteGames(settings);
  const on = draft ?? stored;

  const handleSave = async () => {
    // while the card is read again, settings is the file from before the last save
    if (saving || loading) return;
    setSaving(true);
    setSaveError(null);
    try {
      const next = {
        raw: structuredClone(settings.raw),
        associations: new Map(settings.associations),
      };
      setDeleteGames(next, on);
      const picoDir = await getDir(root, [PICO_DIR]);
      if (picoDir === null) {
        throw new Error(t.associations.picoMissing);
      }
      await writeFileText(picoDir, SETTINGS_FILE, serializeSettings(next));
      if (await refresh()) setDraft(null);
    } catch (e) {
      setSaveError(errorText(t, e));
    } finally {
      setSaving(false);
    }
  };

  const handleDiscard = () => {
    setDraft(null);
    setSaveError(null);
  };

  return (
    <section className="associations-view delete-games">
      <header>
        <h2>{t.deleteGames.title}</h2>
        <p className="associations-view__intro">{t.deleteGames.intro}</p>
      </header>
      <p className="associations-view__hint">{t.deleteGames.launcher}</p>
      <label className="delete-games__toggle">
        <input type="checkbox" checked={on} disabled={saving} onChange={() => setDraft(!on)} />
        {t.deleteGames.allow}
      </label>

      {on !== stored && (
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
            <button type="button" onClick={handleDiscard} disabled={saving}>
              {t.associations.discard}
            </button>
            <button
              type="button"
              className="primary"
              onClick={() => void handleSave()}
              disabled={saving || loading}
            >
              {saving ? t.associations.saving : t.associations.saveToSd}
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
