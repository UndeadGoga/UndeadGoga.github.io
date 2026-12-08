import { ChevronUp, Power, RotateCcw, Settings } from "lucide-react";
import { desktopApps } from "../config/desktop";
import { useWindowManager } from "../window-manager/context";

export function Taskbar() {
  const { state, open, focus, reset } = useWindowManager();
  const clock = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit" });

  return (
    <footer className="taskbar">
      <button type="button" className="system-button" onClick={() => open("personnel")}>
        <span className="sentinel-mark" aria-hidden="true">S</span>
        <span>SENTINEL</span>
      </button>
      <div className="taskbar-apps" aria-label="Open applications">
        {desktopApps.map((app) => {
          const window = state.windows[app.id];
          return (
            <button
              type="button"
              className={`taskbar-app${window.isOpen && !window.isMinimized ? " taskbar-app--active" : ""}`}
              key={app.id}
              onClick={() => window.isOpen ? focus(app.id) : open(app.id)}
            >
              {app.label}
            </button>
          );
        })}
      </div>
      <div className="system-tray">
        <button type="button" className="tray-button" onClick={() => open("settings")} aria-label="Open system settings" title="Open system settings"><Settings size={15} aria-hidden="true" /></button>
        <button type="button" className="tray-button" onClick={reset} aria-label="Reset desktop layout" title="Reset desktop layout"><RotateCcw size={15} aria-hidden="true" /></button>
        <span className="tray-status" title="Local static workstation"><span className="status-light" /> LOCAL</span>
        <span className="tray-clock" aria-label="Current local time">{clock.format(new Date())}</span>
        <ChevronUp size={15} aria-hidden="true" />
        <Power size={15} aria-hidden="true" />
      </div>
    </footer>
  );
}
