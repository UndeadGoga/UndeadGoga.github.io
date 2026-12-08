import { skillGroups } from "../data/skills";
import { projectCases } from "../data/projects";
import { certificationRecords } from "../data/certifications";
import { contactRecords } from "../data/contacts";
import { experienceRecords } from "../data/experience";
import { getDirectoryEntries, normalizeVirtualPath, readVirtualFile } from "./filesystem";
import type { TerminalResult } from "./types";

type CommandContext = {
  currentPath: string;
};

const commandNames = ["help", "whoami", "ls", "pwd", "cd", "cat", "clear", "about", "skills", "projects", "experience", "certifications", "contact", "github", "linkedin", "cv", "memes", "history", "neofetch", "open", "exit"];

export function getCommandNames(): string[] {
  return commandNames;
}

function output(text: string, tone: Exclude<TerminalResult["lines"][number]["tone"], undefined> = "output"): TerminalResult {
  return { lines: [{ text, tone }] };
}

function listDirectory(path: string): TerminalResult {
  const entries = getDirectoryEntries(path);
  return entries.length > 0 ? output(entries.join("  ")) : output("(empty directory)", "muted");
}

function openApplication(name: string): TerminalResult {
  const normalized = name.toLowerCase();
  const aliases: Record<string, NonNullable<TerminalResult["openApp"]>> = {
    personnel: "personnel", personnel_file: "personnel", recruiter: "recruiter", cv: "cv", case_files: "case-files", projects: "case-files", skills: "arsenal", arsenal: "arsenal", certifications: "credentials", credentials: "credentials", contact: "communications", communications: "communications", terminal: "terminal", cyber_lab: "cyber-lab", lab: "cyber-lab", infrastructure: "infrastructure", memes: "memes", memes_archive: "memes",
  };
  const appId = aliases[normalized];
  return appId ? { lines: [{ text: `Opening ${name}...`, tone: "success" }], openApp: appId } : output(`Unknown application: ${name}`, "error");
}

export function executeCommand(input: string, context: CommandContext): TerminalResult {
  const trimmed = input.trim();
  if (!trimmed) return { lines: [] };
  const [command, ...args] = trimmed.split(/\s+/);
  const argument = args.join(" ");

  switch (command.toLowerCase()) {
    case "help": return output(`Available commands:\n${commandNames.join("  ")}`);
    case "whoami": return output("visitor@sentinel — public portfolio visitor");
    case "pwd": return output(context.currentPath);
    case "ls": return listDirectory(argument ? normalizeVirtualPath(`${context.currentPath}/${argument}`) : context.currentPath);
    case "cd": {
      const nextPath = normalizeVirtualPath(argument.startsWith("/") ? argument : `${context.currentPath}/${argument || "/"}`);
      const knownPath = ["/", "/projects", "/memes"].includes(nextPath);
      return knownPath ? { lines: [], nextPath } : output(`cd: no such virtual directory: ${argument}`, "error");
    }
    case "cat": {
      const filePath = normalizeVirtualPath(argument.startsWith("/") ? argument : `${context.currentPath}/${argument}`);
      const content = readVirtualFile(filePath);
      return content ? output(content) : output(`cat: virtual file not found: ${argument}`, "error");
    }
    case "clear": return { lines: [], nextPath: "__clear__" };
    case "about": return output("SENTINEL OS — Personal Security Operations Workstation\nA fictional static portfolio interface.");
    case "skills": return output(`Skill domains: ${skillGroups.map((group) => group.label).join(", ")}\nVerified technologies: ${skillGroups.reduce((count, group) => count + group.technologies.length, 0)}`);
    case "projects": return output(projectCases.length > 0 ? `${projectCases.length} verified case file(s) available.` : "No verified case files published yet.");
    case "experience": return output(experienceRecords.length > 0 ? `${experienceRecords.length} verified experience record(s) available.` : "Experience records pending verification.");
    case "certifications": return output(certificationRecords.length > 0 ? `${certificationRecords.length} verified certification(s) available.` : "Certification records pending verification.");
    case "contact": return output(contactRecords.some((contact) => contact.state === "verified") ? "Verified contact channels are available in COMMUNICATIONS.exe." : "Contact channels pending verification.");
    case "github": return output("GitHub profile is pending URL verification.");
    case "linkedin": return output("LinkedIn profile is pending URL verification.");
    case "cv": return output("CV document is pending publication.");
    case "memes": return { lines: [{ text: "Opening MEMES_ARCHIVE...", tone: "success" }], openApp: "memes" };
    case "history": return output("Command history is maintained in the current client session.");
    case "neofetch": return output("SENTINEL OS\nstatic portfolio workstation\nmode: public / read-only\nterminal: virtual");
    case "open": return openApplication(args[0] ?? "");
    case "exit": return { lines: [{ text: "Closing terminal...", tone: "muted" }], shouldExit: true };
    default: return output(`command not found: ${command}. Type 'help' for available commands.`, "error");
  }
}
