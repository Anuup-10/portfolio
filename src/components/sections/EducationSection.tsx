import { Reveal } from '../ui/Reveal';
import { SectionShell } from '../ui/SectionShell';
import type { PortfolioContent } from '../../content/types';
import type { SectionEntry } from '../../lib/sections';

interface EducationSectionProps {
  section: SectionEntry;
  content: PortfolioContent;
}

/**
 * A single ruled academic record: degree, institution, specialization and
 * coursework. No study-status claim is rendered because the content does not
 * supply one.
 */
export function EducationSection({ section, content }: EducationSectionProps) {
  const { education } = content;

  return (
    <SectionShell section={section} tone="paper" lede="Formal study supporting a security operations focus.">
      <Reveal>
        <div className="ledger">
          <article className="fiche">
            <div className="grid gap-x-10 gap-y-8 md:grid-cols-12">
              <div className="md:col-span-7">
                <p className="font-mono text-[var(--step--1)] uppercase tracking-[0.14em] text-[var(--vermilion-text)]">
                  Academic record
                </p>
                <h3 className="mt-3 font-display text-[clamp(2rem,4vw,3.4rem)] leading-[1.04] text-[var(--text)]">
                  {education.degree}
                </h3>
                <p className="mt-4 text-[1.05rem] leading-relaxed text-[var(--text-soft)]">
                  Specialization: <span className="text-[var(--text)]">{education.specialization}</span>
                </p>
                <p className="mt-6 max-w-[62ch] text-[0.95rem] leading-[1.7] text-[var(--text)]">
                  {education.note}
                </p>
              </div>

              <dl className="grid content-start gap-0 md:col-span-5">
                <div className="border-t border-[var(--paper-line-strong)] py-4">
                  <dt className="font-mono text-[var(--step--2)] uppercase tracking-[0.14em] text-[var(--text-faint)]">
                    Institution
                  </dt>
                  <dd className="mt-1.5 font-display text-[1.35rem] leading-snug text-[var(--text)]">
                    {education.institution}
                  </dd>
                </div>
                <div className="border-t border-[var(--paper-line-strong)] py-4">
                  <dt className="font-mono text-[var(--step--2)] uppercase tracking-[0.14em] text-[var(--text-faint)]">
                    Location
                  </dt>
                  <dd className="mt-1.5 text-[0.95rem] text-[var(--text)]">{education.location}</dd>
                </div>
              </dl>
            </div>
          </article>
        </div>
      </Reveal>

      <Reveal delay={0.08} className="mt-12">
        <div className="ledger">
          <h3 className="font-mono text-[var(--step--1)] uppercase tracking-[0.14em] text-[var(--text-soft)]">
            Coursework
          </h3>
          <div className="rule-ink mt-3" aria-hidden="true" />
          <ol
            className="mt-6 grid gap-x-10 gap-y-0 sm:grid-cols-2 lg:grid-cols-3"
            role="list"
          >
            {education.focusAreas.map((area, i) => (
              <li
                key={area}
                className="flex items-baseline gap-4 border-b border-[var(--paper-line)] py-3.5 text-[0.95rem] leading-snug text-[var(--text)]"
              >
                <span
                  aria-hidden="true"
                  className="font-mono text-[var(--step--2)] text-[var(--text-faint)]"
                >
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span>{area}</span>
              </li>
            ))}
          </ol>
        </div>
      </Reveal>
    </SectionShell>
  );
}
