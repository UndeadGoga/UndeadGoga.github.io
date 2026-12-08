import { Check, Clipboard, ContactRound, ExternalLink, Mail } from "lucide-react";
import { useState } from "react";
import { EmptyState } from "../components/EmptyState";
import { contactRecords } from "../data/contacts";
import { isSafeExternalUrl } from "../utils/links";

export function Communications() {
  const [copied, setCopied] = useState(false);
  const availableContacts = contactRecords.filter((contact) => contact.state === "verified" && contact.href);

  const copyEmail = async () => {
    const email = availableContacts.find((contact) => contact.kind === "email");
    if (!email || !navigator.clipboard) return;

    try {
      await navigator.clipboard.writeText(email.value);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="application-view">
      <header className="application-header">
        <div>
          <p className="section-label">PROFESSIONAL CHANNELS / PUBLIC ONLY</p>
          <h2><ContactRound size={21} aria-hidden="true" /> COMMUNICATIONS</h2>
          <p className="muted-copy">No backend contact form is used. Contact channels will be direct, verified links.</p>
        </div>
      </header>
      {availableContacts.length === 0 ? (
        <EmptyState label="Contact channels pending" detail="Add approved email, GitHub, LinkedIn, or other professional links in src/data/contacts.ts." />
      ) : (
        <div className="contact-list">
          {availableContacts.map((contact) => {
            const isEmail = contact.kind === "email";
            const safe = isSafeExternalUrl(contact.href, isEmail ? "email" : "url");
            if (!safe) return null;
            return <article className="contact-row" key={contact.label}><span className="contact-icon">{isEmail ? <Mail size={17} aria-hidden="true" /> : <ExternalLink size={17} aria-hidden="true" />}</span><div><strong>{contact.label}</strong><p>{contact.value}</p></div><a className="icon-link" href={contact.href} target={isEmail ? undefined : "_blank"} rel={isEmail ? undefined : "noopener noreferrer"} aria-label={`Open ${contact.label}`}><ExternalLink size={15} aria-hidden="true" /></a></article>;
          })}
        </div>
      )}
      <button type="button" className="button button--secondary copy-button" onClick={copyEmail} disabled={!availableContacts.some((contact) => contact.kind === "email")}><Clipboard size={15} aria-hidden="true" /> {copied ? <><Check size={14} aria-hidden="true" /> Copied</> : "Copy email address"}</button>
    </div>
  );
}
