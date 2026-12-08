import { Boxes, Network, Workflow } from "lucide-react";
import { EmptyState } from "../components/EmptyState";
import { StatusBadge } from "../components/StatusBadge";
import { infrastructureRecords } from "../data/infrastructure";

export function InfrastructureViewer() {
  return (
    <div className="application-view">
      <header className="application-header">
        <div>
          <p className="section-label">ARCHITECTURE INDEX / PUBLIC DIAGRAMS</p>
          <h2><Network size={21} aria-hidden="true" /> INFRASTRUCTURE VIEWER</h2>
          <p className="muted-copy">Readable project diagrams will show delivery pipelines, infrastructure, containers, and security controls.</p>
        </div>
        <StatusBadge label="DIAGRAMS PENDING" tone="warning" />
      </header>
      {infrastructureRecords.length === 0 ? (
        <EmptyState label="No public diagrams" detail="Add approved diagrams to src/data/infrastructure.ts. Sensitive infrastructure details should remain private." />
      ) : (
        <div className="infrastructure-list">
          {infrastructureRecords.map((record) => <article className="infrastructure-card" key={record.id}><div className="diagram-icon">{record.diagramType === "pipeline" ? <Workflow size={20} aria-hidden="true" /> : <Boxes size={20} aria-hidden="true" />}</div><div><span className="case-id">{record.diagramType}</span><h3>{record.title}</h3><p>{record.description}</p></div></article>)}
        </div>
      )}
    </div>
  );
}
