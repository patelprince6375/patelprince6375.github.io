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
  availability: string;
  education: { degree: string; institution: string; graduation: string }[];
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
  role: string;
  organisation: string;
  location: string;
  /** Year and month, such as 2024-07. */
  start: string;
  /** Null for a current role. */
  end: string | null;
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

export interface Product {
  slug: string;
  title: string;
  summary: string;
  /** Main technologies, without versions. */
  technologies: string[];
  status: 'Live' | 'In Development';
  links: { label: string; url: string }[];
  /** Only products with a case study get their own page. */
  caseStudy?: {
    problem: string;
    features: { name: string; detail: string }[];
    considerations: string[];
    diagram: Diagram;
  };
}

export interface ClientProject {
  /** Empty until confirmed. */
  technologies: string[];
  title: string;
  summary: string;
}

export interface Automation {
  title: string;
  technologies: string[];
  diagram: Diagram;
}
