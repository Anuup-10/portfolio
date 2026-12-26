import { Reveal } from '../ui/Reveal';
import { SectionShell } from '../ui/SectionShell';
import type { PortfolioContent } from '../../content/types';
import type { SectionEntry } from '../../lib/sections';

interface ResponseSectionProps {
  section: SectionEntry;
  content: PortfolioContent;
}

/**
 * Incident response lifecycle on the ink "night shift" band. Six phases sit on
 * a numbered `.response-rail`; each phase is a ruled record with summary,
 * actions and output. The lab-practice note and operating principles close it.
 */
export function ResponseSection({ section, content }: ResponseSectionProps) {
  const { response } = content;

  return (
    <SectionShell section={section} tone="ink">
      <div className="mb-12 grid gap-6 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-start lg:gap-10">
        <p className="max-w-[72ch] text-[1.02rem] leading-[1.75] text-[var(--text-invert-soft)]">
          {response.intro}
        </p>
        <span className="stamp stamp--teal w-fit shrink-0">Lab practice</span>
      </div>

      <ol className="response-rail" role="list">
        {response.phases.map((phase, i) => (
          <li key={phase.id}>
            <Reveal delay={Math.min(i, 3) * 0.05}>
              <article className="fiche fiche--ink">
                <div className="grid gap-x-8 gap-y-4 pb-6 md:grid-cols-[5rem_minmax(0,1fr)_minmax(0,14rem)] md:items-start">
                <span
                  aria-hidden="true"
                  className="font-display text-[var(--step-3)] leading-none text-[var(--vermilion-bright)]"
                >
                  {String(i + 1).padStart(2, '0')}
                </span>

                <div className="min-w-0">
                  <h3 className="font-display text-[var(--step-2)] leading-[1.15] text-[var(--text-invert)]">
                    {phase.name}
                  </h3>
                  <p className="mt-3 max-w-[62ch] text-[0.975rem] leading-[1.7] text-[var(--text-invert-soft)]">
                    {phase.summary}
                  </p>
                  <ul className="mt-5 space-y-2.5" role="list">
                    {phase.actions.map((action) => (
                      <li
                        key={action}
                        className="flex gap-3 text-[0.95rem] leading-relaxed text-[var(--text-invert)]"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-[0.62em] h-1.5 w-1.5 shrink-0 bg-[var(--teal-bright)]"
                        />
                        <span>{action}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="border-t border-[var(--ink-line)] pt-3 md:border-l md:border-t-0 md:pl-5 md:pt-1">
                  <p className="font-mono text-[var(--step--2)] uppercase tracking-[0.14em] text-[var(--amber-bright)]">
                    Output
                  </p>
                  <p className="mt-2 text-[0.9rem] leading-[1.65] text-[var(--text-invert-soft)]">
                    {phase.output}
                  </p>
                </div>
                </div>
              </article>
            </Reveal>
          </li>
        ))}
      </ol>

      <Reveal>
        <div
          role="note"
          className="mt-14 flex flex-col gap-4 border border-[var(--ink-line)] p-6 sm:flex-row sm:items-start sm:gap-6"
        >
          <span className="stamp stamp--amber w-fit shrink-0">Illustrative · lab practice</span>
          <p className="max-w-[70ch] text-[0.95rem] leading-[1.7] text-[var(--text-invert-soft)]">
            {response.note}
          </p>
        </div>
      </Reveal>

      <Reveal>
        <div className="mt-14">
          <p className="font-mono text-[var(--step--1)] uppercase tracking-[0.14em] text-[var(--text-invert-soft)]">
            Operating principles
          </p>
          <ul className="response-principles mt-5" role="list">
            {response.principles.map((principle, i) => (
              <li
                key={principle}
                className="flex gap-4 border-t border-[var(--ink-line)] pt-3 text-[0.975rem] leading-[1.65] text-[var(--text-invert)]"
              >
                <span
                  aria-hidden="true"
                  className="shrink-0 font-mono text-[var(--step--2)] text-[var(--vermilion-bright)]"
                >
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span>{principle}</span>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </SectionShell>
  );
}
