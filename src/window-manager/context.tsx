import { createContext, useCallback, useContext, useEffect, useMemo, useReducer, type PropsWithChildren } from "react";
import { windowManagerReducer } from "./reducer";
import type { AppId } from "../config/desktop";
import type { WindowManagerState, WindowRect } from "./types";
import { clearPersistedLayout, loadPersistedLayout, savePersistedLayout } from "./persistence";

type WindowManagerContextValue = {
  state: WindowManagerState;
  open: (appId: AppId) => void;
  close: (appId: AppId) => void;
  focus: (appId: AppId) => void;
  minimize: (appId: AppId) => void;
  toggleMaximize: (appId: AppId) => void;
  updateRect: (appId: AppId, rect: WindowRect) => void;
  reset: () => void;
};

const WindowManagerContext = createContext<WindowManagerContextValue | null>(null);

export function WindowManagerProvider({ children }: PropsWithChildren) {
  const [state, dispatch] = useReducer(windowManagerReducer, undefined, loadPersistedLayout);

  useEffect(() => {
    savePersistedLayout(state);
  }, [state]);

  const open = useCallback((appId: AppId) => dispatch({ type: "open", appId }), []);
  const close = useCallback((appId: AppId) => dispatch({ type: "close", appId }), []);
  const focus = useCallback((appId: AppId) => dispatch({ type: "focus", appId }), []);
  const minimize = useCallback((appId: AppId) => dispatch({ type: "minimize", appId }), []);
  const toggleMaximize = useCallback((appId: AppId) => dispatch({ type: "toggle-maximize", appId }), []);
  const updateRect = useCallback((appId: AppId, rect: WindowRect) => dispatch({ type: "update-rect", appId, rect }), []);
  const reset = useCallback(() => {
      clearPersistedLayout();
      dispatch({ type: "reset" });
    }, []);

  const value = useMemo<WindowManagerContextValue>(() => ({
    state,
    open,
    close,
    focus,
    minimize,
    toggleMaximize,
    updateRect,
    reset,
  }), [state, open, close, focus, minimize, toggleMaximize, updateRect, reset]);

  return <WindowManagerContext.Provider value={value}>{children}</WindowManagerContext.Provider>;
}

export function useWindowManager() {
  const context = useContext(WindowManagerContext);

  if (!context) {
    throw new Error("useWindowManager must be used within WindowManagerProvider");
  }

  return context;
}
