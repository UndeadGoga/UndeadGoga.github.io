import { ShieldCheck, Wrench } from "lucide-react";
import { EmptyState } from "../components/EmptyState";
import { StatusBadge } from "../components/StatusBadge";
import { skillGroups } from "../data/skills";

export function TechnicalArsenal() {
  return (
    <div className="application-view">
      <header className="application-header">
        <div>
          <p className="section-label">CAPABILITY INDEX / NO PERCENTAGE RATINGS</p>
          <h2><Wrench size={21} aria-hidden="true" /> TECHNICAL ARSENAL</h2>
          <p className="muted-copy">Skill claims will be published with honest experience labels after verification.</p>
        </div>
        <StatusBadge label="VERIFICATION FIRST" tone="warning" />
      </header>
      <div className="skill-grid">
        {skillGroups.map((group) => (
          <article className="skill-card" key={group.id}>
            <div className="skill-card-heading"><h3>{group.label}</h3><span className="skill-state">{group.state}</span></div>
            <p>{group.description}</p>
            {group.technologies.length > 0 ? <div className="tag-list">{group.technologies.map((technology) => <span className="content-tag" key={technology}>{technology}</span>)}</div> : <p className="skill-pending"><ShieldCheck size={13} aria-hidden="true" /> Technologies pending confirmation</p>}
          </article>
        ))}
      </div>
      {skillGroups.length === 0 && <EmptyState label="No skill groups configured" detail="Add groups in src/data/skills.ts." />}
    </div>
  );
}
