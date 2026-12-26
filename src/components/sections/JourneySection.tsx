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

const STATUS_STAMP: Record<TimelineItem['status'], string> = {
  ongoing: 'stamp stamp--teal',
  'in-progress': 'stamp stamp--amber',
  earlier: 'stamp',
};

/**
 * Ruled timeline in content order. Each entry reads as a ledger row: a mono
 * period rail on the left, then title, summary and tags. Status is stated as
 * supplied — never inferred.
 */
export function JourneySection({ section, content }: JourneySectionProps) {
  const items = content.journey;

  return (
    <SectionShell
      section={section}
      tone="deep"
      lede="Only milestones that are confirmed are shown. A period appears where one is known and stays open where it is not."
    >
      <ol className="ledger" role="list">
        {items.map((item, i) => (
          <li key={item.id}>
            <Reveal delay={Math.min(i, 3) * 0.05}>
              <article className="fiche fiche--deep">
                <div className="grid gap-x-8 gap-y-4 md:grid-cols-[10.5rem_minmax(0,1fr)] md:items-start">
                  <div className="flex flex-col items-start gap-2.5 border-l-2 border-[var(--paper-line-strong)] pl-4">
                    <span className="font-mono text-[var(--step--1)] uppercase tracking-[0.14em] text-[var(--text-soft)]">
                      {item.period ?? 'Period not stated'}
                    </span>
                    <span className={STATUS_STAMP[item.status]}>{STATUS_LABEL[item.status]}</span>
                  </div>

                  <div className="min-w-0">
                    <h3 className="font-display text-[clamp(1.45rem,2.4vw,2rem)] leading-[1.12] text-[var(--text)]">
                      {item.title}
                    </h3>
                    <p className="mt-3 max-w-[68ch] text-[0.95rem] leading-[1.7] text-[var(--text)]">
                      {item.detail}
                    </p>
                    {item.tags.length > 0 && (
                      <ul className="mt-5 flex flex-wrap gap-2" role="list">
                        {item.tags.map((tag) => (
                          <li key={tag} className="chip">
                            {tag}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              </article>
            </Reveal>
          </li>
        ))}
      </ol>
    </SectionShell>
  );
}
