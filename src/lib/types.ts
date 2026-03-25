export interface Standard {
  code: string;
  statement: string;
  jurisdiction?: string;
  framework?: string;
  uuid?: string;
}

export interface ScanResult {
  top_competency: string;
  competency_id?: string;
  domain?: string;
  rationale: string;
  supporting_evidence: string[];
  related_competencies: string[];
}

export type AppStep = "standards" | "units" | "scanning" | "results";
