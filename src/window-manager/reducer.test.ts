import { describe, expect, it } from "vitest";
import { initialWindowManagerState, windowManagerReducer } from "./reducer";

describe("windowManagerReducer", () => {
  it("opens and focuses an application", () => {
    const state = windowManagerReducer(initialWindowManagerState, { type: "open", appId: "recruiter" });

    expect(state.focusedApp).toBe("recruiter");
    expect(state.windows.recruiter.isOpen).toBe(true);
    expect(state.windows.recruiter.isMinimized).toBe(false);
  });

  it("minimizes and restores an application through focus", () => {
    const minimized = windowManagerReducer(initialWindowManagerState, { type: "minimize", appId: "personnel" });
    const restored = windowManagerReducer(minimized, { type: "focus", appId: "personnel" });

    expect(minimized.windows.personnel.isMinimized).toBe(true);
    expect(restored.windows.personnel.isMinimized).toBe(false);
  });

  it("resets the desktop to the initial layout", () => {
    const changed = windowManagerReducer(initialWindowManagerState, { type: "open", appId: "recruiter" });
    const reset = windowManagerReducer(changed, { type: "reset" });

    expect(reset).toEqual(initialWindowManagerState);
  });

  it("updates window geometry without changing other window state", () => {
    const rect = { x: 140, y: 90, width: 600, height: 400 };
    const state = windowManagerReducer(initialWindowManagerState, { type: "update-rect", appId: "personnel", rect });

    expect(state.windows.personnel.rect).toEqual(rect);
    expect(state.windows.recruiter).toEqual(initialWindowManagerState.windows.recruiter);
  });
});
