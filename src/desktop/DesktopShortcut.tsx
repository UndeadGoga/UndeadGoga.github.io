import { Activity, BriefcaseBusiness, ContactRound, FileText, FolderKanban, GraduationCap, Image, Network, Settings as SettingsIcon, Terminal, Wrench, type LucideIcon } from "lucide-react";
import type { KeyboardEvent } from "react";
import type { DesktopApp } from "../config/desktop";
import { useState } from "react";
import { useWindowManager } from "../window-manager/context";

type DesktopShortcutProps = { app: DesktopApp };

const appIcons: Record<DesktopApp["id"], LucideIcon> = {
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
};

export function DesktopShortcut({ app }: DesktopShortcutProps) {
  const { open } = useWindowManager();
  const [isSelected, setIsSelected] = useState(false);
  const Icon = appIcons[app.id];
  const launch = () => open(app.id);
  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      launch();
    }
  };

  return (
    <button type="button" className={`desktop-shortcut${isSelected ? " desktop-shortcut--selected" : ""}`} aria-pressed={isSelected} onDoubleClick={launch} onKeyDown={onKeyDown} onClick={() => setIsSelected(true)}>
      <span className="shortcut-icon"><Icon size={22} aria-hidden="true" /></span>
      <span>{app.label}</span>
    </button>
  );
}
