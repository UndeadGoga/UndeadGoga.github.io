import { readFile } from "node:fs/promises";
import { resolve } from "node:path";

const manifestPath = resolve("public/generated/media-manifest.json");
const supportedExtensions = new Set([".jpg", ".jpeg", ".png", ".webp", ".gif", ".avif", ".mp4", ".webm"]);
const maxWarningBytes = 25 * 1024 * 1024;

const raw = await readFile(manifestPath, "utf8");
const manifest = JSON.parse(raw);
if (!manifest || !Array.isArray(manifest.folders) || !Array.isArray(manifest.files)) {
  throw new Error("Media manifest must contain folders and files arrays.");
}

const paths = new Set();
for (const file of manifest.files) {
  if (!file || typeof file.path !== "string" || typeof file.name !== "string" || !["image", "video"].includes(file.type) || !Number.isSafeInteger(file.size) || file.size < 0) {
    throw new Error("Media manifest contains an invalid file record.");
  }
  if (paths.has(file.path)) throw new Error(`Duplicate media path: ${file.path}`);
  paths.add(file.path);
  if (file.path.startsWith("/") || file.path.split("/").includes("..")) throw new Error(`Unsafe media path: ${file.path}`);
  const extension = file.name.slice(file.name.lastIndexOf(".")).toLowerCase();
  if (!supportedExtensions.has(extension)) throw new Error(`Unsupported media extension in manifest: ${file.name}`);
  if (file.size > maxWarningBytes) console.warn(`Large media file: ${file.path} (${file.size} bytes)`);
}

console.log(`Validated media manifest: ${manifest.files.length} files, ${manifest.folders.length} folders.`);
