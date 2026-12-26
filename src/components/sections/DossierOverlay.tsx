import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ShieldAlert, X } from 'lucide-react';
import type { CaseStudy, DossierPart } from '../../content/types';
import { ILLUSTRATIVE_DISCLAIMER } from '../../content/portfolio';
import { useLockBodyScroll } from '../../hooks/useLockBodyScroll';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface DossierOverlayProps {
  caseStudy: CaseStudy | null;
  onClose: () => void;
}

type PartKey = keyof CaseStudy['parts'];

const PART_ORDER: { key: PartKey; label: string }[] = [
  { key: 'overview', label: 'Case overview' },
  { key: 'problem', label: 'Problem statement' },
  { key: 'context', label: 'Investigation context' },
  { key: 'methodology', label: 'Methodology' },
  { key: 'technologies', label: 'Technologies' },
  { key: 'detectionLogic', label: 'Detection logic' },
  { key: 'analysis', label: 'Analysis' },
  { key: 'findings', label: 'Findings' },
  { key: 'resolution', label: 'Resolution & recommendations' },
  { key: 'lessons', label: 'Lessons learned' },
];

const FOCUSABLE =
  'a[href], button:not([disabled]), textarea, input, select, summary, [tabindex]:not([tabindex="-1"])';

function PartBlock({
  partKey,
  index,
  title,
  part,
}: {
  partKey: PartKey;
  index: number;
  title: string;
  part: DossierPart;
}) {
  const headingId = `dossier-part-${index}`;
  return (
    <section
      id={`dossier-part-${partKey}`}
      className="dossier__part scroll-mt-32"
      aria-labelledby={headingId}
    >
      <div className="grid gap-4 pt-6 sm:grid-cols-[4rem_1fr] sm:gap-6">
        <span
          aria-hidden="true"
          className="font-display text-[var(--step-2)] leading-none text-[var(--vermilion-text)]"
        >
          {String(index + 1).padStart(2, '0')}
        </span>
        <div className="min-w-0">
          <h3
            id={headingId}
            className="font-display text-[var(--step-2)] leading-[1.15] text-[var(--text)]"
          >
            {title}
          </h3>
          <p className="sr-only">{part.label}</p>
          <div className="mt-3 space-y-4 text-[0.975rem] leading-[1.75] text-[var(--text)]">
            {part.paragraphs.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>
          {part.bullets && part.bullets.length > 0 && (
            <ul className="mt-4 space-y-2.5" role="list">
              {part.bullets.map((bullet, i) => (
                <li key={i} className="flex gap-3 text-[0.95rem] leading-relaxed text-[var(--text)]">
                  <span
                    aria-hidden="true"
                    className="mt-[0.62em] h-1.5 w-1.5 shrink-0 bg-[var(--vermilion)]"
                  />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}

/**
 * Full-screen case file (`.dossier`). A sticky masthead carries the case code,
 * title, illustrative stamp and close control; a `.tab` rail navigates the ten
 * parts; detection samples sit inside ink `.slip` blocks.
 */
export function DossierOverlay({ caseStudy, onClose }: DossierOverlayProps) {
  const reduced = useReducedMotion();
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const restoreRef = useRef<HTMLElement | null>(null);
  const [activePart, setActivePart] = useState<PartKey>('overview');

  useLockBodyScroll(caseStudy !== null);

  useEffect(() => {
    if (!caseStudy) return;
    setActivePart('overview');
    restoreRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    closeRef.current?.focus();

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        event.stopPropagation();
        onClose();
        return;
      }
      if (event.key !== 'Tab' || !dialogRef.current) return;
      const nodes = Array.from(dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
        (el) => el.offsetParent !== null || el === document.activeElement,
      );
      if (nodes.length === 0) return;
      const first = nodes[0];
      const last = nodes[nodes.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener('keydown', onKeyDown, true);
    return () => {
      document.removeEventListener('keydown', onKeyDown, true);
      restoreRef.current?.focus();
    };
  }, [caseStudy, onClose]);

  function goToPart(key: PartKey) {
    setActivePart(key);
    const target = document.getElementById(`dossier-part-${key}`);
    if (target && typeof target.scrollIntoView === 'function') {
      target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
    }
  }

  const titleId = caseStudy ? `dossier-title-${caseStudy.id}` : undefined;

  return createPortal(
    <AnimatePresence>
      {caseStudy && (
        <motion.div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
          className="dossier overflow-y-auto"
          initial={reduced ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduced ? undefined : { opacity: 0, y: 12 }}
          transition={reduced ? { duration: 0 } : { duration: 0.28, ease: 'easeOut' }}
        >
          <header className="sticky top-0 z-20 border-b border-[var(--paper-line-strong)] bg-[var(--paper)]">
            <div className="mx-auto flex w-full max-w-[var(--shell)] flex-wrap items-center justify-between gap-3 px-5 py-3 sm:px-8">
              <div className="flex min-w-0 items-center gap-3">
                <span className="font-mono text-[var(--step--1)] uppercase tracking-[0.14em] text-[var(--vermilion-text)]">
                  {caseStudy.code}
                </span>
                <span aria-hidden="true" className="h-4 w-px bg-[var(--paper-line-strong)]" />
                <span className="truncate font-display text-[1.05rem] text-[var(--text)]">
                  {caseStudy.title}
                </span>
              </div>
              <div className="flex items-center gap-3">
                <span className="stamp stamp--vermilion">Illustrative — not a real incident</span>
                <button
                  ref={closeRef}
                  type="button"
                  onClick={onClose}
                  aria-label={`Close ${caseStudy.code.toLowerCase()} dossier`}
                  className="dossier__close inline-flex items-center gap-2"
                >
                  <X aria-hidden="true" className="h-4 w-4" />
                  <span>Close</span>
                </button>
              </div>
            </div>
          </header>

          <div className="mx-auto grid w-full max-w-[var(--shell)] gap-8 px-5 py-8 sm:px-8 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-12 lg:py-12">
            <nav aria-label="Dossier parts" className="min-w-0">
              <ol
                role="list"
                className="flex gap-1 overflow-x-auto pb-2 lg:sticky lg:top-[4.75rem] lg:max-h-[calc(100vh-7rem)] lg:flex-col lg:overflow-visible lg:pb-0"
              >
                {PART_ORDER.map((entry, index) => {
                  const isActive = activePart === entry.key;
                  return (
                    <li key={entry.key} className="shrink-0">
                      <button
                        type="button"
                        onClick={() => goToPart(entry.key)}
                        aria-current={isActive ? 'true' : undefined}
                        className={`tab w-full whitespace-nowrap text-left ${isActive ? 'tab--active' : ''}`}
                        style={
                          isActive ? { background: 'var(--ink)', color: 'var(--paper)' } : undefined
                        }
                      >
                        <span aria-hidden="true" className="mr-2 opacity-70">
                          {String(index + 1).padStart(2, '0')}
                        </span>
                        {entry.label}
                      </button>
                    </li>
                  );
                })}
              </ol>
            </nav>

            <div className="min-w-0">
              <header className="pb-8">
                <p className="font-mono text-[var(--step--1)] uppercase tracking-[0.14em] text-[var(--text-soft)]">
                  {caseStudy.discipline}
                </p>
                <h2
                  id={titleId}
                  className="mt-3 font-display text-[clamp(2rem,4.5vw,3.25rem)] leading-[1.05] text-[var(--text)]"
                >
                  {caseStudy.title}
                </h2>
                <p className="mt-3 text-lg text-[var(--text-soft)]">{caseStudy.subtitle}</p>
              </header>

              <div
                role="note"
                className="mb-10 flex gap-3 border border-[var(--paper-line-strong)] p-4 text-sm leading-relaxed text-[var(--text-soft)]"
              >
                <ShieldAlert
                  aria-hidden="true"
                  className="mt-0.5 h-4 w-4 shrink-0 text-[var(--vermilion-text)]"
                />
                <p>{ILLUSTRATIVE_DISCLAIMER}</p>
              </div>

              <div className="space-y-12">
                {PART_ORDER.map((entry, index) => {
                  const part = caseStudy.parts[entry.key];
                  return (
                    <div key={entry.key} className="space-y-8">
                      <PartBlock partKey={entry.key} index={index} title={entry.label} part={part} />
                      {entry.key === 'detectionLogic' && caseStudy.samples.length > 0 && (
                        <section
                          aria-label="Detection logic samples"
                          className="space-y-5 sm:pl-[5rem]"
                        >
                          <h4 className="font-mono text-[var(--step--1)] uppercase tracking-[0.14em] text-[var(--text-soft)]">
                            Sample artefacts
                          </h4>
                          {caseStudy.samples.map((sample, i) => (
                            <figure key={i} className="slip">
                              <figcaption className="slip__label flex flex-wrap items-baseline justify-between gap-3">
                                <span>{sample.caption}</span>
                                <span className="slip__lang">{sample.language}</span>
                              </figcaption>
                              <pre className="thin-scrollbar overflow-x-auto pt-3">
                                <code>{sample.code}</code>
                              </pre>
                            </figure>
                          ))}
                        </section>
                      )}
                    </div>
                  );
                })}
              </div>

              <footer className="mt-14 flex flex-col gap-5 border-t border-[var(--paper-line-strong)] pt-8 sm:flex-row sm:items-center sm:justify-between">
                <p className="max-w-xl text-xs leading-relaxed text-[var(--text-faint)]">
                  {ILLUSTRATIVE_DISCLAIMER}
                </p>
                <button
                  type="button"
                  onClick={onClose}
                  className="btn btn--ghost self-start sm:self-auto"
                >
                  Back to investigations
                </button>
              </footer>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
