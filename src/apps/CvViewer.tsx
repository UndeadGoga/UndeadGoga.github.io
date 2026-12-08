import { Download, ExternalLink, FileText } from "lucide-react";
import { EmptyState } from "../components/EmptyState";
import { siteConfig } from "../config/site";
import { profile } from "../data/profile";

export function CvViewer() {
  if (!siteConfig.cvAvailable) {
    return (
      <div className="document-viewer">
        <div className="document-viewer-header">
          <FileText size={18} aria-hidden="true" />
          <span>PUBLIC CV DOCUMENT</span>
        </div>
        <EmptyState label="CV document pending" detail="A reviewed public PDF will be added after the profile owner supplies and approves it." />
        <section className="cv-html-alternative" aria-labelledby="resume-alternative-title">
          <p className="section-label" id="resume-alternative-title">ACCESSIBLE HTML RESUME ALTERNATIVE</p>
          <h2>{profile.name}</h2>
          <p className="recruiter-title">{profile.title}</p>
          <p className="lead-copy">{profile.summary}</p>
          <h3>Target positions</h3>
          <ul className="plain-list">{profile.targetRoles.map((role) => <li key={role}>{role}</li>)}</ul>
        </section>
      </div>
    );
  }

  return (
    <div className="document-viewer">
      <div className="document-viewer-header">
        <FileText size={18} aria-hidden="true" />
        <span>PUBLIC CV DOCUMENT</span>
        <div className="document-actions">
          <a href={siteConfig.cvPath} target="_blank" rel="noopener noreferrer" className="icon-link" aria-label="Open CV in a new tab"><ExternalLink size={15} aria-hidden="true" /></a>
          <a href={siteConfig.cvPath} download className="icon-link" aria-label="Download CV"><Download size={15} aria-hidden="true" /></a>
        </div>
      </div>
      <iframe className="cv-frame" src={siteConfig.cvPath} title="Curriculum vitae" />
    </div>
  );
}
