import { ExternalLink, FolderKanban, Search } from "lucide-react";
import { EmptyState } from "../components/EmptyState";
import { StatusBadge } from "../components/StatusBadge";
import { projectCases } from "../data/projects";

export function CaseFiles() {
  return (
    <div className="application-view">
      <header className="application-header">
        <div>
          <p className="section-label">PROJECT ARCHIVE / EVIDENCE INDEX</p>
          <h2><FolderKanban size={21} aria-hidden="true" /> CASE FILES</h2>
          <p className="muted-copy">Public engineering projects will be documented as verifiable case files.</p>
        </div>
        <div className="search-placeholder"><Search size={14} aria-hidden="true" /> SEARCH READY</div>
      </header>
      {projectCases.length === 0 ? (
        <EmptyState label="No verified case files" detail="Add reviewed projects to src/data/projects.ts. The UI will render their objectives, status, stack, evidence, and links without changing application logic." />
      ) : (
        <div className="case-list">
          {projectCases.map((project) => (
            <article className="case-card" key={project.id}>
              <div className="case-card-heading"><span className="case-id">{project.id}</span><StatusBadge label={project.status.toUpperCase()} tone={project.status === "completed" ? "success" : "neutral"} /></div>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <p className="muted-copy"><strong>Objective:</strong> {project.objective}</p>
              <div className="tag-list">{project.technologies.map((technology) => <span className="content-tag" key={technology}>{technology}</span>)}</div>
              {project.repositoryUrl && <a href={project.repositoryUrl} target="_blank" rel="noopener noreferrer" className="inline-link">Repository <ExternalLink size={13} aria-hidden="true" /></a>}
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
