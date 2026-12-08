export type UiPreferences = {
  crtEffects: boolean;
  reducedMotion: boolean;
  wallpaperGrid: boolean;
  bootSequence: boolean;
};

export const defaultUiPreferences: UiPreferences = {
  crtEffects: true,
  reducedMotion: false,
  wallpaperGrid: true,
  bootSequence: true,
};
