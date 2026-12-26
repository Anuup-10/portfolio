import { ExternalLink } from 'lucide-react';
import { Reveal } from '../ui/Reveal';
import { SectionShell } from '../ui/SectionShell';
import type { PortfolioContent } from '../../content/types';
import type { SectionEntry } from '../../lib/sections';

interface CertificationsSectionProps {
  section: SectionEntry;
  content: PortfolioContent;
}

/**
 * Certifications are only rendered when at least one entry exists in the
 * content config. An empty list keeps the section out of the page and out of
 * the section numbering.
 */
export function CertificationsSection({ section, content }: CertificationsSectionProps) {
  const { certifications } = content;
  if (certifications.length === 0) return null;

  return (
    <SectionShell
      section={section}
      tone="paper"
      lede="Certifications and credentials that have been completed and can be verified."
    >
      <ul className="fiche-grid ledger" role="list">
        {certifications.map((cert, i) => (
          <li key={cert.id}>
            <Reveal delay={(i % 3) * 0.06} className="h-full">
              <article className="fiche h-full">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <p className="font-mono text-[var(--step--2)] uppercase tracking-[0.14em] text-[var(--vermilion-text)]">
                    Credential {String(i + 1).padStart(2, '0')}
                  </p>
                  {cert.url ? null : (
                    <span className="stamp stamp--amber">Link pending</span>
                  )}
                </div>
                <h3 className="mt-4 font-display text-[1.6rem] leading-[1.12] text-[var(--text)]">
                  {cert.name}
                </h3>
                <p className="mt-2 font-mono text-[var(--step--1)] uppercase tracking-[0.1em] text-[var(--text-soft)]">
                  {cert.issuer} · {cert.year}
                </p>
                <div className="mt-6 flex-1" />
                {cert.url ? (
                  <a
                    href={cert.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link inline-flex w-fit items-center gap-1.5 font-mono text-[var(--step--1)] uppercase tracking-[0.1em]"
                  >
                    Verify credential
                    <ExternalLink aria-hidden="true" className="h-3.5 w-3.5" />
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                ) : (
                  <p className="font-mono text-[var(--step--2)] uppercase tracking-[0.14em] text-[var(--text-faint)]">
                    Verification link pending
                  </p>
                )}
              </article>
            </Reveal>
          </li>
        ))}
      </ul>
    </SectionShell>
  );
}
