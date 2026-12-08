import type { ContactRecord } from "../types/content";

/** Keep contact values empty until the owner approves each public address or URL. */
export const contactRecords: ContactRecord[] = [
  { label: "Email", value: "", href: "", kind: "email", state: "pending" },
  { label: "GitHub", value: "", href: "", kind: "github", state: "pending" },
  { label: "LinkedIn", value: "", href: "", kind: "linkedin", state: "pending" },
];
