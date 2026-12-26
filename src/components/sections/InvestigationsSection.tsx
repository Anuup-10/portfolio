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

const SPAN_PATTERN = [
  'lg:col-span-7',
  'lg:col-span-4 lg:col-start-9',
  'lg:col-span-4',
  'lg:col-span-7 lg:col-start-6',
  'lg:col-span-7',
  'lg:col-span-4 lg:col-start-9',
];

export function InvestigationsSection({ section, content }: InvestigationsSectionProps) {
  const [active, setActive] = useState<CaseStudy | null>(null);
  const close = useCallback(() => setActive(null), []);

  return (
    <SectionShell section={section} lede="Six sanitised investigations. Open a case to read the full dossier.">
      <p className="mb-10 max-w-2xl text-sm leading-relaxed text-ash">{ILLUSTRATIVE_DISCLAIMER}</p>

      <ol className="grid gap-x-10 gap-y-14 lg:grid-cols-12">
        {content.cases.map((caseStudy, i) => (
          <li key={caseStudy.id} className={`${SPAN_PATTERN[i % SPAN_PATTERN.length]}`}>
            <Reveal delay={(i % 2) * 0.08}>
              <article className="group hairline-t flex h-full flex-col pt-6">
                <div className="flex items-baseline justify-between gap-4">
                  <span className="font-mono text-xs uppercase tracking-[0.2em] text-mint">{caseStudy.code}</span>
                  <span className="font-mono text-[0.62rem] uppercase tracking-[0.16em] text-ash/60">
                    {caseStudy.discipline}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-[clamp(1.6rem,2.6vw,2.35rem)] leading-[1.1] text-chalk">
                  {caseStudy.title}
                </h3>
                <p className="mt-3 text-[0.95rem] text-ash">{caseStudy.subtitle}</p>
                <p className="mt-5 flex-1 text-[0.95rem] leading-relaxed text-chalk/80">{caseStudy.summary}</p>

                <ul className="mt-5 flex flex-wrap gap-2" role="list">
                  {caseStudy.tags.map((tag) => (
                    <li key={tag} className="rounded-full border border-[var(--hairline)] px-2.5 py-1 font-mono text-[0.62rem] uppercase tracking-[0.12em] text-ash">
                      {tag}
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={() => setActive(caseStudy)}
                  className="mt-7 inline-flex w-fit items-center gap-2 border-b border-mint/50 pb-1 font-mono text-xs uppercase tracking-[0.18em] text-mint transition-colors hover:border-mint hover:text-chalk"
                  aria-label={`Open dossier: ${caseStudy.code} ${caseStudy.title}`}
                >
                  Open dossier
                  <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
              </article>
            </Reveal>
          </li>
        ))}
      </ol>

      <DossierOverlay caseStudy={active} onClose={close} />
    </SectionShell>
  );
}
