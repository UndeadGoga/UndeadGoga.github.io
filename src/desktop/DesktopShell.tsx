import { Activity, Command, ShieldCheck } from "lucide-react";
import { lazy, Suspense, useCallback, useState } from "react";
import { desktopApps } from "../config/desktop";
import { siteConfig } from "../config/site";
import { WindowFrame } from "../components/WindowFrame";
import { ApplicationLoading } from "../components/ApplicationLoading";
import { WindowManagerProvider, useWindowManager } from "../window-manager/context";
import { DesktopShortcut } from "./DesktopShortcut";
import { Taskbar } from "./Taskbar";
import { MobileLauncher } from "./MobileLauncher";
import { BootScreen } from "../components/BootScreen";
import { usePreferences } from "../preferences/context";

const PersonnelFile = lazy(() => import("../apps/PersonnelFile").then((module) => ({ default: module.PersonnelFile })));
const RecruiterMode = lazy(() => import("../apps/RecruiterMode").then((module) => ({ default: module.RecruiterMode })));
const CvViewer = lazy(() => import("../apps/CvViewer").then((module) => ({ default: module.CvViewer })));
const CaseFiles = lazy(() => import("../apps/CaseFiles").then((module) => ({ default: module.CaseFiles })));
const TechnicalArsenal = lazy(() => import("../apps/TechnicalArsenal").then((module) => ({ default: module.TechnicalArsenal })));
const Credentials = lazy(() => import("../apps/Credentials").then((module) => ({ default: module.Credentials })));
const Communications = lazy(() => import("../apps/Communications").then((module) => ({ default: module.Communications })));
const Terminal = lazy(() => import("../apps/Terminal").then((module) => ({ default: module.Terminal })));
const CyberLab = lazy(() => import("../apps/CyberLab").then((module) => ({ default: module.CyberLab })));
const InfrastructureViewer = lazy(() => import("../apps/InfrastructureViewer").then((module) => ({ default: module.InfrastructureViewer })));
const MemesArchive = lazy(() => import("../apps/MemesArchive").then((module) => ({ default: module.MemesArchive })));
const Settings = lazy(() => import("../apps/Settings").then((module) => ({ default: module.Settings })));

function DesktopContent() {
  const { state, open } = useWindowManager();
  const { preferences } = usePreferences();
  const shellClassName = [
    "desktop-shell",
    preferences.crtEffects ? "" : "desktop-shell--no-crt",
    preferences.wallpaperGrid ? "" : "desktop-shell--no-grid",
    preferences.reducedMotion ? "desktop-shell--reduced-motion" : "",
  ].filter(Boolean).join(" ");

  return (
    <main className={shellClassName}>
      <a className="skip-link" href="#desktop-workspace">Skip to workstation applications</a>
      <div className="desktop-header">
        <div className="brand-lockup">
          <div className="brand-symbol" aria-hidden="true"><ShieldCheck size={25} /></div>
          <div>
            <p className="brand-name">{siteConfig.name}</p>
            <p className="brand-subtitle">{siteConfig.subtitle}</p>
          </div>
        </div>
        <div className="desktop-header-status"><span className="status-light" /> PUBLIC WORKSTATION / {siteConfig.version}</div>
      </div>

      <div className="desktop-grid" id="desktop-workspace" role="region" aria-label="Desktop applications" tabIndex={-1}>
        <div className="shortcut-column">
          {desktopApps.map((app) => <DesktopShortcut app={app} key={app.id} />)}
        </div>
        <div className="desktop-hud" aria-label="Workstation status">
          <div className="hud-line"><Activity size={15} aria-hidden="true" /> WORKSTATION STATUS <span>READY</span></div>
          <div className="hud-divider" />
          <p>PUBLIC PORTFOLIO INTERFACE</p>
          <p>NO NETWORK OPERATIONS</p>
          <p>NO AUTHENTICATION REQUIRED</p>
          <button type="button" className="hud-link" onClick={() => open("recruiter")}><Command size={14} aria-hidden="true" /> Open direct recruiter view</button>
        </div>
      </div>

      <Suspense fallback={<ApplicationLoading />}>
        {state.windows.personnel.isOpen && <WindowFrame appId="personnel" title="PERSONNEL_FILE.exe"><PersonnelFile /></WindowFrame>}
        {state.windows.recruiter.isOpen && <WindowFrame appId="recruiter" title="RECRUITER_MODE.exe"><RecruiterMode /></WindowFrame>}
        {state.windows.cv.isOpen && <WindowFrame appId="cv" title="CV_VIEWER.exe"><CvViewer /></WindowFrame>}
        {state.windows["case-files"].isOpen && <WindowFrame appId="case-files" title="CASE_FILES.exe"><CaseFiles /></WindowFrame>}
        {state.windows.arsenal.isOpen && <WindowFrame appId="arsenal" title="TECHNICAL_ARSENAL.exe"><TechnicalArsenal /></WindowFrame>}
        {state.windows.credentials.isOpen && <WindowFrame appId="credentials" title="CREDENTIALS.exe"><Credentials /></WindowFrame>}
        {state.windows.communications.isOpen && <WindowFrame appId="communications" title="COMMUNICATIONS.exe"><Communications /></WindowFrame>}
        {state.windows.terminal.isOpen && <WindowFrame appId="terminal" title="TERMINAL.exe"><Terminal /></WindowFrame>}
        {state.windows["cyber-lab"].isOpen && <WindowFrame appId="cyber-lab" title="CYBER_LAB.exe"><CyberLab /></WindowFrame>}
        {state.windows.infrastructure.isOpen && <WindowFrame appId="infrastructure" title="INFRASTRUCTURE.exe"><InfrastructureViewer /></WindowFrame>}
        {state.windows.memes.isOpen && <WindowFrame appId="memes" title="MEMES_ARCHIVE.exe"><MemesArchive /></WindowFrame>}
        {state.windows.settings.isOpen && <WindowFrame appId="settings" title="SYSTEM_SETTINGS.exe"><Settings /></WindowFrame>}
      </Suspense>
      <Taskbar />
      <MobileLauncher />
    </main>
  );
}

export function DesktopShell() {
  const [isBootComplete, setIsBootComplete] = useState(false);
  const completeBoot = useCallback(() => setIsBootComplete(true), []);

  return (
    <WindowManagerProvider>
      <DesktopContent />
      {!isBootComplete && <BootScreen onComplete={completeBoot} />}
    </WindowManagerProvider>
  );
}
