import { AnimatePresence, motion } from 'framer-motion';
import { useEffect } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface ToastProps {
  message: string | null;
  onDismiss: () => void;
}

/**
 * Ink "slip" notification, anchored bottom-left above the page. Announced via
 * the live region and auto-dismissed after a short read window.
 */
export function Toast({ message, onDismiss }: ToastProps) {
  const reduced = useReducedMotion();

  useEffect(() => {
    if (!message) return;
    const timer = window.setTimeout(onDismiss, 3600);
    return () => window.clearTimeout(timer);
  }, [message, onDismiss]);

  return (
    <div
      role="status"
      aria-live="polite"
      className="pointer-events-none fixed bottom-5 left-4 right-4 z-[85] flex justify-start sm:bottom-6 sm:left-6 sm:right-auto sm:max-w-md"
    >
      <AnimatePresence>
        {message ? (
          <motion.p
            key={message}
            className="slip pointer-events-auto max-w-md bg-[var(--ink-raised)] text-[var(--text-invert)]"
            initial={reduced ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? undefined : { opacity: 0, y: 8 }}
            transition={{ duration: reduced ? 0 : 0.2, ease: 'easeOut' }}
          >
            <span
              aria-hidden="true"
              className="slip__label font-mono text-[0.6rem] uppercase tracking-[0.2em] text-[var(--vermilion-bright)]"
            >
              Signal
            </span>
            <span className="block text-[0.92rem] leading-relaxed">{message}</span>
          </motion.p>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
