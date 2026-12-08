import { Activity, AppWindow, BriefcaseBusiness, ContactRound, FileText, FolderKanban, GraduationCap, Image, Network, Settings as SettingsIcon, Terminal, Wrench, X, type LucideIcon } from "lucide-react";
import { useState } from "react";
import { desktopApps } from "../config/desktop";
import { useWindowManager } from "../window-manager/context";

const icons: Record<(typeof desktopApps)[number]["id"], LucideIcon> = {
  personnel: FileText,
  recruiter: BriefcaseBusiness,
  cv: FileText,
  "case-files": FolderKanban,
  arsenal: Wrench,
  credentials: GraduationCap,
  communications: ContactRound,
  terminal: Terminal,
  "cyber-lab": Activity,
  infrastructure: Network,
  memes: Image,
  settings: SettingsIcon,
} as const;

export function MobileLauncher() {
  const [isOpen, setIsOpen] = useState(false);
  const { open } = useWindowManager();

  const launch = (appId: (typeof desktopApps)[number]["id"]) => {
    open(appId);
    setIsOpen(false);
  };

  return (
    <div className="mobile-launcher">
      {isOpen && (
        <div className="mobile-launcher-panel" role="dialog" aria-label="Application launcher">
          <div className="mobile-launcher-heading">
            <span><AppWindow size={16} aria-hidden="true" /> APPLICATIONS</span>
            <button type="button" className="launcher-close" aria-label="Close application launcher" onClick={() => setIsOpen(false)}>
              <X size={16} aria-hidden="true" />
            </button>
          </div>
          <div className="mobile-launcher-grid">
            {desktopApps.map((app) => {
              const Icon = icons[app.id];
              return (
                <button type="button" className="mobile-launcher-app" key={app.id} onClick={() => launch(app.id)}>
                  <span className="shortcut-icon"><Icon size={20} aria-hidden="true" /></span>
                  <span>{app.shortcutLabel}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}
      <button type="button" className="mobile-launcher-toggle" aria-expanded={isOpen} onClick={() => setIsOpen((current) => !current)}>
        <AppWindow size={18} aria-hidden="true" />
        <span>APPS</span>
      </button>
    </div>
  );
}
