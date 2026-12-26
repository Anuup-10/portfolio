import type { PortfolioContent, SectionId } from '../content/types';

export interface SectionEntry {
  id: SectionId;
  /** Two-digit chapter number, computed from the visible sections so hiding one renumbers the rest. */
  number: string;
  /** Short mono label used in navigation, e.g. "Identity". */
  label: string;
  /** Section headline, e.g. "Behind the signal". */
  heading: string;
  /** Node name in the hero sculpture — only sections with a node appear in the sculpture. */
  nodeLabel: string | null;
}

interface SectionDef {
  id: SectionId;
  label: string;
  heading: string;
  nodeLabel: string | null;
}

/** Fixed editorial order. Certifications is filtered out when there are none. */
const SECTION_DEFS: SectionDef[] = [
  { id: 'identity', label: 'Identity', heading: 'Behind the signal', nodeLabel: 'Identity' },
  { id: 'intelligence', label: 'Intelligence', heading: 'My technical ecosystem', nodeLabel: 'Intelligence' },
  { id: 'investigations', label: 'Investigations', heading: 'Under the surface', nodeLabel: 'Investigations' },
  { id: 'response', label: 'Incident Response', heading: 'From alert to lessons learned', nodeLabel: 'Response' },
  { id: 'projects', label: 'Projects', heading: 'Things I have built and explored', nodeLabel: 'Projects' },
  { id: 'journey', label: 'Journey', heading: 'The making of a security mindset', nodeLabel: 'Journey' },
  { id: 'education', label: 'Education', heading: 'Academic foundation', nodeLabel: null },
  { id: 'certifications', label: 'Certifications', heading: 'Verified knowledge', nodeLabel: null },
  { id: 'contact', label: 'Contact', heading: "Let's connect", nodeLabel: 'Contact' },
];

/**
 * Returns the visible sections with dynamically computed chapter numbers.
 * Certifications is hidden while `content.certifications` is empty, and every
 * later section shifts up by one number.
 */
export function getSections(content: PortfolioContent): SectionEntry[] {
  return SECTION_DEFS.filter(
    (def) => def.id !== 'certifications' || content.certifications.length > 0,
  ).map((def, index) => ({
    ...def,
    number: String(index + 1).padStart(2, '0'),
  }));
}

export function getNodeSections(content: PortfolioContent): SectionEntry[] {
  return getSections(content).filter((s): s is SectionEntry & { nodeLabel: string } => s.nodeLabel !== null);
}
