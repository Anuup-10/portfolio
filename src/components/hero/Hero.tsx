import { ArrowRight, Command } from 'lucide-react';
import type { MouseEvent } from 'react';
import type { Owner, SectionId } from '../../content/types';
import { NerveTrace, type TraceNode } from './NerveTrace';

interface HeroProps {
  owner: Owner;
  nodes: TraceNode[];
  active: SectionId | null;
  onNavigate: (id: SectionId) => void;
  onOpenPalette?: () => void;
}

/**
 * Signal Chamber: the ink opening spread. An editorial headline and factual
 * identity sit beside the interactive nerve trace that links the seven
 * narrative sections.
 */
export function Hero({ owner, nodes, active, onNavigate, onOpenPalette }: HeroProps) {
  const handleAnchor = (id: SectionId) => (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    onNavigate(id);
  };

  return (
    <section id="top" aria-labelledby="hero-heading" className="chamber">
      <div className="mx-auto grid w-full max-w-[var(--shell)] items-center gap-12 px-[var(--gutter)] py-16 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-16 lg:py-24">
        <div className="min-w-0">
          <p className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[0.68rem] uppercase tracking-[0.2em] text-[var(--text-invert-soft)]">
            <span className="text-[var(--vermilion-bright)]">{owner.alias}</span>
            <span aria-hidden="true" className="inline-block h-px w-6 bg-[var(--ink-line)]" />
            <span>{owner.tagline}</span>
          </p>

          <h1
            id="hero-heading"
            className="mt-6 font-display text-[length:var(--step-4)] text-[var(--text-invert)]"
            style={{ fontWeight: 380, lineHeight: 1.02 }}
          >
            <span className="block">{owner.headlineLead}</span>{' '}
            <em className="it block text-[var(--vermilion-bright)]">{owner.headlineAccent}</em>
          </h1>

          <p className="mt-7 max-w-[56ch] text-[1.05rem] leading-[1.75] text-[var(--text-invert-soft)] sm:text-[1.12rem]">
            {owner.intro}
          </p>

          {owner.status.openToOpportunities ? (
            <p className="mt-5 inline-flex items-center gap-2 border border-[var(--ink-line)] px-3 py-1.5 font-mono text-[0.68rem] uppercase tracking-[0.14em] text-[var(--text-invert)]">
              <span
                aria-hidden="true"
                className="inline-block h-1.5 w-1.5 rounded-full bg-[var(--teal-bright)]"
              />
              {owner.status.label}
            </p>
          ) : null}

          <div className="mt-9 flex flex-wrap items-center gap-3 sm:gap-4">
            <a
              href="#investigations"
              className="btn btn--signal-invert"
              onClick={handleAnchor('investigations')}
            >
              View investigations
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </a>
            {onOpenPalette ? (
              <button type="button" className="btn btn--ghost-invert" onClick={onOpenPalette}>
                <Command aria-hidden="true" className="h-4 w-4" />
                Jump menu
              </button>
            ) : null}
            <a href="#contact" className="link ml-1 text-[var(--text-invert)]" onClick={handleAnchor('contact')}>
              Get in touch
            </a>
          </div>

          <dl className="mt-12 grid grid-cols-1 gap-x-8 gap-y-5 border-t border-[var(--ink-line)] pt-7 sm:grid-cols-3">
            <div className="min-w-0">
              <dt className="font-mono text-[0.62rem] uppercase tracking-[0.18em] text-[var(--text-invert-soft)]">
                Identity
              </dt>
              <dd className="mt-1.5 text-[0.95rem] text-[var(--text-invert)]">{owner.name}</dd>
            </div>
            <div className="min-w-0">
              <dt className="font-mono text-[0.62rem] uppercase tracking-[0.18em] text-[var(--text-invert-soft)]">
                Based in
              </dt>
              <dd className="mt-1.5 text-[0.95rem] text-[var(--text-invert)]">{owner.location}</dd>
            </div>
            <div className="min-w-0">
              <dt className="font-mono text-[0.62rem] uppercase tracking-[0.18em] text-[var(--text-invert-soft)]">
                Focus
              </dt>
              <dd className="mt-1.5 text-[0.95rem] leading-relaxed text-[var(--text-invert)]">{owner.role}</dd>
            </div>
          </dl>
        </div>

        <div className="min-w-0">
          <NerveTrace nodes={nodes} active={active} onNavigate={onNavigate} />
        </div>
      </div>
    </section>
  );
}
