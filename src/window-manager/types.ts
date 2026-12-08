import type { AppId } from "../config/desktop";

export type WindowRect = {
  x: number;
  y: number;
  width: number;
  height: number;
};

export type WindowState = {
  appId: AppId;
  isOpen: boolean;
  isMinimized: boolean;
  isMaximized: boolean;
  zIndex: number;
  rect: WindowRect;
  restoreRect?: WindowRect;
};

export type WindowManagerState = {
  windows: Record<AppId, WindowState>;
  focusedApp: AppId;
};

export type WindowAction =
  | { type: "open"; appId: AppId }
  | { type: "close"; appId: AppId }
  | { type: "focus"; appId: AppId }
  | { type: "minimize"; appId: AppId }
  | { type: "toggle-maximize"; appId: AppId }
  | { type: "update-rect"; appId: AppId; rect: WindowRect }
  | { type: "reset" };
