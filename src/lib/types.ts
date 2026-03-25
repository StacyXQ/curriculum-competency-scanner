export interface Standard {
  code: string;
  statement: string;
  jurisdiction?: string;
  framework?: string;
  uuid?: string;
}

export interface PerformanceLevel {
  level: number;
  levelName: string;
  description: string;
}

export interface SupportingEvidence {
  reference: string;
  description: string;
  connection: string;
}

export interface RelatedCompetency {
  name: string;
  competency_id?: string;
  reason?: string;
}

export interface ComponentSkill {
  id: string;
  name: string;
  content: string;
  shortDescription: string;
}

export interface ScanResult {
  top_competency: string;
  competency_id?: string;
  competency_definition?: string;
  domain?: string;
  rationale: string;
  why_it_matters?: string;
  how_it_deepens?: string;
  what_it_looks_like?: string;
  supporting_evidence: SupportingEvidence[];
  related_competencies: (RelatedCompetency | string)[];
  component_skills?: ComponentSkill[];
  performance_levels?: PerformanceLevel[];
}

export type AppStep = "standards" | "units" | "scanning" | "results";
