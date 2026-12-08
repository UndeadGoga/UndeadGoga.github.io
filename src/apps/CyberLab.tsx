import { Beaker, FlaskConical, ShieldCheck } from "lucide-react";
import { EmptyState } from "../components/EmptyState";
import { StatusBadge } from "../components/StatusBadge";
import { labRecords } from "../data/lab";

export function CyberLab() {
  return (
    <div className="application-view">
      <header className="application-header">
        <div>
          <p className="section-label">AUTHORIZED RESEARCH ARCHIVE / PUBLIC NOTES</p>
          <h2><Beaker size={21} aria-hidden="true" /> CYBER LAB</h2>
          <p className="muted-copy">This archive is limited to authorized labs, CTFs, defensive experiments, and secure engineering write-ups.</p>
        </div>
        <StatusBadge label="AUTHORIZED CONTEXT ONLY" tone="success" />
      </header>
      {labRecords.length === 0 ? (
        <EmptyState label="No lab records published" detail="Add reviewed entries to src/data/lab.ts. Real-world systems and unauthorized activity do not belong in this archive." />
      ) : (
        <div className="lab-list">
          {labRecords.map((record) => <article className="lab-card" key={record.id}><div className="lab-card-icon"><FlaskConical size={18} aria-hidden="true" /></div><div><div className="case-card-heading"><span className="case-id">{record.type}</span><ShieldCheck size={14} aria-label="Authorized record" /></div><h3>{record.title}</h3><p>{record.summary}</p><div className="tag-list">{record.technologies.map((technology) => <span className="content-tag" key={technology}>{technology}</span>)}</div></div></article>)}
        </div>
      )}
    </div>
  );
}
