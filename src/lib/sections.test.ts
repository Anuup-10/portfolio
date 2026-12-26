import { describe, expect, it } from 'vitest';
import { portfolio } from '../content/portfolio';
import type { PortfolioContent } from '../content/types';
import { getNodeSections, getSections } from './sections';

describe('section numbering', () => {
  it('numbers the eight default sections 01–08 when certifications are empty', () => {
    const sections = getSections(portfolio);
    expect(sections.map((s) => s.id)).toEqual([
      'identity',
      'intelligence',
      'investigations',
      'response',
      'projects',
      'journey',
      'education',
      'contact',
    ]);
    expect(sections.map((s) => s.number)).toEqual(['01', '02', '03', '04', '05', '06', '07', '08']);
  });

  it('reveals Certifications as 08 and shifts Contact to 09 once a certification exists', () => {
    const withCert: PortfolioContent = {
      ...portfolio,
      certifications: [
        { id: 'sample-cert', name: 'Sample certification', issuer: 'Sample issuer', year: '2026', url: null },
      ],
    };
    const sections = getSections(withCert);
    expect(sections).toHaveLength(9);
    expect(sections.find((s) => s.id === 'certifications')?.number).toBe('08');
    expect(sections.find((s) => s.id === 'contact')?.number).toBe('09');
  });

  it('exposes seven hero sculpture nodes without education or certifications', () => {
    const nodes = getNodeSections(portfolio);
    expect(nodes.map((n) => n.nodeLabel)).toEqual([
      'Identity',
      'Intelligence',
      'Investigations',
      'Response',
      'Projects',
      'Journey',
      'Contact',
    ]);
  });
});
