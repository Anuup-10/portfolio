import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { Command, Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { SectionId } from '../content/types';
import { useLockBodyScroll } from '../hooks/useLockBodyScroll';
import { useReducedMotion } from '../hooks/useReducedMotion';
import type { SectionEntry } from '../lib/sections';

interface HeaderProps {
  alias: string;
  sections: SectionEntry[];
  active: SectionId | null;
  onNavigate: (id: SectionId) => void;
  onOpenPalette: () => void;
}

export function Header({ alias, sections, active, onNavigate, onOpenPalette }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 180, damping: 30, mass: 0.4 });
  useLockBodyScroll(menuOpen);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  const go = (id: SectionId) => {
    setMenuOpen(false);
    onNavigate(id);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="border-b border-[var(--hairline)] bg-obsidian/80 backdrop-blur-md supports-[backdrop-filter]:bg-obsidian/65">
        <div className="wrap flex h-16 items-center justify-between gap-4">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              setMenuOpen(false);
              window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
            }}
            className="group inline-flex items-baseline gap-1.5 font-mono text-sm font-medium tracking-[0.18em] text-chalk"
            aria-label={`${alias} — back to top`}
          >
            <span aria-hidden="true" className="text-mint">[</span>
            <span>{alias}</span>
            <span aria-hidden="true" className="text-mint">]</span>
          </a>

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-5 xl:gap-7">
              {sections.map((section) => {
                const isActive = active === section.id;
                return (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      aria-current={isActive ? 'location' : undefined}
                      onClick={(e) => {
                        e.preventDefault();
                        go(section.id);
                      }}
                      className={`relative inline-flex items-baseline gap-1.5 font-mono text-[0.66rem] uppercase tracking-[0.15em] transition-colors ${
                        isActive ? 'text-mint' : 'text-ash hover:text-chalk'
                      }`}
                    >
                      <span className="text-[0.58rem] text-ash/55">{section.number}</span>
                      <span>{section.label}</span>
                      {isActive && (
                        <span aria-hidden="true" className="absolute -bottom-2 left-0 right-0 h-px bg-mint" />
                      )}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onOpenPalette}
              className="hidden items-center gap-2 rounded-full border border-[var(--hairline-strong)] px-3 py-1.5 font-mono text-[0.66rem] uppercase tracking-[0.14em] text-ash transition-colors hover:border-mint/50 hover:text-chalk sm:inline-flex"
              aria-label="Open command palette"
            >
              <Command aria-hidden="true" size={13} />
              <span>Jump</span>
              <kbd className="rounded border border-[var(--hairline-strong)] px-1.5 py-px text-[0.6rem] text-ash/80">/</kbd>
            </button>
            <button
              type="button"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--hairline-strong)] text-chalk lg:hidden"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              onClick={() => setMenuOpen((v) => !v)}
            >
              {menuOpen ? <X aria-hidden="true" size={18} /> : <Menu aria-hidden="true" size={18} />}
            </button>
          </div>
        </div>
        {!reduced && (
          <motion.div
            aria-hidden="true"
            className="h-px origin-left bg-mint/80"
            style={{ scaleX: progress }}
          />
        )}
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            initial={reduced ? false : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-b border-[var(--hairline)] bg-obsidian/97 backdrop-blur-md lg:hidden"
          >
            <nav aria-label="Mobile" className="wrap py-6">
              <ul className="grid gap-1">
                {sections.map((section) => (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      aria-current={active === section.id ? 'location' : undefined}
                      onClick={(e) => {
                        e.preventDefault();
                        go(section.id);
                      }}
                      className={`flex items-baseline justify-between border-b border-[var(--hairline)] py-3.5 ${
                        active === section.id ? 'text-mint' : 'text-chalk'
                      }`}
                    >
                      <span className="font-display text-2xl">{section.label}</span>
                      <span className="font-mono text-xs tracking-[0.16em] text-ash/70">{section.number}</span>
                    </a>
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  onOpenPalette();
                }}
                className="btn-secondary mt-6 w-full justify-center"
              >
                <Command aria-hidden="true" size={15} />
                Open command palette
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
