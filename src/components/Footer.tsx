import { ArrowUp } from 'lucide-react';
import type { Owner } from '../content/types';
import type { SectionEntry } from '../lib/sections';

interface FooterProps {
  owner: Owner;
  sections: SectionEntry[];
  onNavigate: (hash: string) => void;
  onOpenPalette: () => void;
  onOpenDiagnostics: () => void;
}

export function Footer({ owner, sections, onNavigate, onOpenPalette, onOpenDiagnostics }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-[var(--hairline)] pb-10 pt-16">
      <div className="wrap">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-mono text-sm tracking-[0.18em] text-chalk">[{owner.alias}]</p>
            <p className="mt-4 max-w-sm font-display text-2xl leading-snug text-chalk/85">{owner.tagline}</p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-ash">
              {owner.name} · {owner.location}. A static, self-contained portfolio with no third-party tracking.
            </p>
          </div>

          <nav aria-label="Footer" className="md:col-span-4 md:col-start-7">
            <p className="eyebrow text-ash/70">Sections</p>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2" role="list">
              {sections.map((s) => (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(`#${s.id}`);
                    }}
                    className="link text-sm"
                  >
                    <span className="font-mono text-[0.7rem] text-mint">{s.number}</span> {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-2 md:col-start-11">
            <p className="eyebrow text-ash/70">Quick actions</p>
            <div className="mt-4 flex flex-col items-start gap-3">
              <button type="button" onClick={onOpenPalette} className="link text-sm">
                Jump menu <kbd className="ml-1 rounded border border-[var(--hairline-strong)] px-1.5 py-0.5 font-mono text-[0.65rem] text-ash">/</kbd>
              </button>
              <a
                href="#top"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('#top');
                }}
                className="link inline-flex items-center gap-1.5 text-sm"
              >
                <ArrowUp aria-hidden="true" className="h-3.5 w-3.5" />
                Back to top
              </a>
            </div>
          </div>
        </div>

        <div className="hairline-t mt-14 flex flex-col gap-4 pt-6 text-xs text-ash/70 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {owner.name}. All sample investigation data on this site is illustrative and sanitised.
          </p>
          <button
            type="button"
            onClick={onOpenDiagnostics}
            className="link inline-flex items-center gap-2 font-mono text-[0.7rem] tracking-wider text-ash/60 hover:text-mint"
            aria-label="Open technical diagnostics panel"
          >
            <span aria-hidden="true" className="inline-block h-1.5 w-1.5 rounded-full bg-mint/70" />
            sys://diagnostics
          </button>
        </div>
      </div>
    </footer>
  );
}
