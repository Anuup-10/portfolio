/**
 * Content model for ANUP.EXE.
 * Everything visible on the site is driven by `src/content/portfolio.ts`
 * through these types. Components never hard-code personal facts.
 */

export type SectionId =
  | 'identity'
  | 'intelligence'
  | 'investigations'
  | 'response'
  | 'projects'
  | 'journey'
  | 'education'
  | 'certifications'
  | 'contact';

/** How much practical exposure the owner has with a technology. */
export type Exposure = 'hands-on' | 'familiar';

export interface Owner {
  name: string;
  alias: string;
  tagline: string;
  /** Hero headline, rendered as two lines. */
  headlineLead: string;
  headlineAccent: string;
  intro: string;
  role: string;
  location: string;
  status: {
    /** Only shown when this is explicitly set to true by the owner. */
    openToOpportunities: boolean;
    label: string;
  };
}

export interface IdentityContent {
  label: string;
  heading: string;
  paragraphs: string[];
  interests: string[];
  philosophy: string;
  direction: string[];
}

export interface TechItem {
  id: string;
  name: string;
  exposure: Exposure;
  summary: string;
  /** Where the exposure came from — practice, coursework, a project. Never claim more than the owner supplied. */
  context: string;
}

export interface CapabilityCluster {
  id: string;
  name: string;
  /** One-line framing of the discipline. */
  blurb: string;
  items: TechItem[];
}

export interface DossierPart {
  label: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface DetectionSnippet {
  caption: string;
  language: 'xml' | 'text' | 'json' | 'kql' | 'suricata';
  code: string;
}

export interface CaseStudy {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  discipline: string;
  summary: string;
  tags: string[];
  /** Sample artefacts shown inside the dossier — all illustrative. */
  samples: DetectionSnippet[];
  /** The ten-part dossier, in fixed order. */
  parts: {
    overview: DossierPart;
    problem: DossierPart;
    context: DossierPart;
    methodology: DossierPart;
    technologies: DossierPart;
    detectionLogic: DossierPart;
    analysis: DossierPart;
    findings: DossierPart;
    resolution: DossierPart;
    lessons: DossierPart;
  };
}

export type ProjectKind = 'fyp' | 'practice' | 'web' | 'future';

export interface Project {
  id: string;
  title: string;
  kicker: string;
  description: string;
  objective: string;
  stack: string[];
  highlights: string[];
  kind: ProjectKind;
  status: string;
  repoUrl: string | null;
  demoUrl: string | null;
  /** Art direction for the generated illustration. */
  art: 'network' | 'shield' | 'queue' | 'compass' | 'horizon';
  /** Sample artefacts shown as expandable / illustrative illustrations. */
  snippets?: { caption: string; lines: string[] }[];
}

export interface TimelineItem {
  id: string;
  title: string;
  detail: string;
  /** Free-form period label. Leave null and the UI shows "Period not stated". */
  period: string | null;
  status: 'ongoing' | 'in-progress' | 'earlier';
  tags: string[];
}

/** One phase of the incident-response lifecycle. */
export interface ResponsePhase {
  id: string;
  name: string;
  summary: string;
  /** Concrete first-person actions taken during the phase. */
  actions: string[];
  /** The artefact the phase produces. */
  output: string;
}

export interface ResponseContent {
  label: string;
  heading: string;
  intro: string;
  note: string;
  phases: ResponsePhase[];
  principles: string[];
}

export interface EducationContent {
  institution: string;
  degree: string;
  specialization: string;
  location: string;
  note: string;
  focusAreas: string[];
}

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  year: string;
  url: string | null;
}

export interface ContactContent {
  email: string | null;
  linkedin: string | null;
  github: string;
  location: string;
  note: string;
}

export interface PortfolioContent {
  owner: Owner;
  identity: IdentityContent;
  capabilities: CapabilityCluster[];
  cases: CaseStudy[];
  response: ResponseContent;
  projects: Project[];
  journey: TimelineItem[];
  education: EducationContent;
  certifications: Certification[];
  contact: ContactContent;
  /** True when the contact form has a real endpoint; otherwise the form is honest about not sending. */
  contactEndpoint: string | null;
}
