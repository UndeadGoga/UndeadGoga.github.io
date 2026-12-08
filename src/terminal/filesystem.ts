export type VirtualFile = {
  path: string;
  content: string;
};

export const virtualFiles: VirtualFile[] = [
  { path: "/about.txt", content: "SENTINEL OS is a fictional personal security operations workstation.\nNo host commands, host files, or network operations are available." },
  { path: "/skills.txt", content: "Technical skill records are maintained in the Technical Arsenal application.\nOnly verified technologies are published." },
  { path: "/projects/index.txt", content: "Verified project case files are available through CASE_FILES.exe." },
  { path: "/experience.txt", content: "Experience records are pending verification." },
  { path: "/certifications.txt", content: "Certification records are pending verification." },
  { path: "/contact.txt", content: "Open COMMUNICATIONS.exe for verified public contact channels." },
  { path: "/memes/README.txt", content: "MEMES_ARCHIVE is a public, read-only media archive. Use the application to browse it." },
];

export const virtualDirectories = ["/", "/projects", "/memes"];

export function normalizeVirtualPath(path: string): string {
  const segments = path.split("/").filter(Boolean);
  const normalized: string[] = [];
  for (const segment of segments) {
    if (segment === ".") continue;
    if (segment === "..") {
      normalized.pop();
    } else {
      normalized.push(segment);
    }
  }
  return `/${normalized.join("/")}`;
}

export function getDirectoryEntries(path: string): string[] {
  const normalizedPath = normalizeVirtualPath(path).replace(/\/$/, "") || "/";
  const prefix = normalizedPath === "/" ? "/" : `${normalizedPath}/`;
  const entries = new Set<string>();

  for (const file of virtualFiles) {
    if (!file.path.startsWith(prefix)) continue;
    const remainder = file.path.slice(prefix.length);
    entries.add(remainder.split("/")[0]);
  }

  for (const directory of virtualDirectories) {
    if (!directory.startsWith(prefix) || directory === normalizedPath) continue;
    const remainder = directory.slice(prefix.length);
    entries.add(remainder.split("/")[0]);
  }

  return [...entries].sort();
}

export function readVirtualFile(path: string): string | undefined {
  const normalizedPath = normalizeVirtualPath(path);
  return virtualFiles.find((file) => file.path === normalizedPath)?.content;
}
