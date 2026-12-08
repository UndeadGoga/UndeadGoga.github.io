import type { MediaManifestFile } from "../types/media";

export function mediaUrl(path: string, baseUrl: string): string {
  const encodedPath = path.split("/").map((segment) => encodeURIComponent(segment)).join("/");
  return `${baseUrl}memes/${encodedPath}`;
}

export function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  if (bytes < 1024 * 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  return `${(bytes / (1024 * 1024 * 1024)).toFixed(1)} GB`;
}

export function mediaFolder(path: string): string {
  const segments = path.split("/");
  return segments.length > 1 ? segments.slice(0, -1).join("/") : "";
}

export function isMediaFileInFolder(file: MediaManifestFile, folder: string): boolean {
  const normalizedFolder = folder.replace(/^\/+|\/+$/g, "");
  return mediaFolder(file.path) === normalizedFolder;
}
