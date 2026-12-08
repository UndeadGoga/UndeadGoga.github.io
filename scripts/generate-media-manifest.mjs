import { mkdir, readdir, stat, writeFile } from "node:fs/promises";
import { dirname, extname, relative, resolve, sep } from "node:path";

const mediaRoot = resolve("public/memes");
const outputPath = resolve("public/generated/media-manifest.json");
const supportedExtensions = new Set([".jpg", ".jpeg", ".png", ".webp", ".gif", ".avif", ".mp4", ".webm"]);

async function exists(path) {
  try { await stat(path); return true; } catch { return false; }
}

async function walk(directory, folders, files) {
  if (!(await exists(directory))) return;
  const entries = await readdir(directory, { withFileTypes: true });
  for (const entry of entries) {
    const path = resolve(directory, entry.name);
    const relativePath = relative(mediaRoot, path).split(sep).join("/");
    if (entry.isDirectory()) {
      folders.push(relativePath);
      await walk(path, folders, files);
    } else if (entry.isFile() && supportedExtensions.has(extname(entry.name).toLowerCase())) {
      const file = await stat(path);
      files.push({
        path: relativePath,
        name: entry.name,
        type: [".mp4", ".webm"].includes(extname(entry.name).toLowerCase()) ? "video" : "image",
        size: file.size,
      });
    }
  }
}

const folders = [];
const files = [];
await walk(mediaRoot, folders, files);
await mkdir(dirname(outputPath), { recursive: true });
await writeFile(outputPath, `${JSON.stringify({ generatedAt: new Date().toISOString(), folders, files }, null, 2)}\n`);
console.log(`Generated media manifest: ${files.length} files, ${folders.length} folders.`);
