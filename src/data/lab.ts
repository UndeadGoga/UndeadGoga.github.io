export type LabRecord = {
  id: string;
  title: string;
  type: "authorized-lab" | "ctf" | "defensive-experiment" | "devsecops-experiment";
  summary: string;
  state: "verified" | "pending";
  technologies: string[];
};

/** Publish only authorized labs, defensive experiments, and reviewed write-ups. */
export const labRecords: LabRecord[] = [];
