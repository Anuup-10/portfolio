import { useCallback, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Reveal } from '../ui/Reveal';
import { SectionShell } from '../ui/SectionShell';
import { DossierOverlay } from './DossierOverlay';
import { ILLUSTRATIVE_DISCLAIMER } from '../../content/portfolio';
import type { CaseStudy, PortfolioContent } from '../../content/types';
import type { SectionEntry } from '../../lib/sections';

interface InvestigationsSectionProps {
  section: SectionEntry;
  content: PortfolioContent;
}

/**
 * Evidence register: each case is a ruled ledger row (`.fiche`), not a floating
 * card. Opening a row launches the full-screen case-file dossier.
 */
export function InvestigationsSection({ section, content }: InvestigationsSectionProps) {
  const [active, setActive] = useState<CaseStudy | null>(null);
  const close = useCallback(() => setActive(null), []);
  const count = String(content.cases.length).padStart(2, '0');

  return (
    <SectionShell
      section={section}
      tone="paper"
      lede={`${content.cases.length} sanitised investigations. Open a case to read the full dossier.`}
    >
      <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
        <p className="max-w-2xl text-[0.95rem] leading-relaxed text-[var(--text-soft)]">
          {ILLUSTRATIVE_DISCLAIMER}
        </p>
        <p
          className="shrink-0 border-t-2 border-[var(--text)] pt-2 font-mono text-[var(--step--1)] uppercase tracking-[0.14em] text-[var(--text-soft)]"
        >
          {count} cases · Illustrative
        </p>
      </div>

      <ol className="ledger" role="list">
        {content.cases.map((caseStudy, i) => (
          <li key={caseStudy.id}>
            <Reveal delay={Math.min(i, 3) * 0.05}>
              <article className="fiche">
                <div className="grid gap-x-8 gap-y-4 pb-6 md:grid-cols-[8.5rem_minmax(0,1fr)_auto] md:items-start">
                <div className="flex flex-col items-start gap-2.5">
                  <span className="font-mono text-[var(--step--1)] uppercase tracking-[0.14em] text-[var(--vermilion-text)]">
                    {caseStudy.code}
                  </span>
                  <span className="stamp stamp--ink">{caseStudy.discipline}</span>
                </div>

                <div className="min-w-0">
                  <h3 className="font-display text-[clamp(1.45rem,2.4vw,2rem)] leading-[1.12] text-[var(--text)]">
                    {caseStudy.title}
                  </h3>
                  <p className="mt-2 text-[0.95rem] text-[var(--text-soft)]">{caseStudy.subtitle}</p>
                  <p className="mt-4 max-w-[68ch] text-[0.95rem] leading-[1.7] text-[var(--text)]">
                    {caseStudy.summary}
                  </p>

                  <ul className="mt-5 flex flex-wrap gap-2" role="list">
                    {caseStudy.tags.map((tag) => (
                      <li key={tag} className="chip">
                        {tag}
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => setActive(caseStudy)}
                  aria-label={`Open dossier: ${caseStudy.code} ${caseStudy.title}`}
                  className="btn btn--ghost group w-fit self-start whitespace-nowrap md:justify-self-end"
                >
                  Open dossier
                  <ArrowUpRight
                    aria-hidden="true"
                    className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </button>
                </div>
              </article>
            </Reveal>
          </li>
        ))}
      </ol>

      <DossierOverlay caseStudy={active} onClose={close} />
    </SectionShell>
  );
}
