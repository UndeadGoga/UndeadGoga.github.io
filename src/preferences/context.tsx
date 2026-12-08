import { createContext, useCallback, useContext, useEffect, useMemo, useState, type PropsWithChildren } from "react";
import { defaultUiPreferences, type UiPreferences } from "./types";

const STORAGE_KEY = "sentinel-os.ui-preferences.v1";

type PreferencesContextValue = {
  preferences: UiPreferences;
  updatePreference: <Key extends keyof UiPreferences>(key: Key, value: UiPreferences[Key]) => void;
  resetPreferences: () => void;
};

const PreferencesContext = createContext<PreferencesContextValue | null>(null);

function isPreferences(value: unknown): value is UiPreferences {
  if (!value || typeof value !== "object") return false;
  const candidate = value as Record<string, unknown>;
  return ["crtEffects", "reducedMotion", "wallpaperGrid", "bootSequence"].every((key) => typeof candidate[key] === "boolean");
}

function loadPreferences(): UiPreferences {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (!stored) return defaultUiPreferences;
    const parsed: unknown = JSON.parse(stored);
    return isPreferences(parsed) ? parsed : defaultUiPreferences;
  } catch {
    return defaultUiPreferences;
  }
}

export function PreferencesProvider({ children }: PropsWithChildren) {
  const [preferences, setPreferences] = useState<UiPreferences>(loadPreferences);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(preferences));
    } catch {
      // Preferences remain available for the current session when storage is unavailable.
    }
  }, [preferences]);

  const updatePreference = useCallback(<Key extends keyof UiPreferences>(key: Key, value: UiPreferences[Key]) => {
    setPreferences((current) => ({ ...current, [key]: value }));
  }, []);

  const resetPreferences = useCallback(() => setPreferences(defaultUiPreferences), []);

  const value = useMemo(() => ({ preferences, updatePreference, resetPreferences }), [preferences, updatePreference, resetPreferences]);
  return <PreferencesContext.Provider value={value}>{children}</PreferencesContext.Provider>;
}

export function usePreferences() {
  const context = useContext(PreferencesContext);
  if (!context) throw new Error("usePreferences must be used within PreferencesProvider");
  return context;
}
