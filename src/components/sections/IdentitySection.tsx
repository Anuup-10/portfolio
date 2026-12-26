import { Reveal } from '../ui/Reveal';
import { SectionShell } from '../ui/SectionShell';
import type { PortfolioContent } from '../../content/types';
import type { SectionEntry } from '../../lib/sections';

interface IdentitySectionProps {
  section: SectionEntry;
  content: PortfolioContent;
}

/**
 * Editorial identity lede: headline from content, an availability stamp shown
 * only when the owner has confirmed it, ruled definition rows for the facts,
 * and the GitHub link when one is configured.
 */
export function IdentitySection({ section, content }: IdentitySectionProps) {
  const { identity, owner, education, contact } = content;
  const githubLabel = contact.github.replace(/^https?:\/\//, '').replace(/\/$/, '');
  const showAvailability = owner.status.openToOpportunities === true;

  return (
    <SectionShell section={section} tone="paper" lede={owner.intro}>
      <div className="ledger grid gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          <Reveal>
            <div className="flex flex-wrap items-center gap-3">
              <span className="font-mono text-[var(--step--1)] uppercase tracking-[0.14em] text-[var(--vermilion-text)]">
                {owner.alias}
              </span>
              {showAvailability ? (
                <span className="stamp stamp--teal">{owner.status.label}</span>
              ) : (
                <span className="stamp">{owner.tagline}</span>
              )}
            </div>
            <h3 className="mt-5 font-display text-[clamp(2.3rem,5vw,4.2rem)] leading-[1.02] text-[var(--text)]">
              {owner.headlineLead}{' '}
              <em className="it text-[var(--vermilion-text)]">{owner.headlineAccent}</em>
            </h3>
            <div className="rule-ink mt-7" aria-hidden="true" />
            <div className="mt-8 space-y-5 text-[1.02rem] leading-[1.75] text-[var(--text)]">
              {identity.paragraphs.map((paragraph, i) => (
                <p
                  key={i}
                  className={i === 0 ? 'text-[1.2rem] leading-[1.6] text-[var(--text)]' : undefined}
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <figure className="fiche mt-12">
              <blockquote className="font-display text-[clamp(1.5rem,2.6vw,2.2rem)] italic leading-snug text-[var(--text)]">
                <span aria-hidden="true" className="mr-1 text-[var(--vermilion-text)]">
                  “
                </span>
                {identity.philosophy}
                <span aria-hidden="true" className="ml-1 text-[var(--vermilion-text)]">
                  ”
                </span>
              </blockquote>
              <figcaption className="mt-5 font-mono text-[var(--step--2)] uppercase tracking-[0.14em] text-[var(--text-faint)]">
                Operating principle
              </figcaption>
            </figure>
          </Reveal>
        </div>

        <aside className="lg:col-span-4 lg:col-start-9" aria-label="Profile summary">
          <Reveal delay={0.05}>
            <dl className="grid gap-0">
              <div className="border-t-2 border-[var(--text)] py-4">
                <dt className="font-mono text-[var(--step--2)] uppercase tracking-[0.14em] text-[var(--text-faint)]">
                  Name
                </dt>
                <dd className="mt-1.5 font-display text-[1.6rem] leading-snug text-[var(--text)]">
                  {owner.name}
                </dd>
              </div>
              <div className="border-t border-[var(--paper-line-strong)] py-4">
                <dt className="font-mono text-[var(--step--2)] uppercase tracking-[0.14em] text-[var(--text-faint)]">
                  Role
                </dt>
                <dd className="mt-1.5 text-[0.95rem] leading-relaxed text-[var(--text)]">
                  {owner.role}
                </dd>
              </div>
              <div className="border-t border-[var(--paper-line-strong)] py-4">
                <dt className="font-mono text-[var(--step--2)] uppercase tracking-[0.14em] text-[var(--text-faint)]">
                  Based in
                </dt>
                <dd className="mt-1.5 text-[0.95rem] text-[var(--text)]">{owner.location}</dd>
              </div>
              <div className="border-t border-[var(--paper-line-strong)] py-4">
                <dt className="font-mono text-[var(--step--2)] uppercase tracking-[0.14em] text-[var(--text-faint)]">
                  Education
                </dt>
                <dd className="mt-1.5 text-[0.95rem] leading-relaxed text-[var(--text)]">
                  {education.degree}
                  <span className="mt-1 block text-[0.85rem] text-[var(--text-soft)]">
                    {education.specialization} · {education.institution}
                  </span>
                </dd>
              </div>
              <div className="border-t border-[var(--paper-line-strong)] py-4">
                <dt className="font-mono text-[var(--step--2)] uppercase tracking-[0.14em] text-[var(--text-faint)]">
                  Links
                </dt>
                <dd className="mt-2">
                  <a
                    href={contact.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link inline-flex w-fit items-center font-mono text-[var(--step--1)] uppercase tracking-[0.1em]"
                  >
                    GitHub · {githubLabel}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </dd>
              </div>
            </dl>
          </Reveal>
        </aside>
      </div>

      <div className="ledger mt-20 grid gap-12 lg:grid-cols-12 lg:gap-10">
        <Reveal className="lg:col-span-6">
          <h3 className="font-mono text-[var(--step--1)] uppercase tracking-[0.14em] text-[var(--text-soft)]">
            Areas of interest
          </h3>
          <div className="rule-ink mt-3" aria-hidden="true" />
          <ul className="mt-6 flex flex-wrap gap-2" role="list">
            {identity.interests.map((interest) => (
              <li key={interest} className="chip">
                {interest}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.1} className="lg:col-span-6">
          <h3 className="font-mono text-[var(--step--1)] uppercase tracking-[0.14em] text-[var(--text-soft)]">
            Current direction
          </h3>
          <div className="rule-ink mt-3" aria-hidden="true" />
          <ol className="mt-6 space-y-0" role="list">
            {identity.direction.map((item, i) => (
              <li
                key={i}
                className="grid grid-cols-[auto_1fr] gap-5 border-b border-[var(--paper-line)] py-5 last:border-b-0"
              >
                <span
                  aria-hidden="true"
                  className="font-display text-[1.6rem] leading-none text-[var(--vermilion-text)]"
                >
                  {String(i + 1).padStart(2, '0')}
                </span>
                <p className="text-[0.98rem] leading-[1.7] text-[var(--text)]">{item}</p>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </SectionShell>
  );
}
