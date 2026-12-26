import { describe, expect, it } from 'vitest';
import { ILLUSTRATIVE_DISCLAIMER, portfolio } from './portfolio';
import type { DossierPart } from './types';

const DOSSIER_KEYS = [
  'overview',
  'problem',
  'context',
  'methodology',
  'technologies',
  'detectionLogic',
  'analysis',
  'findings',
  'resolution',
  'lessons',
] as const;

const DOC_IPV4 = /^(192\.0\.2|198\.51\.100|203\.0\.113)\.\d{1,3}$/;
const IPV4_RE = /\b\d{1,3}(?:\.\d{1,3}){3}\b/g;
const ALLOWED_REPOS = new Set([
  'https://github.com/Anuup-10',
  'https://github.com/Anuup-10/artex-target',
  'https://github.com/Anuup-10/artex-defence',
]);

function collectStrings(value: unknown, out: string[] = []): string[] {
  if (typeof value === 'string') out.push(value);
  else if (Array.isArray(value)) value.forEach((v) => collectStrings(v, out));
  else if (value && typeof value === 'object') Object.values(value).forEach((v) => collectStrings(v, out));
  return out;
}

const ALL_TEXT = collectStrings(portfolio).join('\n');

describe('portfolio content integrity', () => {
  it('describes the owner with only supplied facts', () => {
    expect(portfolio.owner.name).toBe('Anup Bhandari');
    expect(portfolio.owner.alias).toBe('ANUP.EXE');
    expect(portfolio.owner.location).toBe('Nepal');
    expect(portfolio.owner.headlineLead.toLowerCase()).toContain('explore the space between');
    expect(portfolio.owner.headlineAccent.toLowerCase()).toContain('signal & threat');
    expect(portfolio.owner.status.openToOpportunities).toBe(false);
    expect(portfolio.education.institution).toBe('Texas College of Management & IT');
    expect(portfolio.education.degree).toContain('Computer Science');
    expect(portfolio.education.specialization).toContain('Cyber Security');
  });

  it('ships no certifications by default so the section stays hidden', () => {
    expect(portfolio.certifications).toEqual([]);
  });

  it('only publishes the real GitHub account and the two real ARTEX repositories', () => {
    expect(portfolio.contact.github).toBe('https://github.com/Anuup-10');
    expect(portfolio.contact.email).toBeNull();
    expect(portfolio.contact.linkedin).toBeNull();

    for (const project of portfolio.projects) {
      if (project.repoUrl !== null) expect(ALLOWED_REPOS.has(project.repoUrl)).toBe(true);
      expect(project.demoUrl === null || ALLOWED_REPOS.has(project.demoUrl)).toBe(true);
    }
    const realRepos = portfolio.projects.filter((p) => p.repoUrl !== null).map((p) => p.repoUrl);
    expect(realRepos.sort()).toEqual([
      'https://github.com/Anuup-10/artex-defence',
      'https://github.com/Anuup-10/artex-target',
    ]);
  });

  it('keeps capability ids unique and every tech item fully described', () => {
    const clusterIds = portfolio.capabilities.map((c) => c.id);
    expect(new Set(clusterIds).size).toBe(clusterIds.length);
    const techIds = portfolio.capabilities.flatMap((c) => c.items.map((t) => t.id));
    expect(new Set(techIds).size).toBe(techIds.length);
    for (const cluster of portfolio.capabilities) {
      expect(cluster.items.length).toBeGreaterThan(0);
      for (const item of cluster.items) {
        expect(['hands-on', 'familiar']).toContain(item.exposure);
        expect(item.summary.trim().length).toBeGreaterThan(10);
        expect(item.context.trim().length).toBeGreaterThan(10);
      }
    }
  });

  it('has seven uniquely coded investigation dossiers, each with all ten parts filled in', () => {
    expect(portfolio.cases).toHaveLength(7);
    expect(portfolio.cases.map((c) => c.code)).toEqual([
      'CASE 001',
      'CASE 002',
      'CASE 003',
      'CASE 004',
      'CASE 005',
      'CASE 006',
      'CASE 007',
    ]);
    const ids = portfolio.cases.map((c) => c.id);
    expect(new Set(ids).size).toBe(ids.length);

    for (const study of portfolio.cases) {
      expect(Object.keys(study.parts).sort()).toEqual([...DOSSIER_KEYS].sort());
      for (const key of DOSSIER_KEYS) {
        const part: DossierPart = study.parts[key];
        expect(part.label.trim().length).toBeGreaterThan(0);
        expect(part.paragraphs.length).toBeGreaterThan(0);
        for (const paragraph of part.paragraphs) expect(paragraph.trim().length).toBeGreaterThan(20);
      }
      expect(study.samples.length).toBeGreaterThan(0);
      for (const sample of study.samples) {
        expect(sample.caption.trim().length).toBeGreaterThan(0);
        expect(sample.code.trim().length).toBeGreaterThan(10);
      }
      expect(study.summary.trim().length).toBeGreaterThan(20);
      expect(study.samples.some((s) => /illustrative|sample/i.test(s.caption))).toBe(true);
    }
  });

  it('labels illustrative data and never uses a real-looking IPv4 outside documentation ranges', () => {
    expect(ILLUSTRATIVE_DISCLAIMER.toLowerCase()).toContain('illustrative');
    const ips = ALL_TEXT.match(IPV4_RE) ?? [];
    expect(ips.length).toBeGreaterThan(0);
    for (const ip of ips) expect(ip, `unexpected IPv4 in content: ${ip}`).toMatch(DOC_IPV4);
  });

  it('contains no credential-shaped strings', () => {
    const patterns: RegExp[] = [
      /ghp_[A-Za-z0-9]{20,}/,
      /github_pat_[A-Za-z0-9_]{20,}/,
      /\bsk-[A-Za-z0-9]{16,}/,
      /\bAKIA[0-9A-Z]{16}\b/,
      /-----BEGIN [A-Z ]*PRIVATE KEY-----/,
    ];
    for (const re of patterns) expect(ALL_TEXT).not.toMatch(re);
  });

  it('avoids inflated claims such as expert status or skill percentages', () => {
    expect(ALL_TEXT).not.toMatch(/\bexpert\b/i);
    expect(ALL_TEXT).not.toMatch(/\b\d{1,3}\s?%\s*(proficiency|skill|expertise|mastery)/i);
  });

  it('drops semester, year-standing and WordPress-stack references everywhere', () => {
    expect(ALL_TEXT).not.toMatch(/semester|third year|final year|first year/i);
    expect(ALL_TEXT).not.toMatch(/wordpress|\bwp\b|elementor|astra|directorist|cpanel/i);
    expect('standing' in portfolio.education).toBe(false);
  });

  it('exposes Incident Response as a capability cluster in place of webdev', () => {
    const clusterIds = portfolio.capabilities.map((c) => c.id);
    expect(clusterIds).toContain('ir');
    expect(clusterIds).not.toContain('webdev');
    const ir = portfolio.capabilities.find((c) => c.id === 'ir');
    expect(ir?.name).toBe('Incident Response');
    expect(ir?.items.length).toBeGreaterThanOrEqual(5);
    const ids = ir?.items.map((i) => i.id) ?? [];
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('publishes the six incident-response phases in lifecycle order with unique ids', () => {
    const { phases } = portfolio.response;
    expect(phases).toHaveLength(6);
    expect(phases.map((p) => p.id)).toEqual([
      'preparation',
      'identification',
      'containment',
      'eradication',
      'recovery',
      'lessons-learned',
    ]);
    expect(new Set(phases.map((p) => p.id)).size).toBe(6);
    expect(phases.map((p) => p.name)).toEqual([
      'Preparation',
      'Identification',
      'Containment',
      'Eradication',
      'Recovery',
      'Lessons Learned',
    ]);
    for (const phase of phases) {
      expect(phase.summary.trim().length).toBeGreaterThan(20);
      expect(phase.actions.length).toBeGreaterThanOrEqual(2);
      expect(phase.output.trim().length).toBeGreaterThan(0);
    }
    expect(portfolio.response.principles.length).toBeGreaterThanOrEqual(3);
    expect(portfolio.response.principles.length).toBeLessThanOrEqual(5);
  });

  it('documents CASE 007 as an incident-response dossier', () => {
    const study = portfolio.cases.find((c) => c.id === 'case-007');
    expect(study).toBeDefined();
    expect(study?.code).toBe('CASE 007');
    expect(study?.discipline).toBe('Incident Response');
    expect(study?.samples.length).toBeGreaterThanOrEqual(2);
  });

  it('keeps project, journey and identity ids unique', () => {
    for (const list of [
      portfolio.projects.map((p) => p.id),
      portfolio.journey.map((j) => j.id),
      portfolio.identity.interests,
    ]) {
      expect(new Set(list).size).toBe(list.length);
    }
    for (const project of portfolio.projects) {
      expect(project.stack.length).toBeGreaterThan(0);
      expect(project.objective.trim().length).toBeGreaterThan(10);
    }
  });
});
