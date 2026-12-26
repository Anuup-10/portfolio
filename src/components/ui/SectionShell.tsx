import type { ReactNode } from 'react';
import type { SectionEntry } from '../../lib/sections';

type SheetTone = 'paper' | 'deep' | 'ink';

interface SectionShellProps {
  section: SectionEntry;
  children: ReactNode;
  className?: string;
  /** Optional short line under the heading. */
  lede?: ReactNode;
  /** Surface tone for the whole sheet. Defaults to warm paper. */
  tone?: SheetTone;
  /** Optional mono readout shown top-right of the sheet head (e.g. "08 NODES"). */
  readout?: ReactNode;
}

/**
 * SIGNAL LEDGER sheet: a full-bleed section in the ruled ledger.
 * Renders `.sheet sheet--<tone>` with a `.sheet-head` carrying the oversized
 * section index, mono kicker, Fraunces title, optional lead and `.rule-ink`.
 * The heading is the accessible name of the section via aria-labelledby.
 */
export function SectionShell({
  section,
  children,
  className = '',
  lede,
  tone = 'paper',
  readout,
}: SectionShellProps) {
  const headingId = `${section.id}-heading`;
  const sectionClassName = ['sheet', `sheet--${tone}`, className].filter(Boolean).join(' ');

  return (
    <section id={section.id} aria-labelledby={headingId} tabIndex={-1} className={sectionClassName}>
      <div className="ledger">
        <header className="sheet-head">
          <span className="sheet-index" aria-hidden="true">
            {section.number}
          </span>
          <p className="sheet-kicker">
            <span className="sheet-kicker__symbol" aria-hidden="true">
              §
            </span>
            <span>
              {section.number} — {section.label.toUpperCase()}
            </span>
          </p>
          {readout ? <p className="sheet-readout">{readout}</p> : null}
          <h2 id={headingId} className="sheet-title">
            {section.heading}
          </h2>
          {lede ? <p className="sheet-lead">{lede}</p> : null}
          <div className="rule-ink" aria-hidden="true" />
        </header>
        <div className="sheet-body">{children}</div>
      </div>
    </section>
  );
}
