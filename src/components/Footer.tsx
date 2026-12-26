import { ArrowUp, Command, ExternalLink, Terminal } from 'lucide-react';
import type { MouseEvent } from 'react';
import type { Owner } from '../content/types';
import { ILLUSTRATIVE_DISCLAIMER } from '../content/portfolio';
import type { SectionEntry } from '../lib/sections';

interface FooterProps {
  owner: Owner;
  sections: SectionEntry[];
  onNavigate: (hash: string) => void;
  onOpenPalette: () => void;
  onOpenDiagnostics: () => void;
}

const GITHUB_LINKS = [
  { label: 'GitHub — Anuup-10', href: 'https://github.com/Anuup-10' },
  { label: 'artex-target', href: 'https://github.com/Anuup-10/artex-target' },
  { label: 'artex-defence', href: 'https://github.com/Anuup-10/artex-defence' },
] as const;

/**
 * Ink "Vault": logotype and positioning line, full section index, verified
 * external links, disclaimer stamp, colophon and back-to-top.
 */
export function Footer({ owner, sections, onNavigate, onOpenPalette, onOpenDiagnostics }: FooterProps) {
  const year = new Date().getFullYear();

  const handleSectionLink = (id: string) => (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    onNavigate(`#${id}`);
  };

  return (
    <footer className="bg-[var(--ink)] text-[var(--text-invert)]">
      <div className="mx-auto w-full max-w-[var(--shell)] px-[var(--gutter)] pb-10 pt-16 sm:pt-20">
        <div className="grid gap-12 border-b border-[var(--ink-line)] pb-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <a
              href="#top"
              className="inline-flex items-center gap-1 font-mono text-[0.95rem] font-semibold uppercase tracking-[0.14em] text-[var(--text-invert)]"
              onClick={handleSectionLink('top')}
            >
              <span>{owner.alias}</span>
              <span aria-hidden="true" className="text-[var(--vermilion-bright)]">
                ▍
              </span>
            </a>
            <p className="mt-4 max-w-[38ch] font-display text-[length:var(--step-2)] leading-[1.15] text-[var(--text-invert)]">
              {owner.tagline}
            </p>
            <p className="mt-3 max-w-[46ch] text-[0.92rem] leading-relaxed text-[var(--text-invert-soft)]">
              {owner.name} · {owner.location}. Static, self-contained portfolio with no third-party
              tracking.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button type="button" className="btn btn--ghost-invert" onClick={onOpenPalette}>
                <Command aria-hidden="true" className="h-4 w-4" />
                Jump menu
              </button>
              <button
                type="button"
                className="inline-flex min-h-10 items-center gap-2 border border-[var(--ink-line)] px-3 font-mono text-[0.68rem] uppercase tracking-[0.14em] text-[var(--text-invert-soft)]"
                onClick={onOpenDiagnostics}
                aria-label="Open technical diagnostics panel"
              >
                <Terminal aria-hidden="true" className="h-3.5 w-3.5" />
                <span aria-hidden="true">sys://diagnostics</span>
              </button>
            </div>
          </div>

          <nav className="lg:col-span-4 lg:col-start-7" aria-label="Section index">
            <h2 className="font-mono text-[0.66rem] uppercase tracking-[0.2em] text-[var(--text-invert-soft)]">
              Section index
            </h2>
            <ul className="mt-5 grid grid-cols-1 gap-x-6 gap-y-1.5 sm:grid-cols-2" role="list">
              {sections.map((section) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    onClick={handleSectionLink(section.id)}
                    className="group inline-flex min-h-8 items-baseline gap-3 text-[0.92rem] text-[var(--text-invert)] hover:text-[var(--vermilion-bright)]"
                  >
                    <span aria-hidden="true" className="font-mono text-[0.66rem] text-[var(--text-invert-soft)]">
                      {section.number}
                    </span>
                    <span>{section.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-3 lg:col-start-11">
            <h2 className="font-mono text-[0.66rem] uppercase tracking-[0.2em] text-[var(--text-invert-soft)]">
              Source &amp; code
            </h2>
            <ul className="mt-5 space-y-2.5" role="list">
              {GITHUB_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-start gap-1.5 text-[0.9rem] leading-snug text-[var(--text-invert)] underline decoration-[var(--ink-line)] underline-offset-4 hover:text-[var(--vermilion-bright)]"
                  >
                    <span>{link.label}</span>
                    <ExternalLink aria-hidden="true" className="mt-1 h-3 w-3 shrink-0" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-5 border-b border-[var(--ink-line)] py-8 sm:flex-row sm:items-start sm:gap-6">
          <span className="stamp stamp--vermilion w-fit shrink-0">ILLUSTRATIVE</span>
          <p className="max-w-[86ch] text-[0.84rem] leading-[1.7] text-[var(--text-invert-soft)]">
            {ILLUSTRATIVE_DISCLAIMER}
          </p>
        </div>

        <div className="flex flex-col-reverse gap-4 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-[var(--text-invert-soft)]">
            © {year} {owner.name}
          </p>
          <a
            href="#top"
            onClick={handleSectionLink('top')}
            className="inline-flex min-h-10 w-fit items-center gap-2 font-mono text-[0.68rem] uppercase tracking-[0.16em] text-[var(--text-invert)] hover:text-[var(--vermilion-bright)]"
          >
            <ArrowUp aria-hidden="true" className="h-3.5 w-3.5" />
            <span>Back to top</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
