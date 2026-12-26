import { useMemo, useState } from 'react';
import { ArrowUpRight, Github, Globe } from 'lucide-react';
import { Reveal } from '../ui/Reveal';
import { SectionShell } from '../ui/SectionShell';
import { ProjectArt } from './ProjectArt';
import type { PortfolioContent, ProjectKind } from '../../content/types';
import type { SectionEntry } from '../../lib/sections';

interface ProjectsSectionProps {
  section: SectionEntry;
  content: PortfolioContent;
}

const FILTERS: { id: 'all' | ProjectKind; label: string }[] = [
  { id: 'all', label: 'All work' },
  { id: 'fyp', label: 'Final year project' },
  { id: 'practice', label: 'Practice & lab' },
  { id: 'web', label: 'Web development' },
  { id: 'future', label: 'Future' },
];

export function ProjectsSection({ section, content }: ProjectsSectionProps) {
  const [filter, setFilter] = useState<'all' | ProjectKind>('all');
  const visible = useMemo(
    () => (filter === 'all' ? content.projects : content.projects.filter((p) => p.kind === filter)),
    [filter, content.projects],
  );

  return (
    <SectionShell section={section} lede="Selected builds, practice work, and what comes next.">
      <div className="mb-14 flex flex-wrap gap-2.5" role="group" aria-label="Filter projects">
        {FILTERS.map((f) => {
          const active = filter === f.id;
          return (
            <button
              key={f.id}
              type="button"
              onClick={() => setFilter(f.id)}
              aria-pressed={active}
              className={`rounded-full border px-4 py-2 text-sm transition-colors ${
                active
                  ? 'border-mint bg-mint text-obsidian'
                  : 'border-[var(--hairline-strong)] text-ash hover:border-mint/60 hover:text-chalk'
              }`}
            >
              {f.label}
            </button>
          );
        })}
      </div>

      <div className="space-y-24 sm:space-y-28">
        {visible.map((project, index) => {
          const flip = index % 2 === 1;
          return (
            <Reveal key={project.id}>
              <article id={`project-${project.id}`} className="hairline-t grid gap-8 pt-8 lg:grid-cols-12 lg:gap-10">
                <div
                  className={`lg:col-span-5 ${flip ? 'lg:order-2 lg:col-start-8' : ''}`}
                >
                  <div className="surface relative overflow-hidden p-6 sm:p-8">
                    <div className="absolute inset-0 blueprint-fine opacity-40" aria-hidden="true" />
                    <ProjectArt kind={project.art} className="relative h-auto w-full text-mint" />
                    <div className="relative mt-6 flex items-center justify-between gap-4 font-mono text-[0.62rem] uppercase tracking-[0.18em] text-ash/70">
                      <span>{project.kind === 'fyp' ? 'Final year project' : project.kind === 'web' ? 'Web platform' : project.kind === 'practice' ? 'Practice & lab' : 'Next build'}</span>
                      <span className="text-mint/90">{project.status}</span>
                    </div>
                  </div>
                </div>

                <div className={`lg:col-span-7 ${flip ? 'lg:order-1' : ''}`}>
                  <p className="eyebrow text-mint">{project.kicker}</p>
                  <h3 className="mt-3 font-display text-[clamp(2rem,3.6vw,3.2rem)] leading-[1.02] text-chalk">
                    {project.title}
                  </h3>
                  <p className="mt-5 max-w-2xl text-base leading-relaxed text-chalk/90">{project.description}</p>

                  <div className="hairline-t mt-7 grid gap-6 pt-6 sm:grid-cols-2">
                    <div>
                      <h4 className="eyebrow text-ash/70">Objective</h4>
                      <p className="mt-2 text-sm leading-relaxed text-ash">{project.objective}</p>
                    </div>
                    <div>
                      <h4 className="eyebrow text-ash/70">Technology stack</h4>
                      <ul className="mt-2 flex flex-wrap gap-1.5" role="list">
                        {project.stack.map((tech) => (
                          <li key={tech} className="chip">
                            {tech}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {project.highlights.length > 0 && (
                    <ul className="mt-6 space-y-2" role="list">
                      {project.highlights.map((highlight, i) => (
                        <li key={i} className="flex gap-3 text-sm leading-relaxed text-chalk/85">
                          <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rounded-full bg-ice" />
                          {highlight}
                        </li>
                      ))}
                    </ul>
                  )}

                  {project.snippets && project.snippets.length > 0 && (
                    <div className="mt-6 space-y-3">
                      {project.snippets.map((snippet, i) => (
                        <details key={i} className="group rounded-xl border border-[var(--hairline-strong)] bg-obsidian/60">
                          <summary className="cursor-pointer list-none px-4 py-3 font-mono text-xs uppercase tracking-[0.14em] text-chalk/80 transition-colors hover:text-mint">
                            {snippet.caption}
                          </summary>
                          <pre className="thin-scrollbar overflow-x-auto border-t border-[var(--hairline)] p-4 font-mono text-[0.76rem] leading-relaxed text-chalk/85">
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
                        className="btn-primary"
                      >
                        <Github aria-hidden="true" className="h-4 w-4" />
                        View repository
                        <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                      </a>
                    )}
                    {project.demoUrl && (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-secondary"
                      >
                        <Globe aria-hidden="true" className="h-4 w-4" />
                        Live demo
                        <span className="sr-only"> (opens in a new tab)</span>
                      </a>
                    )}
                    {!project.repoUrl && (
                      <span className="rounded-full border border-dashed border-[var(--hairline-strong)] px-4 py-2 font-mono text-[0.65rem] uppercase tracking-[0.14em] text-ash/70">
                        {project.kind === 'future' ? 'Not started' : 'Repository link pending'}
                      </span>
                    )}
                    {!project.demoUrl && project.kind !== 'future' && (
                      <span className="rounded-full border border-dashed border-[var(--hairline-strong)] px-4 py-2 font-mono text-[0.65rem] uppercase tracking-[0.14em] text-ash/70">
                        Live URL pending
                      </span>
                    )}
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
