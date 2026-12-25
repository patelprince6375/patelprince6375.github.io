export interface Profile {
  name: string;
  shortName: string;
  title: string;
  focus: string[];
  introduction: string;
  about: string[];
  experience: string;
  location: string;
  countryCode: string;
  education: { degree: string; institution: string; graduation: string };
  email: string;
  githubUsername: string;
  githubUrl: string;
  linkedinUrl: string;
}

export interface SkillGroup {
  name: string;
  summary: string;
  skills: string[];
}

export interface ExperienceEntry {
  organisation: string;
  /** Only set when the owner has supplied it. */
  engagement?: string;
  summary: string;
  work: string[];
}

export interface DiagramNode {
  id: string;
  label: string;
  detail?: string;
  col: number;
  row: number;
  kind?: 'external' | 'service' | 'store';
}

export interface DiagramEdge {
  from: string;
  to: string;
  label?: string;
  /** Asynchronous edges are drawn dashed. */
  async?: boolean;
  /** Which way an edge leaves when it must turn a corner. Defaults to horizontal. */
  leave?: 'horizontal' | 'vertical';
}

export interface Diagram {
  title: string;
  description: string;
  nodes: DiagramNode[];
  edges: DiagramEdge[];
}

export type ProjectStatus = 'Planned' | 'In Development' | 'Completed';

export interface Project {
  slug: string;
  title: string;
  summary: string;
  status: ProjectStatus;
  /** Set only after the repository has been created and published. */
  repositoryUrl: string | null;
  technologies: string[];
  purpose: string;
  features: { name: string; detail: string }[];
  diagram: Diagram;
  relatedCaseStudies: string[];
}

export interface CaseStudy {
  slug: string;
  title: string;
  summary: string;
  topics: string[];
  problem: string[];
  requirements: string[];
  architecture: string[];
  diagram: Diagram;
  decisions: { choice: string; reason: string }[];
  example: { caption: string; language: string; code: string };
  security: string[];
  testing: string[];
  tradeoffs: string[];
}
