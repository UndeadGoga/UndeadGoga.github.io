import { ChevronLeft, ChevronRight, Download, FileImage, FileVideo, Folder, Grid2X2, List, Search, X } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { EmptyState } from "../components/EmptyState";
import { StatusBadge } from "../components/StatusBadge";
import { formatFileSize, isMediaFileInFolder, mediaUrl } from "../utils/media";
import type { MediaManifest, MediaManifestFile } from "../types/media";

const emptyManifest: MediaManifest = { generatedAt: "", folders: [], files: [] };

type ViewMode = "grid" | "list";

export function MemesArchive() {
  const [manifest, setManifest] = useState<MediaManifest>(emptyManifest);
  const [manifestError, setManifestError] = useState(false);
  const [folder, setFolder] = useState("");
  const [query, setQuery] = useState("");
  const [viewMode, setViewMode] = useState<ViewMode>("grid");
  const [sortBy, setSortBy] = useState<"name" | "type">("name");
  const [selectedMedia, setSelectedMedia] = useState<MediaManifestFile | null>(null);

  useEffect(() => {
    let isMounted = true;
    fetch(`${import.meta.env.BASE_URL}generated/media-manifest.json`)
      .then((response) => response.ok ? response.json() as Promise<MediaManifest> : Promise.reject(new Error("Manifest request failed")))
      .then((loadedManifest) => {
        if (isMounted && Array.isArray(loadedManifest.files) && Array.isArray(loadedManifest.folders)) setManifest(loadedManifest);
      })
      .catch(() => {
        if (isMounted) setManifestError(true);
      });
    return () => { isMounted = false; };
  }, []);

  const folders = useMemo(() => {
    const visibleFolders = new Set<string>();
    for (const candidate of manifest.folders) {
      const parent = candidate.split("/").slice(0, -1).join("/");
      if (parent === folder) visibleFolders.add(candidate);
    }
    return [...visibleFolders].sort();
  }, [folder, manifest.folders]);

  const files = useMemo(() => {
    return manifest.files
      .filter((file) => isMediaFileInFolder(file, folder) && file.name.toLowerCase().includes(query.toLowerCase()))
      .sort((left, right) => sortBy === "name" ? left.name.localeCompare(right.name) : left.type.localeCompare(right.type) || left.name.localeCompare(right.name));
  }, [folder, manifest.files, query, sortBy]);

  const breadcrumb = folder ? ["MEMES", ...folder.split("/")] : ["MEMES"];
  const canGoUp = folder.length > 0;
  const getMediaUrl = (file: MediaManifestFile) => mediaUrl(file.path, import.meta.env.BASE_URL);
  const selectedIndex = selectedMedia ? files.findIndex((file) => file.path === selectedMedia.path) : -1;

  const selectRelative = (offset: number) => {
    if (selectedIndex < 0 || files.length === 0) return;
    setSelectedMedia(files[(selectedIndex + offset + files.length) % files.length]);
  };

  return (
    <div className="media-archive">
      <header className="media-header">
        <div>
          <p className="section-label">PUBLIC READ-ONLY MEDIA / LOCAL MANIFEST</p>
          <h2><FileImage size={21} aria-hidden="true" /> MEMES_ARCHIVE</h2>
          <p className="muted-copy">Optional entertainment archive. Media is loaded on demand and never executes as application content.</p>
        </div>
        <StatusBadge label={`${manifest.files.length} MEDIA FILES`} tone="neutral" />
      </header>
      <div className="media-toolbar">
        <div className="media-breadcrumb" aria-label="Current folder">{breadcrumb.map((segment, index) => <button type="button" key={`${segment}-${index}`} onClick={() => setFolder(index === 0 ? "" : breadcrumb.slice(1, index + 1).join("/"))}>{segment}</button>)}</div>
        <label className="media-search"><Search size={14} aria-hidden="true" /><span className="visually-hidden">Search media filenames</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search filename" /></label>
        <select value={sortBy} onChange={(event) => setSortBy(event.target.value as "name" | "type")} aria-label="Sort media"><option value="name">Sort: name</option><option value="type">Sort: type</option></select>
        <button type="button" className={`view-toggle${viewMode === "grid" ? " view-toggle--active" : ""}`} aria-label="Grid view" aria-pressed={viewMode === "grid"} onClick={() => setViewMode("grid")}><Grid2X2 size={15} aria-hidden="true" /></button>
        <button type="button" className={`view-toggle${viewMode === "list" ? " view-toggle--active" : ""}`} aria-label="List view" aria-pressed={viewMode === "list"} onClick={() => setViewMode("list")}><List size={15} aria-hidden="true" /></button>
      </div>
      <div className="media-content">
        {canGoUp && <button type="button" className="media-folder media-parent-folder" onClick={() => setFolder(folder.split("/").slice(0, -1).join("/"))}><Folder size={28} aria-hidden="true" /><span>..</span></button>}
        {folders.map((childFolder) => <button type="button" className="media-folder" key={childFolder} onClick={() => setFolder(childFolder)}><Folder size={30} aria-hidden="true" /><span>{childFolder.split("/").at(-1)}</span></button>)}
        {manifestError ? <EmptyState label="Archive manifest unavailable" detail="The local media manifest could not be loaded. Rebuild the static site to regenerate it." /> : files.length === 0 && folders.length === 0 ? <EmptyState label="Folder is empty" detail="Add owned or licensed media to public/memes/. The build-time manifest will discover supported files automatically." /> : <div className={`media-files media-files--${viewMode}`}>{files.map((file) => <button type="button" className="media-file" key={file.path} onClick={() => setSelectedMedia(file)}><span className="media-preview">{file.type === "image" ? <img src={getMediaUrl(file)} loading="lazy" alt="" /> : <FileVideo size={30} aria-hidden="true" />}</span><span className="media-file-name">{file.name}</span><span className="media-file-meta">{file.type} · {formatFileSize(file.size)}</span></button>)}</div>}
      </div>
      {selectedMedia && <div className="media-viewer-backdrop" role="dialog" aria-modal="true" aria-label={`Viewing ${selectedMedia.name}`} onClick={() => setSelectedMedia(null)}><div className="media-viewer" onClick={(event) => event.stopPropagation()}><header><span>{selectedMedia.name}</span><button type="button" className="viewer-close" aria-label="Close media viewer" onClick={() => setSelectedMedia(null)}><X size={18} aria-hidden="true" /></button></header><div className="media-viewer-stage">{selectedMedia.type === "image" ? <img src={getMediaUrl(selectedMedia)} alt={selectedMedia.name} /> : <video src={getMediaUrl(selectedMedia)} controls preload="none" />}</div><footer><button type="button" className="viewer-nav" onClick={() => selectRelative(-1)} disabled={files.length < 2}><ChevronLeft size={18} aria-hidden="true" /> Previous</button><a className="button button--secondary" href={getMediaUrl(selectedMedia)} download><Download size={15} aria-hidden="true" /> Download</a><button type="button" className="viewer-nav" onClick={() => selectRelative(1)} disabled={files.length < 2}>Next <ChevronRight size={18} aria-hidden="true" /></button></footer></div></div>}
    </div>
  );
}
