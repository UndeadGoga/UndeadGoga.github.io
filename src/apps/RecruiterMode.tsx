import { Award, BriefcaseBusiness, FileText, FolderKanban, GraduationCap, Mail, ShieldCheck, Wrench } from "lucide-react";
import { profile } from "../data/profile";
import { siteConfig } from "../config/site";
import { StatusBadge } from "../components/StatusBadge";
import { PendingAction } from "../components/PendingAction";
import { useWindowManager } from "../window-manager/context";
import { experienceRecords } from "../data/experience";
import { educationRecords } from "../data/education";
import { certificationRecords } from "../data/certifications";

export function RecruiterMode() {
  const { open } = useWindowManager();

  return (
    <div className="recruiter-view">
      <header className="recruiter-header">
        <div>
          <p className="section-label">RECRUITER MODE / PUBLIC PROFILE</p>
          <h2>{profile.name}</h2>
          <p className="recruiter-title">{profile.title}</p>
        </div>
        <StatusBadge label="CONTENT ONBOARDING" tone="warning" />
      </header>

      <div className="recruiter-grid">
        <section className="recruiter-card recruiter-card--wide">
          <p className="section-label">PROFESSIONAL SUMMARY</p>
          <p className="lead-copy">{profile.summary}</p>
        </section>
        <section className="recruiter-card">
          <p className="section-label">INTERFACE TOPICS</p>
          <p className="muted-copy">This fictional workstation demonstrates security and DevSecOps portfolio patterns. Personal focus areas remain pending verification.</p>
        </section>
        <section className="recruiter-card">
          <p className="section-label">TARGET POSITIONS</p>
          {profile.targetRoles.length > 0 ? <ul className="plain-list">
            {profile.targetRoles.map((role) => <li key={role}>{role}</li>)}
          </ul> : <p className="muted-copy">Target position information is pending verification.</p>}
        </section>
        <section className="recruiter-card recruiter-card--wide">
          <p className="section-label">DIRECT PORTFOLIO NAVIGATION</p>
          <div className="recruiter-nav-grid">
            <button type="button" className="recruiter-nav-button" onClick={() => open("cv")}><FileText size={17} aria-hidden="true" /><span>CV / Resume<small>Document viewer</small></span></button>
            <button type="button" className="recruiter-nav-button" onClick={() => open("case-files")}><FolderKanban size={17} aria-hidden="true" /><span>Case Files<small>Projects and evidence</small></span></button>
            <button type="button" className="recruiter-nav-button" onClick={() => open("arsenal")}><Wrench size={17} aria-hidden="true" /><span>Technical Arsenal<small>Skills by domain</small></span></button>
            <button type="button" className="recruiter-nav-button" onClick={() => open("credentials")}><GraduationCap size={17} aria-hidden="true" /><span>Credentials<small>Education and certifications</small></span></button>
            <button type="button" className="recruiter-nav-button" onClick={() => open("communications")}><Mail size={17} aria-hidden="true" /><span>Communications<small>Direct contact channels</small></span></button>
            <button type="button" className="recruiter-nav-button" onClick={() => open("personnel")}><Award size={17} aria-hidden="true" /><span>Personnel File<small>Identity record</small></span></button>
          </div>
        </section>
        <section className="recruiter-card recruiter-card--wide">
          <p className="section-label">EXPERIENCE / EDUCATION / CERTIFICATIONS</p>
          {experienceRecords.length === 0 && educationRecords.length === 0 && certificationRecords.length === 0 ? (
            <p className="muted-copy">Verified professional records will be published here after onboarding. Open Credentials for the structured archive.</p>
          ) : (
            <div className="recruiter-record-summary">
              <span>{experienceRecords.length} experience records</span>
              <span>{educationRecords.length} education records</span>
              <span>{certificationRecords.length} certifications</span>
            </div>
          )}
        </section>
      </div>

      <section className="recruiter-actions">
        {siteConfig.cvAvailable ? (
          <a className="button button--primary" href={siteConfig.cvPath}><FileText size={16} aria-hidden="true" /> Open CV</a>
        ) : (
          <PendingAction detail="A verified CV PDF has not been added yet."><FileText size={16} aria-hidden="true" /> CV pending</PendingAction>
        )}
        <button type="button" className="button button--secondary" onClick={() => open("personnel")}><BriefcaseBusiness size={16} aria-hidden="true" /> Open Workstation</button>
        <button type="button" className="button button--secondary" onClick={() => open("communications")}><Mail size={16} aria-hidden="true" /> Contact channels</button>
      </section>

      <div className="recruiter-footer">
        <span><ShieldCheck size={14} aria-hidden="true" /> Static portfolio / no backend</span>
        <span className="pending-link">Projects and technical evidence are pending owner verification</span>
      </div>
    </div>
  );
}
