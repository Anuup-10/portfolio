import { useEffect, useRef } from 'react';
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

const PART_ORDER: { key: keyof CaseStudy['parts']; label: string }[] = [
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

function PartBlock({ index, title, part }: { index: number; title: string; part: DossierPart }) {
  return (
    <section className="hairline-t pt-8" aria-labelledby={`dossier-part-${index}`}>
      <div className="grid gap-4 sm:grid-cols-[4.5rem_1fr] sm:gap-6">
        <span aria-hidden="true" className="display-numeral text-2xl text-mint/80">
          {String(index + 1).padStart(2, '0')}
        </span>
        <div>
          <h3 id={`dossier-part-${index}`} className="font-display text-2xl text-chalk">
            {title}
          </h3>
          <p className="sr-only">{part.label}</p>
          <div className="mt-3 space-y-4 text-[0.975rem] leading-[1.75] text-chalk/85">
            {part.paragraphs.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>
          {part.bullets && part.bullets.length > 0 && (
            <ul className="mt-4 space-y-2.5" role="list">
              {part.bullets.map((bullet, i) => (
                <li key={i} className="flex gap-3 text-[0.95rem] leading-relaxed text-chalk/85">
                  <span aria-hidden="true" className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-mint" />
                  {bullet}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}

export function DossierOverlay({ caseStudy, onClose }: DossierOverlayProps) {
  const reduced = useReducedMotion();
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const restoreRef = useRef<HTMLElement | null>(null);

  useLockBodyScroll(caseStudy !== null);

  useEffect(() => {
    if (!caseStudy) return;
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

  const titleId = caseStudy ? `dossier-title-${caseStudy.id}` : undefined;

  return createPortal(
    <AnimatePresence>
      {caseStudy && (
        <motion.div
          className="fixed inset-0 z-[70] overflow-y-auto bg-obsidian/92 backdrop-blur-sm"
          initial={reduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reduced ? undefined : { opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={(event) => {
            if (event.target === event.currentTarget) onClose();
          }}
        >
          <div className="flex min-h-full items-start justify-center px-3 py-6 sm:px-6 sm:py-10">
            <motion.div
              ref={dialogRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby={titleId}
              className="surface relative w-full max-w-4xl p-5 sm:p-10"
              initial={reduced ? false : { opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduced ? undefined : { opacity: 0, y: 18 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="sticky top-0 z-10 -mx-5 -mt-5 mb-8 flex items-center justify-between border-b border-[var(--hairline)] bg-panel/95 px-5 py-3 backdrop-blur sm:-mx-10 sm:-mt-10 sm:px-10">
                <p className="eyebrow text-mint">
                  {caseStudy.code} · Dossier
                </p>
                <button
                  ref={closeRef}
                  type="button"
                  onClick={onClose}
                  aria-label={`Close ${caseStudy.code} dossier`}
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--hairline-strong)] px-4 py-2 font-mono text-xs uppercase tracking-widest text-chalk transition-colors hover:border-mint hover:text-mint"
                >
                  <X aria-hidden="true" className="h-4 w-4" />
                  Close
                </button>
              </div>

              <header>
                <p className="eyebrow text-ash/70">{caseStudy.discipline}</p>
                <h2
                  id={titleId}
                  className="mt-3 font-display text-[clamp(2rem,4.5vw,3.25rem)] leading-[1.05] text-chalk"
                >
                  {caseStudy.title}
                </h2>
                <p className="mt-3 text-lg text-ash">{caseStudy.subtitle}</p>
              </header>

              <p className="mt-6 flex gap-3 rounded-xl border border-ice/25 bg-ice/[0.06] p-4 text-sm leading-relaxed text-ash">
                <ShieldAlert aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-ice" />
                <span>{ILLUSTRATIVE_DISCLAIMER}</span>
              </p>

              <div className="mt-10 space-y-10">
                {PART_ORDER.map((entry, index) => {
                  const part = caseStudy.parts[entry.key];
                  return (
                    <div key={entry.key} className="space-y-10">
                      <PartBlock index={index} title={entry.label} part={part} />
                      {entry.key === 'detectionLogic' && caseStudy.samples.length > 0 && (
                        <section aria-label="Detection logic samples" className="space-y-5 sm:pl-[5.5rem]">
                          <h4 className="eyebrow text-ash/80">Sample artefacts</h4>
                          {caseStudy.samples.map((sample, i) => (
                            <figure key={i} className="overflow-hidden rounded-xl border border-[var(--hairline-strong)] bg-obsidian">
                              <figcaption className="flex items-center justify-between gap-3 border-b border-[var(--hairline)] px-4 py-2.5">
                                <span className="text-xs text-chalk/80">{sample.caption}</span>
                                <span className="font-mono text-[0.6rem] uppercase tracking-[0.18em] text-mint/80">
                                  {sample.language}
                                </span>
                              </figcaption>
                              <pre className="thin-scrollbar overflow-x-auto p-4 font-mono text-[0.78rem] leading-relaxed text-chalk/90">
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

              <footer className="hairline-t mt-12 flex flex-col gap-4 pt-8 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs text-ash/70">{ILLUSTRATIVE_DISCLAIMER}</p>
                <button type="button" onClick={onClose} className="btn-secondary self-start sm:self-auto">
                  Back to investigations
                </button>
              </footer>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
