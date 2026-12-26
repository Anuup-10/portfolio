import { useEffect, useState } from 'react';
import type { SectionId } from '../content/types';

/**
 * Returns the id of the section currently occupying the viewport's upper half.
 * Falls back to the first id when IntersectionObserver is unavailable.
 */
export function useScrollSpy(ids: SectionId[], offset = 0.35): SectionId | null {
  const [active, setActive] = useState<SectionId | null>(ids[0] ?? null);
  const key = ids.join(',');

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    if (elements.length === 0) return;

    const visible = new Map<string, number>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.set(entry.target.id, entry.intersectionRatio);
          else visible.delete(entry.target.id);
        }
        if (visible.size === 0) return;
        // Prefer the visible section that appears earliest in document order.
        const best = ids.find((id) => visible.has(id));
        if (best) setActive(best);
      },
      {
        rootMargin: `-${Math.round(offset * 100)}% 0px -${Math.round((1 - offset - 0.15) * 100)}% 0px`,
        threshold: [0, 0.1, 0.25, 0.5, 0.75, 1],
      },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, offset]);

  return active;
}
