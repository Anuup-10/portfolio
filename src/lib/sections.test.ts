import { describe, expect, it } from 'vitest';
import { portfolio } from '../content/portfolio';
import type { PortfolioContent } from '../content/types';
import { getNodeSections, getSections } from './sections';

describe('section numbering', () => {
  it('numbers the seven default sections 01–07 when certifications are empty', () => {
    const sections = getSections(portfolio);
    expect(sections.map((s) => s.id)).toEqual([
      'identity',
      'intelligence',
      'investigations',
      'projects',
      'journey',
      'education',
      'contact',
    ]);
    expect(sections.map((s) => s.number)).toEqual(['01', '02', '03', '04', '05', '06', '07']);
  });

  it('reveals Certifications as 07 and shifts Contact to 08 once a certification exists', () => {
    const withCert: PortfolioContent = {
      ...portfolio,
      certifications: [
        { id: 'sample-cert', name: 'Sample certification', issuer: 'Sample issuer', year: '2026', url: null },
      ],
    };
    const sections = getSections(withCert);
    expect(sections).toHaveLength(8);
    expect(sections.find((s) => s.id === 'certifications')?.number).toBe('07');
    expect(sections.find((s) => s.id === 'contact')?.number).toBe('08');
  });

  it('exposes six hero sculpture nodes without education or certifications', () => {
    const nodes = getNodeSections(portfolio);
    expect(nodes.map((n) => n.nodeLabel)).toEqual([
      'Identity',
      'Intelligence',
      'Investigations',
      'Projects',
      'Journey',
      'Contact',
    ]);
  });
});
