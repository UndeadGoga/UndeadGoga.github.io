import { desktopApps, type AppId } from "../config/desktop";
import type { WindowAction, WindowManagerState, WindowState } from "./types";

const defaultRects: Record<AppId, WindowState["rect"]> = {
  personnel: { x: 88, y: 58, width: 720, height: 560 },
  recruiter: { x: 120, y: 74, width: 760, height: 580 },
  cv: { x: 150, y: 88, width: 680, height: 540 },
  "case-files": { x: 172, y: 104, width: 760, height: 560 },
  arsenal: { x: 190, y: 78, width: 760, height: 580 },
  credentials: { x: 208, y: 94, width: 720, height: 540 },
  communications: { x: 226, y: 110, width: 620, height: 460 },
  terminal: { x: 180, y: 120, width: 720, height: 500 },
  "cyber-lab": { x: 170, y: 96, width: 760, height: 560 },
  infrastructure: { x: 155, y: 82, width: 780, height: 580 },
  memes: { x: 140, y: 70, width: 820, height: 600 },
  settings: { x: 270, y: 120, width: 580, height: 520 },
};

function createDefaultWindows(): Record<AppId, WindowState> {
  return Object.fromEntries(
    desktopApps.map((app, index) => [
      app.id,
      {
        appId: app.id,
        isOpen: app.id === "personnel",
        isMinimized: false,
        isMaximized: false,
        zIndex: desktopApps.length - index,
        rect: defaultRects[app.id],
      },
    ]),
  ) as Record<AppId, WindowState>;
}

export function createInitialWindowManagerState(): WindowManagerState {
  return {
    windows: structuredClone(createDefaultWindows()),
    focusedApp: "personnel",
  };
}

export const initialWindowManagerState: WindowManagerState = createInitialWindowManagerState();

function getNextFocusedApp(state: WindowManagerState, closedAppId: AppId): AppId {
  const availableWindow = Object.values(state.windows)
    .filter((window) => window.appId !== closedAppId && window.isOpen)
    .sort((left, right) => right.zIndex - left.zIndex)[0];

  return availableWindow?.appId ?? "personnel";
}

function withFocus(state: WindowManagerState, appId: AppId): WindowManagerState {
  const nextZIndex = Math.max(...Object.values(state.windows).map((window) => window.zIndex)) + 1;

  return {
    focusedApp: appId,
    windows: {
      ...state.windows,
      [appId]: { ...state.windows[appId], zIndex: nextZIndex, isMinimized: false },
    },
  };
}

function updateWindow(state: WindowManagerState, appId: AppId, update: Partial<WindowState>): WindowManagerState {
  return {
    ...state,
    windows: {
      ...state.windows,
      [appId]: { ...state.windows[appId], ...update },
    },
  };
}

export function windowManagerReducer(
  state: WindowManagerState,
  action: WindowAction,
): WindowManagerState {
  switch (action.type) {
    case "open":
      return withFocus(updateWindow(state, action.appId, { isOpen: true }), action.appId);
    case "focus":
      return withFocus(state, action.appId);
    case "close":
      return {
        ...state,
        focusedApp: state.focusedApp === action.appId ? getNextFocusedApp(state, action.appId) : state.focusedApp,
        windows: {
          ...state.windows,
          [action.appId]: { ...state.windows[action.appId], isOpen: false, isMinimized: false },
        },
      };
    case "minimize":
      return updateWindow(state, action.appId, { isMinimized: true });
    case "toggle-maximize": {
      const currentWindow = state.windows[action.appId];
      return updateWindow(
        state,
        action.appId,
        currentWindow.isMaximized
          ? { isMaximized: false, rect: currentWindow.restoreRect ?? currentWindow.rect, restoreRect: undefined }
          : { isMaximized: true, restoreRect: currentWindow.rect },
      );
    }
    case "update-rect":
      return updateWindow(state, action.appId, { rect: action.rect });
    case "reset":
      return createInitialWindowManagerState();
  }
}
