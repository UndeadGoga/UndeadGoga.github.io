import { Award, GraduationCap } from "lucide-react";
import { EmptyState } from "../components/EmptyState";
import { educationRecords } from "../data/education";
import { certificationRecords } from "../data/certifications";
import { experienceRecords } from "../data/experience";

export function Credentials() {
  const hasRecords = experienceRecords.length > 0 || educationRecords.length > 0 || certificationRecords.length > 0;

  return (
    <div className="application-view">
      <header className="application-header">
        <div>
          <p className="section-label">LEARNING RECORD / PUBLIC CREDENTIALS</p>
          <h2><GraduationCap size={21} aria-hidden="true" /> CREDENTIALS</h2>
          <p className="muted-copy">Only verified education, courses, training, and certifications belong in this archive.</p>
        </div>
      </header>
      {!hasRecords && <EmptyState label="No verified credentials" detail="Add approved education and certification records to src/data/education.ts and src/data/certifications.ts." />}
      {experienceRecords.length > 0 && <section className="record-section"><h3>Experience</h3>{experienceRecords.map((record) => <article className="record-row" key={record.id}><span>{record.period}</span><div><strong>{record.role}</strong><p>{record.organization}</p><p>{record.summary}</p></div></article>)}</section>}
      {educationRecords.length > 0 && <section className="record-section"><h3>Education</h3>{educationRecords.map((record) => <article className="record-row" key={record.id}><span>{record.period}</span><div><strong>{record.program}</strong><p>{record.institution}</p></div></article>)}</section>}
      {certificationRecords.length > 0 && <section className="record-section"><h3><Award size={16} aria-hidden="true" /> Certifications</h3>{certificationRecords.map((record) => <article className="record-row" key={record.id}><span>{record.completedAt}</span><div><strong>{record.name}</strong><p>{record.issuer}</p></div></article>)}</section>}
    </div>
  );
}
