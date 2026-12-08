import { desktopApps, type AppId } from "../config/desktop";
import { createInitialWindowManagerState } from "./reducer";
import type { WindowManagerState, WindowRect } from "./types";

const STORAGE_KEY = "sentinel-os.window-layout.v1";

type PersistedWindow = {
  rect: WindowRect;
  isMaximized: boolean;
};

type PersistedLayout = Partial<Record<AppId, PersistedWindow>>;

function isFiniteNumber(value: unknown): value is number {
  return typeof value === "number" && Number.isFinite(value);
}

function isRect(value: unknown): value is WindowRect {
  if (!value || typeof value !== "object") return false;
  const candidate = value as Record<string, unknown>;
  return [candidate.x, candidate.y, candidate.width, candidate.height].every(isFiniteNumber);
}

function isSafePersistedRect(value: WindowRect): boolean {
  return value.width >= 1 && value.height >= 1 && Math.abs(value.x) < 100000 && Math.abs(value.y) < 100000 && value.width < 100000 && value.height < 100000;
}

function isPersistedWindow(value: unknown): value is PersistedWindow {
  if (!value || typeof value !== "object") return false;
  const candidate = value as Record<string, unknown>;
  return isRect(candidate.rect) && typeof candidate.isMaximized === "boolean";
}

export function loadPersistedLayout(): WindowManagerState {
  const initialState = createInitialWindowManagerState();

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return initialState;

    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") return initialState;

    const stored = parsed as Record<string, unknown>;
    const windows = { ...initialState.windows };
    for (const app of desktopApps) {
      const persistedWindow = stored[app.id];
      if (isPersistedWindow(persistedWindow) && isSafePersistedRect(persistedWindow.rect)) {
        windows[app.id] = {
          ...windows[app.id],
          rect: persistedWindow.rect,
          isMaximized: persistedWindow.isMaximized,
          restoreRect: persistedWindow.isMaximized ? persistedWindow.rect : undefined,
        };
      }
    }

    return { ...initialState, windows };
  } catch {
    return initialState;
  }
}

export function savePersistedLayout(state: WindowManagerState): void {
  const layout: PersistedLayout = {};
  for (const app of desktopApps) {
    const windowState = state.windows[app.id];
    layout[app.id] = { rect: windowState.rect, isMaximized: windowState.isMaximized };
  }

  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(layout));
  } catch {
    // A blocked or unavailable storage area should not prevent the workstation from running.
  }
}

export function clearPersistedLayout(): void {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // A blocked or unavailable storage area should not prevent the workstation from running.
  }
}
