import { BriefcaseBusiness, ExternalLink, FileText, Mail, MapPin, UserRound } from "lucide-react";
import { profile } from "../data/profile";
import { siteConfig } from "../config/site";
import { StatusBadge } from "../components/StatusBadge";
import { PendingAction } from "../components/PendingAction";
import { useWindowManager } from "../window-manager/context";

export function PersonnelFile() {
  const { open } = useWindowManager();

  return (
    <div className="personnel-layout">
      <aside className="identity-panel">
        <div className="avatar-placeholder" role="img" aria-label="Profile photograph pending">
          <UserRound size={46} aria-hidden="true" />
        </div>
        <StatusBadge label="PROFILE PENDING VERIFICATION" tone="warning" />
        <p className="identity-kicker">PUBLIC PERSONNEL RECORD</p>
        <h2>{profile.name}</h2>
        <p className="identity-title">{profile.title}</p>
        <div className="identity-meta">
          <span><MapPin size={14} aria-hidden="true" /> {profile.location}</span>
          <span><BriefcaseBusiness size={14} aria-hidden="true" /> {profile.availability}</span>
        </div>
      </aside>

      <div className="content-panel">
        <section className="content-section content-section--lead">
          <p className="section-label">MISSION SUMMARY</p>
          <p className="lead-copy">{profile.summary}</p>
        </section>

          <section className="content-section">
            <p className="section-label">TARGET POSITIONS</p>
            {profile.targetRoles.length > 0 ? <div className="tag-list">
              {profile.targetRoles.map((role) => <span className="content-tag" key={role}>{role}</span>)}
            </div> : <p className="muted-copy">Target position information is pending verification.</p>}
        </section>

        <section className="content-section split-section">
          <div>
            <p className="section-label">LANGUAGES</p>
            <ul className="plain-list">
              {profile.languages.map((language) => <li key={language}>{language}</li>)}
            </ul>
          </div>
          <div>
            <p className="section-label">DOCUMENT STATUS</p>
            <p className="muted-copy">CV and verified professional records will be connected after onboarding.</p>
          </div>
        </section>

        <section className="action-row" aria-label="Personnel file actions">
          <button type="button" className="button button--primary" onClick={() => open("recruiter")}>
            <BriefcaseBusiness size={16} aria-hidden="true" /> Open Recruiter Mode
          </button>
          {siteConfig.cvAvailable ? (
            <button type="button" className="button button--secondary" onClick={() => open("cv")} aria-label="Open CV PDF">
              <FileText size={16} aria-hidden="true" /> View CV
            </button>
          ) : (
            <PendingAction detail="A verified CV PDF has not been added yet."><FileText size={16} aria-hidden="true" /> CV pending</PendingAction>
          )}
          <button type="button" className="button button--secondary" onClick={() => open("communications")}><Mail size={16} aria-hidden="true" /> Communications</button>
        </section>

        <p className="notice-copy"><ExternalLink size={13} aria-hidden="true" /> External profiles will appear in Communications after their URLs are verified.</p>
      </div>
    </div>
  );
}
