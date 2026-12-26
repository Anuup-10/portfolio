import { useState } from 'react';
import { Reveal } from '../ui/Reveal';
import { SectionShell } from '../ui/SectionShell';
import type { PortfolioContent, TimelineItem } from '../../content/types';
import type { SectionEntry } from '../../lib/sections';

interface JourneySectionProps {
  section: SectionEntry;
  content: PortfolioContent;
}

const STATUS_LABEL: Record<TimelineItem['status'], string> = {
  ongoing: 'Ongoing',
  'in-progress': 'In progress',
  earlier: 'Earlier',
};

export function JourneySection({ section, content }: JourneySectionProps) {
  const items = content.journey;
  const [selected, setSelected] = useState(0);
  const active = items[selected] ?? items[0];

  return (
    <SectionShell
      section={section}
      lede="Only milestones that are confirmed are shown. A period appears where one is known and stays open where it is not."
    >
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
        <Reveal className="lg:col-span-5">
          <div className="relative">
            <span aria-hidden="true" className="absolute bottom-4 left-[7px] top-4 w-px bg-[var(--hairline-strong)]" />
            <ol role="list">
            {items.map((item, i) => {
              const isActive = i === selected;
              return (
                <li key={item.id} className="relative">
                  <button
                    type="button"
                    onClick={() => setSelected(i)}
                    aria-pressed={isActive}
                    className="group grid w-full grid-cols-[16px_1fr] items-start gap-5 pb-9 text-left"
                  >
                    <span
                      aria-hidden="true"
                      className={`relative z-10 mt-2 h-[15px] w-[15px] rounded-full border-2 bg-obsidian transition-colors ${
                        isActive ? 'border-mint' : 'border-ash/50 group-hover:border-mint/70'
                      }`}
                    >
                      {isActive && <span className="absolute inset-[3px] rounded-full bg-mint" />}
                    </span>
                    <span>
                      <span
                        className={`block font-mono text-[0.66rem] uppercase tracking-[0.18em] ${
                          isActive ? 'text-mint' : 'text-ash/70'
                        }`}
                      >
                        {item.period ?? 'Period not stated'} · {STATUS_LABEL[item.status]}
                      </span>
                      <span
                        className={`mt-1.5 block font-display text-2xl leading-tight transition-colors ${
                          isActive ? 'text-chalk' : 'text-ash group-hover:text-chalk'
                        }`}
                      >
                        {item.title}
                      </span>
                    </span>
                  </button>
                </li>
              );
            })}
            </ol>
          </div>
        </Reveal>

        <Reveal delay={0.08} className="lg:col-span-6 lg:col-start-7">
          {active && (
            <div className="surface p-6 sm:p-8" aria-live="polite">
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-2 rounded-full bg-mint/12 px-3 py-1 font-mono text-[0.62rem] uppercase tracking-[0.16em] text-mint">
                  {STATUS_LABEL[active.status]}
                </span>
                <span className="font-mono text-[0.66rem] uppercase tracking-[0.18em] text-ash/75">
                  {active.period ?? 'Period not stated'}
                </span>
              </div>
              <h3 className="mt-4 font-display text-[clamp(1.7rem,2.8vw,2.4rem)] leading-tight text-chalk">
                {active.title}
              </h3>
              <p className="mt-4 text-base leading-relaxed text-chalk/85">{active.detail}</p>
              {active.tags.length > 0 && (
                <ul className="mt-6 flex flex-wrap gap-1.5" role="list">
                  {active.tags.map((tag) => (
                    <li key={tag} className="chip">
                      {tag}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
        </Reveal>
      </div>
    </SectionShell>
  );
}
