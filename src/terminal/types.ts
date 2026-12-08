export type TerminalLineTone = "input" | "output" | "muted" | "error" | "success";

export type TerminalLine = {
  id: number;
  text: string;
  tone: TerminalLineTone;
};

export type TerminalResult = {
  lines: Array<{ text: string; tone?: Exclude<TerminalLineTone, "input"> }>;
  nextPath?: string;
  openApp?: "personnel" | "recruiter" | "cv" | "case-files" | "arsenal" | "credentials" | "communications" | "terminal" | "cyber-lab" | "infrastructure" | "memes" | "settings";
  shouldExit?: boolean;
};
