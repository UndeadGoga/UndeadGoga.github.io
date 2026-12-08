import type { SkillGroup } from "../types/content";

/** Keep domain and technology claims pending until they are confirmed by the profile owner. */
export const skillGroups: SkillGroup[] = [
  { id: "linux", label: "Linux — pending verification", description: "This skill domain will be published after owner review.", state: "pending", technologies: [] },
  { id: "networking", label: "Networking — pending verification", description: "This skill domain will be published after owner review.", state: "pending", technologies: [] },
  { id: "programming", label: "Programming — pending verification", description: "This skill domain will be published after owner review.", state: "pending", technologies: [] },
  { id: "scripting", label: "Scripting — pending verification", description: "This skill domain will be published after owner review.", state: "pending", technologies: [] },
  { id: "git", label: "Git — pending verification", description: "This skill domain will be published after owner review.", state: "pending", technologies: [] },
  { id: "cicd", label: "CI/CD — pending verification", description: "This skill domain will be published after owner review.", state: "pending", technologies: [] },
  { id: "containers", label: "Containers — pending verification", description: "This skill domain will be published after owner review.", state: "pending", technologies: [] },
  { id: "kubernetes", label: "Kubernetes — pending verification", description: "This skill domain will be published after owner review.", state: "pending", technologies: [] },
  { id: "cloud", label: "Cloud Infrastructure — pending verification", description: "This skill domain will be published after owner review.", state: "pending", technologies: [] },
  { id: "iac", label: "Infrastructure as Code — pending verification", description: "This skill domain will be published after owner review.", state: "pending", technologies: [] },
  { id: "appsec", label: "Application Security — pending verification", description: "This skill domain will be published after owner review.", state: "pending", technologies: [] },
  { id: "vulnerability-management", label: "Vulnerability Management — pending verification", description: "This skill domain will be published after owner review.", state: "pending", technologies: [] },
  { id: "monitoring", label: "Security Monitoring — pending verification", description: "This skill domain will be published after owner review.", state: "pending", technologies: [] },
  { id: "automation", label: "Security Automation — pending verification", description: "This skill domain will be published after owner review.", state: "pending", technologies: [] },
];
