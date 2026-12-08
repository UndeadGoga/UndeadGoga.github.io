export type VerificationState = "verified" | "pending";

export type ProfileLink = {
  label: string;
  href: string;
  kind: "github" | "linkedin" | "email" | "other";
  state: VerificationState;
};

export type ProfileData = {
  name: string;
  title: string;
  summary: string;
  availability: string;
  location: string;
  languages: string[];
  targetRoles: string[];
  links: ProfileLink[];
  state: VerificationState;
};

export type ContentCollectionState = "verified" | "pending" | "empty";

export type SkillGroup = {
  id: string;
  label: string;
  description: string;
  state: ContentCollectionState;
  technologies: string[];
};

export type ProjectCase = {
  id: string;
  title: string;
  description: string;
  objective: string;
  status: "completed" | "active" | "planned";
  technologies: string[];
  repositoryUrl?: string;
  liveUrl?: string;
  state: VerificationState;
};

export type ExperienceRecord = {
  id: string;
  organization: string;
  role: string;
  period: string;
  summary: string;
  state: VerificationState;
};

export type EducationRecord = {
  id: string;
  institution: string;
  program: string;
  period: string;
  state: VerificationState;
};

export type CertificationRecord = {
  id: string;
  name: string;
  issuer: string;
  completedAt: string;
  credentialUrl?: string;
  state: VerificationState;
};

export type ContactRecord = {
  label: string;
  value: string;
  href: string;
  kind: "email" | "github" | "linkedin" | "other";
  state: VerificationState;
};
