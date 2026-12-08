import type { ProfileData } from "../types/content";

/** Replace pending values only after the profile owner verifies them. */
export const profile: ProfileData = {
  name: "Profile pending verification",
  title: "Professional profile pending verification",
  summary:
    "A security-minded professional profile is being prepared. Verified experience, projects, and technical focus areas will be published here as they become available.",
  availability: "Availability to be confirmed",
  location: "Location to be confirmed",
  languages: ["Language information pending verification"],
  targetRoles: [],
  links: [
    { label: "GitHub", href: "", kind: "github", state: "pending" },
    { label: "LinkedIn", href: "", kind: "linkedin", state: "pending" },
    { label: "Email", href: "", kind: "email", state: "pending" },
  ],
  state: "pending",
};
