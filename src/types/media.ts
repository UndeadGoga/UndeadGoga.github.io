export type MediaType = "image" | "video";

export type MediaManifestFile = {
  path: string;
  name: string;
  type: MediaType;
  size: number;
};

export type MediaManifest = {
  generatedAt: string;
  folders: string[];
  files: MediaManifestFile[];
};
