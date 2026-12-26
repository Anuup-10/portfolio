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

const EXPOSURE_STAMP: Record<TechItem['exposure'], string> = {
  'hands-on': 'stamp stamp--teal',
  familiar: 'stamp stamp--amber',
};

/**
 * Capability clusters rendered as a ruled fiche register. Every cluster, item
 * and exposure level comes from content; nothing is hardcoded and no cluster
 * is hidden or added.
 */
export function IntelligenceSection({ section, content }: IntelligenceSectionProps) {
  const { capabilities } = content;

  return (
    <SectionShell
      section={section}
      tone="deep"
      lede="Tools grouped by where they sit in a security operation. Exposure is stated per item as hands-on or familiar."
    >
      <div className="fiche-grid ledger">
        {capabilities.map((cluster, i) => (
          <Reveal key={cluster.id} delay={Math.min(i, 3) * 0.05} className="h-full">
            <article className="fiche fiche--deep h-full">
              <div className="flex items-baseline gap-3">
                <span
                  aria-hidden="true"
                  className="font-mono text-[var(--step--2)] text-[var(--text-faint)]"
                >
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="font-display text-[1.5rem] leading-[1.12] text-[var(--text)]">
                  {cluster.name}
                </h3>
              </div>
              <p className="mt-3 text-[0.95rem] leading-[1.65] text-[var(--text-soft)]">
                {cluster.blurb}
              </p>

              <ul className="mt-5 grid gap-0" role="list">
                {cluster.items.map((item) => (
                  <li
                    key={item.id}
                    className="border-t border-[var(--paper-line)] py-4 first:border-t-0 first:pt-1"
                  >
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="chip">{item.name}</span>
                      <span className={EXPOSURE_STAMP[item.exposure]}>
                        {EXPOSURE_LABEL[item.exposure]}
                      </span>
                    </div>
                    <p className="mt-2.5 text-[0.9rem] leading-[1.65] text-[var(--text)]">
                      {item.summary}
                    </p>
                    <p className="mt-1.5 text-[0.85rem] leading-[1.6] text-[var(--text-soft)]">
                      {item.context}
                    </p>
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        ))}
      </div>

      <Reveal delay={0.1} className="mt-12">
        <dl className="ledger grid gap-4 border-t border-[var(--paper-line-strong)] pt-5 sm:grid-cols-2">
          <div className="flex flex-wrap items-baseline gap-3">
            <dt>
              <span className="stamp stamp--teal">Hands-on</span>
            </dt>
            <dd className="text-[0.9rem] leading-[1.6] text-[var(--text-soft)]">
              Used directly in coursework or lab work.
            </dd>
          </div>
          <div className="flex flex-wrap items-baseline gap-3">
            <dt>
              <span className="stamp stamp--amber">Familiar</span>
            </dt>
            <dd className="text-[0.9rem] leading-[1.6] text-[var(--text-soft)]">
              Studied and worked with at a conceptual or introductory level.
            </dd>
          </div>
        </dl>
      </Reveal>
    </SectionShell>
  );
}
