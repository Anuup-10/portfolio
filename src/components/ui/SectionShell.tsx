import type { ReactNode } from 'react';
import type { SectionEntry } from '../../lib/sections';

interface SectionShellProps {
  section: SectionEntry;
  children: ReactNode;
  className?: string;
  /** Optional short line under the heading. */
  lede?: ReactNode;
}

/**
 * Consistent chapter frame: mono number, editorial heading, hairline rule.
 * The heading is the accessible name of the section via aria-labelledby.
 */
export function SectionShell({ section, children, className = '', lede }: SectionShellProps) {
  const headingId = `${section.id}-heading`;
  return (
    <section
      id={section.id}
      aria-labelledby={headingId}
      tabIndex={-1}
      className={`relative scroll-mt-24 py-24 sm:py-32 ${className}`}
    >
      <div className="wrap">
        <header className="hairline-t grid gap-6 pt-8 md:grid-cols-12 md:items-end">
          <div className="md:col-span-8">
            <p className="eyebrow flex items-center gap-3">
              <span className="text-mint">{section.number}</span>
              <span aria-hidden="true" className="inline-block h-px w-8 bg-[var(--hairline-strong)]" />
              <span>{section.label}</span>
            </p>
            <h2 id={headingId} className="mt-4 text-[clamp(2rem,4.6vw,3.9rem)] leading-[1.02] text-chalk">
              {section.heading}
            </h2>
          </div>
          <div className="md:col-span-4 md:text-right">
            {lede ? <p className="max-w-sm text-sm leading-relaxed text-ash md:ml-auto">{lede}</p> : null}
          </div>
        </header>
        <div className="mt-14">{children}</div>
      </div>
    </section>
  );
}
