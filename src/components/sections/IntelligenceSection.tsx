import { useMemo, useState } from 'react';
import { CircuitBoard, CircleDot, Layers } from 'lucide-react';
import { Reveal } from '../ui/Reveal';
import { SectionShell } from '../ui/SectionShell';
import type { PortfolioContent, TechItem } from '../../content/types';
import type { SectionEntry } from '../../lib/sections';

interface IntelligenceSectionProps {
  section: SectionEntry;
  content: PortfolioContent;
}

const EXPOSURE_LABEL: Record<TechItem['exposure'], string> = {
  'hands-on': 'Hands-on',
  familiar: 'Familiar',
};

export function IntelligenceSection({ section, content }: IntelligenceSectionProps) {
  const { capabilities, projects } = content;
  const [clusterId, setClusterId] = useState(capabilities[0]?.id ?? '');
  const [itemId, setItemId] = useState(capabilities[0]?.items[0]?.id ?? '');

  const cluster = capabilities.find((c) => c.id === clusterId) ?? capabilities[0];
  const item = cluster?.items.find((i) => i.id === itemId) ?? cluster?.items[0];

  const relatedProjects = useMemo(() => {
    if (!item) return [];
    const needle = item.name.toLowerCase();
    return projects.filter((project) => {
      const haystack = [project.title, project.description, project.objective, ...project.stack, ...project.highlights]
        .join(' ')
        .toLowerCase();
      return project.stack.some((s) => s.toLowerCase() === needle) || haystack.includes(needle);
    });
  }, [item, projects]);

  function selectCluster(id: string) {
    const next = capabilities.find((c) => c.id === id);
    if (!next) return;
    setClusterId(id);
    setItemId(next.items[0]?.id ?? '');
  }

  return (
    <SectionShell
      section={section}
      lede="Tools grouped by where they sit in a security operation. Select any technology to see how it is used."
    >
      <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
        <Reveal className="lg:col-span-4">
          <h3 className="eyebrow mb-4 text-ash/80">Clusters</h3>
          <ul className="hairline-t" role="list">
            {capabilities.map((c, i) => {
              const active = c.id === cluster?.id;
              return (
                <li key={c.id} className="border-b border-[var(--hairline)]">
                  <button
                    type="button"
                    onClick={() => selectCluster(c.id)}
                    aria-pressed={active}
                    className={`group flex w-full items-baseline gap-4 py-4 text-left transition-colors ${
                      active ? 'text-chalk' : 'text-ash hover:text-chalk'
                    }`}
                  >
                    <span className={`font-mono text-[0.65rem] ${active ? 'text-mint' : 'text-ash/60'}`}>
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span className="flex-1 font-display text-xl leading-tight sm:text-2xl">{c.name}</span>
                    <span
                      aria-hidden="true"
                      className={`h-1.5 w-1.5 rounded-full transition-colors ${active ? 'bg-mint' : 'bg-transparent group-hover:bg-ash/50'}`}
                    />
                  </button>
                </li>
              );
            })}
          </ul>
        </Reveal>

        <Reveal delay={0.08} className="lg:col-span-7 lg:col-start-6">
          {cluster && item && (
            <div aria-live="polite">
              <p className="max-w-xl text-base leading-relaxed text-ash">{cluster.blurb}</p>

              <h4 className="eyebrow mb-4 mt-9 text-ash/80">Technologies in this cluster</h4>
              <ul className="flex flex-wrap gap-2.5" role="list">
                {cluster.items.map((tech) => {
                  const active = tech.id === item.id;
                  return (
                    <li key={tech.id}>
                      <button
                        type="button"
                        onClick={() => setItemId(tech.id)}
                        aria-pressed={active}
                        className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                          active
                            ? 'border-mint bg-mint text-obsidian'
                            : 'border-[var(--hairline-strong)] text-chalk/85 hover:border-mint/60 hover:text-chalk'
                        }`}
                      >
                        {tech.name}
                        <span
                          className={`font-mono text-[0.6rem] uppercase tracking-widest ${
                            active ? 'text-obsidian/70' : tech.exposure === 'hands-on' ? 'text-mint/80' : 'text-ash/70'
                          }`}
                        >
                          {tech.exposure === 'hands-on' ? 'H' : 'F'}
                        </span>
                        <span className="sr-only">— {EXPOSURE_LABEL[tech.exposure]}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>

              <div className="surface mt-9 p-6 sm:p-8">
                <div className="flex flex-wrap items-center gap-3">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[0.62rem] uppercase tracking-[0.16em] ${
                      item.exposure === 'hands-on'
                        ? 'bg-mint/15 text-mint'
                        : 'bg-ice/15 text-ice'
                    }`}
                  >
                    {item.exposure === 'hands-on' ? (
                      <CircleDot aria-hidden="true" className="h-3 w-3" />
                    ) : (
                      <Layers aria-hidden="true" className="h-3 w-3" />
                    )}
                    {EXPOSURE_LABEL[item.exposure]}
                  </span>
                  <span className="eyebrow text-ash/70">{cluster.name}</span>
                </div>

                <h4 className="mt-4 font-display text-3xl text-chalk">{item.name}</h4>
                <p className="mt-4 text-base leading-relaxed text-chalk/90">{item.summary}</p>

                <div className="hairline-t mt-6 grid gap-6 pt-6 sm:grid-cols-2">
                  <div>
                    <p className="eyebrow text-ash/70">Practical context</p>
                    <p className="mt-2 text-sm leading-relaxed text-ash">{item.context}</p>
                  </div>
                  <div>
                    <p className="eyebrow text-ash/70">Related projects</p>
                    {relatedProjects.length > 0 ? (
                      <ul className="mt-2 space-y-1.5" role="list">
                        {relatedProjects.map((project) => (
                          <li key={project.id} className="flex items-center gap-2 text-sm text-chalk/90">
                            <CircuitBoard aria-hidden="true" className="h-3.5 w-3.5 shrink-0 text-mint/80" />
                            <a href="#projects" className="link">
                              {project.title}
                            </a>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="mt-2 text-sm text-ash">No linked project in this archive yet.</p>
                    )}
                  </div>
                </div>
              </div>

              <p className="mt-5 text-xs leading-relaxed text-ash/70">
                <span className="font-mono uppercase tracking-widest text-mint/80">Hands-on</span> — used directly in
                coursework or lab work. <span className="font-mono uppercase tracking-widest text-ice/80">Familiar</span>{' '}
                — studied and worked with at a conceptual or introductory level.
              </p>
            </div>
          )}
        </Reveal>
      </div>
    </SectionShell>
  );
}
