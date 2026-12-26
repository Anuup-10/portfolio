import { useMemo, useState } from 'react';
import { ArrowUpRight, ChevronDown, Github, Globe } from 'lucide-react';
import { Reveal } from '../ui/Reveal';
import { SectionShell } from '../ui/SectionShell';
import { ProjectArt } from './ProjectArt';
import type { PortfolioContent, Project, ProjectKind } from '../../content/types';
import type { SectionEntry } from '../../lib/sections';

interface ProjectsSectionProps {
  section: SectionEntry;
  content: PortfolioContent;
}

const FILTERS: { id: 'all' | ProjectKind; label: string }[] = [
  { id: 'all', label: 'All work' },
  { id: 'fyp', label: 'Capstone build' },
  { id: 'practice', label: 'Practice & lab' },
  { id: 'web', label: 'Web development' },
  { id: 'future', label: 'Future' },
];

function kindLabel(kind: ProjectKind): string {
  switch (kind) {
    case 'fyp':
      return 'Capstone build';
    case 'web':
      return 'Web platform';
    case 'practice':
      return 'Practice & lab';
    default:
      return 'Next build';
  }
}

function isInProgress(project: Project): boolean {
  return project.status.trim().toLowerCase() === 'in progress';
}

/**
 * Ledger of project plates. Each plate pairs a schematic `ProjectArt` panel with
 * a ruled record: kicker, title, summary, objective, stack chips, highlights,
 * optional artefacts and only real outbound links.
 */
export function ProjectsSection({ section, content }: ProjectsSectionProps) {
  const [filter, setFilter] = useState<'all' | ProjectKind>('all');
  const visible = useMemo(
    () => (filter === 'all' ? content.projects : content.projects.filter((p) => p.kind === filter)),
    [filter, content.projects],
  );

  return (
    <SectionShell section={section} tone="paper" lede="Selected builds, practice work, and what comes next.">
      <div className="mb-14 flex flex-wrap gap-2" role="group" aria-label="Filter projects">
        {FILTERS.map((f) => {
          const active = filter === f.id;
          return (
            <button
              key={f.id}
              type="button"
              onClick={() => setFilter(f.id)}
              aria-pressed={active}
              className={`rounded-[2px] border px-3.5 py-2 font-mono text-[var(--step--2)] uppercase tracking-[0.12em] transition-colors ${
                active
                  ? 'border-[var(--ink)] bg-[var(--ink)] text-[var(--paper)]'
                  : 'border-[var(--paper-line-strong)] text-[var(--text-soft)] hover:border-[var(--ink)] hover:text-[var(--text)]'
              }`}
            >
              {f.label}
            </button>
          );
        })}
      </div>

      <div className="space-y-16 sm:space-y-20">
        {visible.map((project, index) => {
          const flip = index % 2 === 1;
          return (
            <Reveal key={project.id}>
              <article
                id={`project-${project.id}`}
                className="fiche"
              >
                <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
                <div className={`lg:col-span-5 ${flip ? 'lg:order-2 lg:col-start-8' : ''}`}>
                  <div className="border border-[var(--paper-line-strong)] bg-[var(--paper-deep)] p-5 sm:p-7">
                    <ProjectArt
                      kind={project.art}
                      className="h-auto w-full text-[var(--ink)]"
                    />
                    <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--paper-line-strong)] pt-4">
                      <span className="font-mono text-[var(--step--2)] uppercase tracking-[0.14em] text-[var(--text-soft)]">
                        {kindLabel(project.kind)}
                      </span>
                      {isInProgress(project) ? (
                        <span className="stamp stamp--amber">{project.status}</span>
                      ) : (
                        <span className="font-mono text-[var(--step--2)] uppercase tracking-[0.14em] text-[var(--text-faint)]">
                          {project.status}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <div className={`min-w-0 lg:col-span-7 ${flip ? 'lg:order-1' : ''}`}>
                  <p className="font-mono text-[var(--step--1)] uppercase tracking-[0.14em] text-[var(--vermilion-text)]">
                    {project.kicker}
                  </p>
                  <h3 className="mt-3 font-display text-[clamp(2rem,3.6vw,3.2rem)] leading-[1.02] text-[var(--text)]">
                    {project.title}
                  </h3>
                  <p className="mt-5 max-w-2xl text-[0.975rem] leading-[1.75] text-[var(--text)]">
                    {project.description}
                  </p>

                  <div className="mt-7 grid gap-6 border-t border-[var(--paper-line-strong)] pt-6 sm:grid-cols-2">
                    <div>
                      <h4 className="font-mono text-[var(--step--2)] uppercase tracking-[0.14em] text-[var(--text-soft)]">
                        Objective
                      </h4>
                      <p className="mt-2 text-sm leading-[1.7] text-[var(--text-soft)]">
                        {project.objective}
                      </p>
                    </div>
                    <div>
                      <h4 className="font-mono text-[var(--step--2)] uppercase tracking-[0.14em] text-[var(--text-soft)]">
                        Technology stack
                      </h4>
                      <ul className="mt-3 flex flex-wrap gap-2" role="list">
                        {project.stack.map((tech) => (
                          <li key={tech} className="chip">
                            {tech}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {project.highlights.length > 0 && (
                    <ul className="mt-6 space-y-2.5" role="list">
                      {project.highlights.map((highlight, i) => (
                        <li
                          key={i}
                          className="flex gap-3 text-sm leading-[1.7] text-[var(--text)]"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-[0.58em] h-1.5 w-1.5 shrink-0 bg-[var(--teal)]"
                          />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {project.snippets && project.snippets.length > 0 && (
                    <div className="mt-7 space-y-3">
                      {project.snippets.map((snippet, i) => (
                        <details key={i} className="group border border-[var(--paper-line-strong)]">
                          <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-4 py-3 font-mono text-[var(--step--2)] uppercase tracking-[0.12em] text-[var(--text-soft)] transition-colors hover:text-[var(--text)] [&::-webkit-details-marker]:hidden">
                            <span>{snippet.caption}</span>
                            <ChevronDown
                              aria-hidden="true"
                              className="h-3.5 w-3.5 shrink-0 transition-transform group-open:rotate-180"
                            />
                          </summary>
                          <pre className="thin-scrollbar overflow-x-auto border-t border-[var(--paper-line-strong)] bg-[var(--ink)] p-4 font-mono text-[var(--step--1)] leading-[1.7] text-[var(--text-invert)]">
                            <code>{snippet.lines.join('\n')}</code>
                          </pre>
                        </details>
                      ))}
                    </div>
                  )}

                  <div className="mt-8 flex flex-wrap items-center gap-3">
                    {project.repoUrl && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn--signal"
                      >
                        <Github aria-hidden="true" className="h-4 w-4" />
                        View repository
                        <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                        <span className="sr-only"> (opens in a new tab)</span>
                      </a>
                    )}
                    {project.demoUrl && (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn--ghost"
                      >
                        <Globe aria-hidden="true" className="h-4 w-4" />
                        Live demo
                        <span className="sr-only"> (opens in a new tab)</span>
                      </a>
                    )}
                    {!project.repoUrl && (
                      <span className="chip text-[var(--text-faint)]">
                        {project.kind === 'future' ? 'Not started' : 'Repository link pending'}
                      </span>
                    )}
                    {!project.demoUrl && project.kind !== 'future' && (
                      <span className="chip text-[var(--text-faint)]">Live URL pending</span>
                    )}
                  </div>
                </div>
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>
    </SectionShell>
  );
}
