export type InfrastructureRecord = {
  id: string;
  title: string;
  description: string;
  diagramType: "pipeline" | "network" | "containers" | "threat-model";
  state: "verified" | "pending";
};

/** Add diagrams only for projects that are approved for public disclosure. */
export const infrastructureRecords: InfrastructureRecord[] = [];
