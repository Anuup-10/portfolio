import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { useLockBodyScroll } from '../hooks/useLockBodyScroll';

interface DiagnosticsPanelProps {
  open: boolean;
  onClose: () => void;
}

const SHORTCUTS: [string, string][] = [
  ['/', 'Open the jump menu (when not typing in a field)'],
  ['Ctrl / ⌘ + K', 'Open the jump menu from anywhere'],
  ['Esc', 'Close a dossier, menu, or panel'],
  ['G then H', 'Return to the top of the page'],
  ['↑ ↓ ↵', 'Move through and run commands in the jump menu'],
];

function readEnv() {
  return {
    mode: import.meta.env.MODE,
    base: import.meta.env.BASE_URL,
    viewport: `${window.innerWidth} × ${window.innerHeight}`,
    dpr: String(Math.min(window.devicePixelRatio || 1, 2)),
    timezone: Intl.DateTimeFormat().resolvedOptions().timeZone || 'unknown',
    language: navigator.language || 'unknown',
    online: navigator.onLine ? 'online' : 'offline',
    coarsePointer: window.matchMedia('(pointer: coarse)').matches ? 'touch / coarse' : 'fine pointer',
    canvas: document.createElement('canvas').getContext?.('2d') ? 'supported' : 'unavailable',
    userAgent: navigator.userAgent,
  };
}

export function DiagnosticsPanel({ open, onClose }: DiagnosticsPanelProps) {
  const reduced = useReducedMotion();
  useLockBodyScroll(open);
  const [env, setEnv] = useState<ReturnType<typeof readEnv> | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement as HTMLElement | null;
    setEnv(readEnv());
    const raf = window.requestAnimationFrame(() => closeRef.current?.focus());

    function refresh() {
      setEnv(readEnv());
    }
    window.addEventListener('resize', refresh);
    window.addEventListener('online', refresh);
    window.addEventListener('offline', refresh);

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        event.preventDefault();
        event.stopPropagation();
        onClose();
      }
    }
    document.addEventListener('keydown', onKeyDown, true);

    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener('resize', refresh);
      window.removeEventListener('online', refresh);
      window.removeEventListener('offline', refresh);
      document.removeEventListener('keydown', onKeyDown, true);
      previous?.focus?.();
    };
  }, [open, onClose]);

  if (typeof document === 'undefined') return null;

  const rows: [string, string][] = env
    ? [
        ['build mode', env.mode],
        ['base path', env.base],
        ['viewport', env.viewport],
        ['device pixel ratio', env.dpr],
        ['reduced motion', reduced ? 'requested' : 'not requested'],
        ['colour scheme', window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'],
        ['pointer', env.coarsePointer],
        ['canvas renderer', env.canvas],
        ['timezone', env.timezone],
        ['language', env.language],
        ['network', env.online],
        ['tracking', 'none — no third-party scripts or analytics'],
      ]
    : [];

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[75] flex justify-end bg-[rgba(20,17,14,0.78)]"
          initial={reduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reduced ? undefined : { opacity: 0 }}
          transition={{ duration: 0.16 }}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) onClose();
          }}
        >
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-labelledby="diagnostics-title"
            className="thin-scrollbar h-full w-full max-w-md overflow-y-auto border-l border-[var(--ink-line)] bg-[var(--ink)] p-6 text-[var(--text-invert)] sm:p-8"
            initial={reduced ? false : { x: 32, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={reduced ? undefined : { x: 24, opacity: 0 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-mono text-[var(--step--2,0.72rem)] uppercase tracking-[0.14em] text-[var(--vermilion-bright)]">
                  sys://diagnostics
                </p>
                <h2
                  id="diagnostics-title"
                  className="mt-2 font-display text-3xl text-[var(--text-invert)]"
                >
                  Technical readout
                </h2>
              </div>
              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                aria-label="Close diagnostics panel"
                className="shrink-0 border border-[var(--ink-line)] p-2 text-[var(--text-invert-soft)] hover:border-[var(--vermilion-bright)] hover:text-[var(--vermilion-bright)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--vermilion-bright)]"
              >
                <X aria-hidden="true" className="h-4 w-4" />
              </button>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-[var(--text-invert-soft)]">
              A small hidden panel for the curious. Everything here is read locally in your browser — nothing is
              transmitted or stored.
            </p>

            <h3 className="mt-8 font-mono text-[var(--step--2,0.72rem)] uppercase tracking-[0.14em] text-[var(--text-invert-soft)]">
              Environment
            </h3>
            <div className="slip slip--raised mt-3 text-[var(--text-invert)]" style={{ overflowX: 'hidden' }}>
              <div className="slip__label border-b border-[var(--ink-line)] pb-2">
                <span
                  aria-hidden="true"
                  className="inline-block h-2 w-2 shrink-0 bg-[var(--vermilion-bright)]"
                />
                READOUT — LOCAL ENVIRONMENT
                <span className="ml-auto text-[var(--teal-bright)]">{env ? 'LIVE' : '…'}</span>
              </div>
              <dl className="mt-1 font-mono text-[0.78rem]">
                {rows.map(([key, value]) => (
                  <div key={key} className="flex justify-between gap-6 border-b border-[var(--ink-line)] py-2">
                    <dt className="shrink-0 text-[var(--text-invert-soft)]">{key}</dt>
                    <dd className="break-words text-right text-[var(--text-invert)]">{value}</dd>
                  </div>
                ))}
                {env && (
                  <div className="py-2">
                    <dt className="text-[var(--text-invert-soft)]">user agent</dt>
                    <dd className="mt-1 break-words text-[var(--text-invert-soft)]">{env.userAgent}</dd>
                  </div>
                )}
              </dl>
            </div>

            <h3 className="mt-8 font-mono text-[var(--step--2,0.72rem)] uppercase tracking-[0.14em] text-[var(--text-invert-soft)]">
              Keyboard
            </h3>
            <dl className="mt-3 text-sm">
              {SHORTCUTS.map(([keys, description]) => (
                <div key={keys} className="flex gap-4 border-b border-[var(--ink-line)] py-2.5">
                  <dt className="w-28 shrink-0">
                    <span className="chip inline-block text-[var(--teal-bright)]">{keys}</span>
                  </dt>
                  <dd className="text-[var(--text-invert-soft)]">{description}</dd>
                </div>
              ))}
            </dl>

            <p className="mt-8 font-mono text-[0.7rem] leading-relaxed text-[var(--text-invert-soft)]">
              // no cookies · no analytics · no third-party requests
            </p>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
