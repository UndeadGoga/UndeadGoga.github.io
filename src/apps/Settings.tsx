import { MonitorCog, RotateCcw, Sparkles } from "lucide-react";
import { usePreferences } from "../preferences/context";

type PreferenceToggleProps = {
  label: string;
  detail: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
};

function PreferenceToggle({ label, detail, checked, onChange }: PreferenceToggleProps) {
  return (
    <label className="preference-row">
      <span><strong>{label}</strong><small>{detail}</small></span>
      <input type="checkbox" checked={checked} onChange={(event) => onChange(event.target.checked)} />
    </label>
  );
}

export function Settings() {
  const { preferences, updatePreference, resetPreferences } = usePreferences();

  return (
    <div className="application-view settings-view">
      <header className="application-header">
        <div>
          <p className="section-label">LOCAL CLIENT / DISPLAY PREFERENCES</p>
          <h2><MonitorCog size={21} aria-hidden="true" /> SYSTEM SETTINGS</h2>
          <p className="muted-copy">Preferences are stored locally in this browser and do not affect published personal content.</p>
        </div>
      </header>
      <section className="settings-section" aria-labelledby="display-preferences-title">
        <h3 id="display-preferences-title"><Sparkles size={15} aria-hidden="true" /> Display and motion</h3>
        <PreferenceToggle label="CRT scanline effect" detail="Keeps the workstation display texture enabled." checked={preferences.crtEffects} onChange={(value) => updatePreference("crtEffects", value)} />
        <PreferenceToggle label="Wallpaper grid" detail="Shows the technical grid behind desktop windows." checked={preferences.wallpaperGrid} onChange={(value) => updatePreference("wallpaperGrid", value)} />
        <PreferenceToggle label="Reduced motion" detail="Disables boot animation and decorative transitions." checked={preferences.reducedMotion} onChange={(value) => updatePreference("reducedMotion", value)} />
        <PreferenceToggle label="Boot sequence" detail="Shows the initialization screen once per browser session." checked={preferences.bootSequence} onChange={(value) => updatePreference("bootSequence", value)} />
      </section>
      <button type="button" className="button button--secondary settings-reset" onClick={resetPreferences}><RotateCcw size={14} aria-hidden="true" /> Reset local preferences</button>
    </div>
  );
}
