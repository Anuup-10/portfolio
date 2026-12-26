import { BadgeCheck, ExternalLink } from 'lucide-react';
import { Reveal } from '../ui/Reveal';
import { SectionShell } from '../ui/SectionShell';
import type { PortfolioContent } from '../../content/types';
import type { SectionEntry } from '../../lib/sections';

interface CertificationsSectionProps {
  section: SectionEntry;
  content: PortfolioContent;
}

/**
 * Certifications are only rendered when at least one verified entry exists in
 * the content config. An empty list keeps the section out of the page and out
 * of the section numbering.
 */
export function CertificationsSection({ section, content }: CertificationsSectionProps) {
  const { certifications } = content;
  if (certifications.length === 0) return null;

  return (
    <SectionShell section={section} lede="Certifications and credentials that have been completed and can be verified.">
      <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3" role="list">
        {certifications.map((cert, i) => (
          <li key={cert.id}>
            <Reveal delay={(i % 3) * 0.06}>
              <article className="surface flex h-full flex-col p-6">
                <BadgeCheck aria-hidden="true" className="h-6 w-6 text-mint" />
                <h3 className="mt-5 font-display text-2xl leading-tight text-chalk">{cert.name}</h3>
                <p className="mt-2 text-sm text-ash">
                  {cert.issuer} · {cert.year}
                </p>
                <div className="mt-6 flex-1" />
                {cert.url ? (
                  <a
                    href={cert.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link inline-flex w-fit items-center gap-1.5 text-sm"
                  >
                    Verify credential
                    <ExternalLink aria-hidden="true" className="h-3.5 w-3.5" />
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                ) : (
                  <p className="font-mono text-[0.65rem] uppercase tracking-[0.14em] text-ash/60">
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
