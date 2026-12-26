import { useEffect, useId, useMemo, useRef, useState, type KeyboardEvent as ReactKeyboardEvent } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Activity, CornerDownLeft, Search, Terminal } from 'lucide-react';
import type { SectionId } from '../content/types';
import type { SectionEntry } from '../lib/sections';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { useLockBodyScroll } from '../hooks/useLockBodyScroll';

interface PaletteCommand {
  id: string;
  label: string;
  alias: string;
  keywords: string;
  hint: string;
  group: 'Sections' | 'System';
  run: () => void;
}

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  sections: SectionEntry[];
  onNavigate: (id: SectionId) => void;
  onOpenDiagnostics: () => void;
  onNotify: (message: string) => void;
}

const SECTION_ALIASES: Record<SectionId, string> = {
  identity: '/about',
  intelligence: '/skills',
  investigations: '/investigations',
  response: '/ir',
  projects: '/projects',
  journey: '/journey',
  education: '/education',
  certifications: '/certifications',
  contact: '/contact',
};

/** Extra aliases that should resolve to a section without changing its primary alias. */
const SECTION_EXTRA_KEYWORDS: Partial<Record<SectionId, string>> = {
  response: 'response incident-response incident response ir night shift',
};

export function CommandPalette({
  open,
  onClose,
  sections,
  onNavigate,
  onOpenDiagnostics,
  onNotify,
}: CommandPaletteProps) {
  const reduced = useReducedMotion();
  useLockBodyScroll(open);
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listId = useId();
  const optionId = (index: number) => `${listId}-opt-${index}`;

  const commands = useMemo<PaletteCommand[]>(() => {
    const sectionCommands: PaletteCommand[] = sections.map((s) => ({
      id: `section-${s.id}`,
      label: s.heading,
      alias: SECTION_ALIASES[s.id],
      keywords: `${s.number} ${s.label} ${s.id} ${s.heading} ${SECTION_EXTRA_KEYWORDS[s.id] ?? ''}`,
      hint: `Go to section ${s.number}`,
      group: 'Sections',
      run: () => onNavigate(s.id),
    }));

    const systemCommands: PaletteCommand[] = [
      {
        id: 'system-diagnostics',
        label: 'Open diagnostics panel',
        alias: '/signal',
        keywords: 'diagnostics diagnostics technical info signal system',
        hint: 'System',
        group: 'System',
        run: onOpenDiagnostics,
      },
      {
        id: 'system-whoami',
        label: 'whoami',
        alias: '/whoami',
        keywords: 'whoami identity owner',
        hint: 'Outputs a short note',
        group: 'System',
        run: () => onNotify('anup.bhandari — cybersecurity enthusiast, SOC / SIEM / network security.'),
      },
      {
        id: 'system-ping',
        label: 'ping',
        alias: '/ping',
        keywords: 'ping pong connectivity',
        hint: 'Outputs a short note',
        group: 'System',
        run: () => onNotify('pong — the site is static and fully client-side.'),
      },
      {
        id: 'system-help',
        label: 'Show shortcuts',
        alias: '/help',
        keywords: 'help shortcuts keys keyboard',
        hint: 'Keyboard reference',
        group: 'System',
        run: () => onNotify('Press / or Ctrl+K for this menu, Escape to close panels, and try the arrow keys inside a menu.'),
      },
    ];

    return [...sectionCommands, ...systemCommands];
  }, [sections, onNavigate, onOpenDiagnostics, onNotify]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase().replace(/^\//, '');
    if (!q) return commands;
    const matches = commands.filter((c) =>
      `${c.label} ${c.alias} ${c.keywords} ${c.group}`.toLowerCase().includes(q),
    );
    // An exact alias match (for example "/signal") should always be the first result.
    return matches.sort((a, b) => Number(b.alias.slice(1) === q) - Number(a.alias.slice(1) === q));
  }, [commands, query]);

  useEffect(() => {
    if (!open) return;
    setQuery('');
    setActiveIndex(0);
    const previous = document.activeElement as HTMLElement | null;
    const focusTimer = window.setTimeout(() => inputRef.current?.focus(), 20);
    return () => {
      window.clearTimeout(focusTimer);
      previous?.focus?.();
    };
  }, [open]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        event.preventDefault();
        event.stopPropagation();
        onClose();
      }
    }
    document.addEventListener('keydown', onKeyDown, true);
    return () => document.removeEventListener('keydown', onKeyDown, true);
  }, [open, onClose]);

  function runCommand(command: PaletteCommand | undefined) {
    if (!command) return;
    onClose();
    command.run();
  }

  function onInputKeyDown(event: ReactKeyboardEvent<HTMLInputElement>) {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setActiveIndex((i) => (filtered.length === 0 ? 0 : (i + 1) % filtered.length));
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActiveIndex((i) => (filtered.length === 0 ? 0 : (i - 1 + filtered.length) % filtered.length));
    } else if (event.key === 'Enter') {
      event.preventDefault();
      runCommand(filtered[activeIndex]);
    } else if (event.key === 'Home') {
      event.preventDefault();
      setActiveIndex(0);
    } else if (event.key === 'End') {
      event.preventDefault();
      setActiveIndex(Math.max(0, filtered.length - 1));
    }
  }

  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[80] flex items-start justify-center bg-[rgba(20,17,14,0.82)] px-4 pt-[12vh] sm:pt-[16vh]"
          initial={reduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reduced ? undefined : { opacity: 0 }}
          transition={{ duration: 0.16 }}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) onClose();
          }}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Command palette"
            className="slip slip--raised w-full max-w-xl text-[var(--text-invert)]"
            style={{ padding: 0, overflow: 'hidden' }}
            initial={reduced ? false : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="slip__label border-b border-[var(--ink-line)] px-4 py-2.5">
              <span
                aria-hidden="true"
                className="inline-block h-2 w-2 shrink-0 bg-[var(--vermilion-bright)]"
              />
              PALETTE — COMMAND INDEX
              <span className="ml-auto text-[var(--text-invert-soft)]">ANUP.EXE</span>
            </div>

            <div className="flex items-center gap-3 border-b border-[var(--ink-line)] px-4 py-3">
              <Search aria-hidden="true" className="h-4 w-4 shrink-0 text-[var(--vermilion-bright)]" />
              <input
                ref={inputRef}
                type="text"
                role="combobox"
                aria-expanded="true"
                aria-controls={listId}
                aria-autocomplete="list"
                aria-activedescendant={filtered[activeIndex] ? optionId(activeIndex) : undefined}
                aria-label="Search sections and commands"
                autoComplete="off"
                spellCheck={false}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={onInputKeyDown}
                placeholder="Jump to a section — try /skills or /ir"
                className="w-full bg-transparent text-[0.95rem] text-[var(--text-invert)] placeholder:text-[var(--text-invert-soft)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--vermilion-bright)]"
              />
              <kbd className="chip hidden shrink-0 sm:inline">Esc</kbd>
            </div>

            <ul
              id={listId}
              role="listbox"
              aria-label="Commands"
              className="thin-scrollbar max-h-[52vh] overflow-y-auto p-2"
            >
              {filtered.length === 0 && (
                <li className="px-3 py-8 text-center text-sm text-[var(--text-invert-soft)]">
                  No matches. Try a section name such as “projects”.
                </li>
              )}
              {filtered.map((command, index) => {
                const isActive = index === activeIndex;
                const Icon = command.group === 'System' ? Terminal : Search;
                return (
                  <li
                    key={command.id}
                    id={optionId(index)}
                    role="option"
                    aria-selected={isActive}
                    onMouseMove={() => setActiveIndex(index)}
                    onMouseDown={(event) => {
                      event.preventDefault();
                      runCommand(command);
                    }}
                    className={`flex cursor-pointer items-center gap-3 border-l-2 px-3 py-2.5 ${
                      isActive
                        ? 'border-[var(--vermilion-bright)] bg-[var(--ink)] text-[var(--text-invert)]'
                        : 'border-transparent text-[var(--text-invert-soft)]'
                    }`}
                  >
                    <Icon
                      aria-hidden="true"
                      className={`h-4 w-4 shrink-0 ${
                        isActive ? 'text-[var(--vermilion-bright)]' : 'text-[var(--text-invert-soft)]'
                      }`}
                    />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-medium">{command.label}</span>
                      <span className="block truncate font-mono text-[0.7rem] text-[var(--text-invert-soft)]">
                        {command.alias} · {command.hint}
                      </span>
                    </span>
                    {isActive && (
                      <CornerDownLeft
                        aria-hidden="true"
                        className="h-3.5 w-3.5 shrink-0 text-[var(--teal-bright)]"
                      />
                    )}
                  </li>
                );
              })}
            </ul>

            <div className="flex items-center justify-between gap-3 border-t border-[var(--ink-line)] px-4 py-2.5 font-mono text-[0.68rem] text-[var(--text-invert-soft)]">
              <span className="inline-flex items-center gap-1.5">
                <Activity aria-hidden="true" className="h-3 w-3 text-[var(--teal-bright)]" />
                {filtered.length} command{filtered.length === 1 ? '' : 's'}
              </span>
              <span aria-hidden="true">↑↓ navigate · ↵ select</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
