export type AppId = "personnel" | "recruiter" | "cv" | "case-files" | "arsenal" | "credentials" | "communications" | "terminal" | "cyber-lab" | "infrastructure" | "memes" | "settings";

export type DesktopApp = {
  id: AppId;
  label: string;
  description: string;
  shortcutLabel: string;
  windowTitle: string;
};

export const desktopApps: DesktopApp[] = [
  {
    id: "personnel",
    label: "PERSONNEL_FILE",
    description: "Professional identity and contact record",
    shortcutLabel: "Personnel File",
    windowTitle: "PERSONNEL_FILE.exe",
  },
  {
    id: "recruiter",
    label: "RECRUITER_MODE",
    description: "Direct professional portfolio view",
    shortcutLabel: "Recruiter Mode",
    windowTitle: "RECRUITER_MODE.exe",
  },
  {
    id: "cv",
    label: "CV_VIEWER",
    description: "Resume document viewer",
    shortcutLabel: "CV Viewer",
    windowTitle: "CV_VIEWER.exe",
  },
  {
    id: "case-files",
    label: "CASE_FILES",
    description: "Verified project case files",
    shortcutLabel: "Case Files",
    windowTitle: "CASE_FILES.exe",
  },
  {
    id: "arsenal",
    label: "TECHNICAL_ARSENAL",
    description: "Technical skills and security domains",
    shortcutLabel: "Technical Arsenal",
    windowTitle: "TECHNICAL_ARSENAL.exe",
  },
  {
    id: "credentials",
    label: "CREDENTIALS",
    description: "Education and certifications",
    shortcutLabel: "Credentials",
    windowTitle: "CREDENTIALS.exe",
  },
  {
    id: "communications",
    label: "COMMUNICATIONS",
    description: "Professional contact channels",
    shortcutLabel: "Communications",
    windowTitle: "COMMUNICATIONS.exe",
  },
  {
    id: "terminal",
    label: "TERMINAL",
    description: "Safe read-only portfolio terminal",
    shortcutLabel: "Terminal",
    windowTitle: "TERMINAL.exe",
  },
  {
    id: "cyber-lab",
    label: "CYBER_LAB",
    description: "Authorized lab notes and write-ups",
    shortcutLabel: "Cyber Lab",
    windowTitle: "CYBER_LAB.exe",
  },
  {
    id: "infrastructure",
    label: "INFRASTRUCTURE",
    description: "Project architecture and control diagrams",
    shortcutLabel: "Infrastructure",
    windowTitle: "INFRASTRUCTURE.exe",
  },
  {
    id: "memes",
    label: "MEMES_ARCHIVE",
    description: "Public read-only media archive",
    shortcutLabel: "MEMES_ARCHIVE",
    windowTitle: "MEMES_ARCHIVE.exe",
  },
  {
    id: "settings",
    label: "SYSTEM_SETTINGS",
    description: "Local display and motion preferences",
    shortcutLabel: "System Settings",
    windowTitle: "SYSTEM_SETTINGS.exe",
  },
];
