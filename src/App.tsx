import { useCallback, useEffect, useState } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { Hero } from './components/hero/Hero';
import type { TraceNode } from './components/hero/NerveTrace';
import { CommandPalette } from './components/CommandPalette';
import { DiagnosticsPanel } from './components/DiagnosticsPanel';
import { Toast } from './components/Toast';
import { SkipLink } from './components/ui/SkipLink';
import { ContactSection } from './components/sections/ContactSection';
import { CertificationsSection } from './components/sections/CertificationsSection';
import { EducationSection } from './components/sections/EducationSection';
import { IdentitySection } from './components/sections/IdentitySection';
import { IntelligenceSection } from './components/sections/IntelligenceSection';
import { InvestigationsSection } from './components/sections/InvestigationsSection';
import { JourneySection } from './components/sections/JourneySection';
import { ProjectsSection } from './components/sections/ProjectsSection';
import { ResponseSection } from './components/sections/ResponseSection';
import { portfolio } from './content/portfolio';
import type { SectionId } from './content/types';
import { useReducedMotion } from './hooks/useReducedMotion';
import { useScrollSpy } from './hooks/useScrollSpy';
import { getNodeSections, getSections, type SectionEntry } from './lib/sections';

// Content is static, so sections and nerve-trace stations are computed once at
// module scope. A stable array identity keeps the trace deterministic on rerender.
const SECTIONS: SectionEntry[] = getSections(portfolio);
const NODES: TraceNode[] = getNodeSections(portfolio).flatMap((s) =>
  s.nodeLabel ? [{ id: s.id, label: s.nodeLabel, heading: s.heading }] : [],
);
const SECTION_IDS: SectionId[] = SECTIONS.map((s) => s.id);

function findSection(id: SectionId): SectionEntry {
  const match = SECTIONS.find((s) => s.id === id);
  if (!match) throw new Error(`Missing section entry: ${id}`);
  return match;
}

function scrollToId(id: string, reduced: boolean) {
  const el = document.getElementById(id);
  if (!el) return false;
  el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
  return true;
}

export function App() {
  const reduced = useReducedMotion();
  const active = useScrollSpy(SECTION_IDS);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [diagnosticsOpen, setDiagnosticsOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const goToSection = useCallback(
    (id: SectionId) => {
      if (!scrollToId(id, reduced)) return;
      window.history.replaceState(null, '', `#${id}`);
      const el = document.getElementById(id);
      // Move keyboard focus to the destination without hijacking the scroll position.
      el?.focus?.({ preventScroll: true });
    },
    [reduced],
  );

  const goToTop = useCallback(() => {
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
    window.history.replaceState(null, '', `${window.location.pathname}${window.location.search}`);
  }, [reduced]);

  const navigateHash = useCallback(
    (hash: string) => {
      const id = hash.replace(/^#/, '');
      if (id === 'top' || id === '') {
        goToTop();
        return;
      }
      const match = SECTIONS.find((s) => s.id === id);
      if (match) goToSection(match.id);
    },
    [goToSection, goToTop],
  );

  const openPalette = useCallback(() => setPaletteOpen(true), []);
  const closePalette = useCallback(() => setPaletteOpen(false), []);
  const openDiagnostics = useCallback(() => setDiagnosticsOpen(true), []);
  const closeDiagnostics = useCallback(() => setDiagnosticsOpen(false), []);
  const dismissToast = useCallback(() => setToast(null), []);
  const notify = useCallback((message: string) => setToast(message), []);

  // Land on the right section when the page is opened with a #hash deep link.
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.replace(/^#/, ''));
    if (!id || id === 'top') return;
    const raf = window.requestAnimationFrame(() => scrollToId(id, true));
    return () => window.cancelAnimationFrame(raf);
  }, []);

  // Global keyboard shortcuts and hidden sequences.
  useEffect(() => {
    let gArmed = false;
    let gTimer = 0;
    let buffer = '';

    function onKeyDown(event: KeyboardEvent) {
      const target = event.target as HTMLElement | null;
      const typing =
        !!target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable);

      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setPaletteOpen((open) => !open);
        return;
      }

      if (typing || event.ctrlKey || event.metaKey || event.altKey) return;
      if (paletteOpen || diagnosticsOpen) return;
      if (event.key.length !== 1) return;

      if (event.key === '/') {
        event.preventDefault();
        setPaletteOpen(true);
        return;
      }

      const key = event.key.toLowerCase();

      if (gArmed && key === 'h') {
        gArmed = false;
        window.clearTimeout(gTimer);
        goToTop();
        buffer = '';
        return;
      }
      gArmed = key === 'g';
      window.clearTimeout(gTimer);
      if (gArmed) gTimer = window.setTimeout(() => (gArmed = false), 900);

      // Hidden sequences: "signal" opens diagnostics, "artex" points to the lab projects.
      buffer = (buffer + key).slice(-8);
      if (buffer.endsWith('signal')) {
        buffer = '';
        setDiagnosticsOpen(true);
      } else if (buffer.endsWith('artex')) {
        buffer = '';
        setToast('artex:// — behavioural detection lab. Opening the Project Archive.');
        goToSection('projects');
      }
    }

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.clearTimeout(gTimer);
    };
  }, [paletteOpen, diagnosticsOpen, goToTop, goToSection]);

  return (
    <>
      <SkipLink />
      <Header
        alias={portfolio.owner.alias}
        sections={SECTIONS}
        active={active}
        onNavigate={goToSection}
        onOpenPalette={openPalette}
      />

      <main id="main" tabIndex={-1}>
        <Hero
          owner={portfolio.owner}
          nodes={NODES}
          active={active}
          onNavigate={goToSection}
          onOpenPalette={openPalette}
        />
        <IdentitySection section={findSection('identity')} content={portfolio} />
        <IntelligenceSection section={findSection('intelligence')} content={portfolio} />
        <InvestigationsSection section={findSection('investigations')} content={portfolio} />
        <ResponseSection section={findSection('response')} content={portfolio} />
        <ProjectsSection section={findSection('projects')} content={portfolio} />
        <JourneySection section={findSection('journey')} content={portfolio} />
        <EducationSection section={findSection('education')} content={portfolio} />
        {portfolio.certifications.length > 0 && (
          <CertificationsSection section={findSection('certifications')} content={portfolio} />
        )}
        <ContactSection section={findSection('contact')} content={portfolio} />
      </main>

      <Footer
        owner={portfolio.owner}
        sections={SECTIONS}
        onNavigate={navigateHash}
        onOpenPalette={openPalette}
        onOpenDiagnostics={openDiagnostics}
      />

      <CommandPalette
        open={paletteOpen}
        onClose={closePalette}
        sections={SECTIONS}
        onNavigate={goToSection}
        onOpenDiagnostics={openDiagnostics}
        onNotify={notify}
      />
      <DiagnosticsPanel open={diagnosticsOpen} onClose={closeDiagnostics} />
      <Toast message={toast} onDismiss={dismissToast} />
    </>
  );
}
