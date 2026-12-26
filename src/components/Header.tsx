import { Command } from 'lucide-react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { useEffect, useState } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';
import type { SectionEntry } from '../lib/sections';
import type { SectionId } from '../content/types';

interface HeaderProps {
  alias: string;
  sections: SectionEntry[];
  active: SectionId | null;
  onNavigate: (id: SectionId) => void;
  onOpenPalette: () => void;
}

function formatUtcTime(date: Date) {
  const hours = String(date.getUTCHours()).padStart(2, '0');
  const minutes = String(date.getUTCMinutes()).padStart(2, '0');
  return `${hours}:${minutes}`;
}

/**
 * Top instrument strip: logotype (scrolls to top), section readout, scroll
 * progress trace, status LED with UTC clock and the command-palette trigger.
 */
export function Header({ alias, sections, active, onOpenPalette }: HeaderProps) {
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 180, damping: 30, mass: 0.4 });
  const [utc, setUtc] = useState(() => formatUtcTime(new Date()));

  useEffect(() => {
    const timer = window.setInterval(() => setUtc(formatUtcTime(new Date())), 30_000);
    return () => window.clearInterval(timer);
  }, []);

  const activeIndex = active ? sections.findIndex((section) => section.id === active) : -1;
  const activeEntry = activeIndex >= 0 ? sections[activeIndex] : null;
  const total = String(sections.length).padStart(2, '0');
  const current = activeEntry ? String(activeIndex + 1).padStart(2, '0') : '--';

  const goTop = () => {
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
    window.history.replaceState(null, '', `${window.location.pathname}${window.location.search}`);
  };

  return (
    <header className="instrument">
      <div className="mx-auto flex h-full w-full max-w-[var(--shell)] items-center gap-3 px-[var(--gutter)] sm:gap-5">
        <button
          type="button"
          className="instrument-brand inline-flex min-h-11 shrink-0 items-center gap-1 font-mono text-[0.76rem] font-semibold uppercase tracking-[0.14em] text-[var(--text-invert)] sm:text-[0.82rem]"
          onClick={goTop}
        >
          <span>{alias}</span>
          <span aria-hidden="true" className="text-[var(--vermilion-bright)]">
            ▍
          </span>
        </button>

        <p className="instrument-readout min-w-0 flex-1 truncate font-mono text-[0.66rem] uppercase tracking-[0.16em] text-[var(--text-invert-soft)] sm:text-[0.72rem]">
          <span>
            § {current}/{total}
          </span>
          {activeEntry ? (
            <>
              <span aria-hidden="true" className="mx-1.5 text-[var(--vermilion-bright)] sm:mx-2">
                ·
              </span>
              <span className="hidden text-[var(--text-invert)] sm:inline">
                {activeEntry.label.toUpperCase()}
              </span>
            </>
          ) : null}
        </p>

        <span className="instrument-status hidden shrink-0 items-center gap-2 font-mono text-[0.68rem] uppercase tracking-[0.14em] text-[var(--text-invert-soft)] md:inline-flex">
          <span
            aria-hidden="true"
            className="inline-block h-1.5 w-1.5 rounded-full bg-[var(--teal-bright)]"
            style={reduced ? undefined : { animation: 'ledger-blink 2.4s steps(1, end) infinite' }}
          />
          <span>UTC {utc}</span>
        </span>

        <button
          type="button"
          className="instrument-trigger inline-flex min-h-11 shrink-0 items-center gap-2 border border-[var(--ink-line)] px-2.5 font-mono text-[0.66rem] uppercase tracking-[0.12em] text-[var(--text-invert)] sm:px-3"
          onClick={onOpenPalette}
          aria-label="Open command palette"
        >
          <Command aria-hidden="true" className="h-3.5 w-3.5 text-[var(--vermilion-bright)]" />
          <span className="hidden lg:inline">Jump</span>
          <kbd
            aria-hidden="true"
            className="hidden rounded-[2px] border border-[var(--ink-line)] px-1.5 py-0.5 text-[0.6rem] text-[var(--text-invert-soft)] sm:inline-block"
          >
            /
          </kbd>
        </button>
      </div>

      <div className="instrument-trace absolute inset-x-0 bottom-0 h-px" aria-hidden="true">
        <motion.span
          className="block h-full w-full origin-left bg-[var(--vermilion-bright)]"
          style={{ scaleX: reduced ? scrollYProgress : smoothProgress }}
        />
      </div>
    </header>
  );
}
