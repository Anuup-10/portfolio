# Architecture

## Principle

**Content, logic and visuals are separate.** `src/content/portfolio.ts` is the only place personal data lives. `src/lib/*` holds pure logic. Components render whatever the content says.

```
src/content/portfolio.ts ──▶ App ──▶ sections, hero, palette, footer
                ▲                      │
                │                      ▼
src/content/types.ts (contract)    hooks / lib (pure, tested) ──▶ components/ui
```

## Directory map

| Path | Responsibility |
|------|----------------|
| `src/content/types.ts` | All content types: `Owner`, `IdentityContent`, `CapabilityCluster`, `CaseStudy`, `ResponsePhase`, `ResponseContent`, `Project`, `TimelineItem`, `EducationContent`, `Certification`, `ContactContent`, `PortfolioContent` |
| `src/content/portfolio.ts` | The single `portfolio` object + `ILLUSTRATIVE_DISCLAIMER` + `contactEndpoint` (read from `VITE_CONTACT_ENDPOINT`) |
| `src/lib/sections.ts` | `getSections(content)` — ordered visible section list with computed numbers (identity 01 … response 04, projects 05 … contact 08, or 09 when certifications are shown); `getNodeSections(content)` — the subset shown as hero stations. Filters out Certifications when `certifications.length === 0` |
| `src/lib/contact.ts` | `validateContact`, `isValidContact`, `submitContact`, `buildMailto` — pure validation plus a `fetch` wrapper with timeout and result union `{ ok } | { ok: false, reason: 'not-configured' \| 'network' \| 'rejected' }` |
| `src/hooks/useReducedMotion.ts` | Live media-query subscription for `prefers-reduced-motion` |
| `src/hooks/useScrollSpy.ts` | IntersectionObserver-based active-section tracking for header/palette highlighting |
| `src/hooks/useLockBodyScroll.ts` | Locks page scroll while overlays are open (restores on unmount) |
| `src/components/hero/NerveTrace.tsx` | SIGNAL LEDGER hero plate: an SVG oscilloscope trace through seven stations (`button[data-node]` for identity, intelligence, investigations, response, projects, journey, contact). Exactly one station carries `aria-current="true"`; the trace graphics are `aria-hidden`; reduced motion renders the static full trace |
| `src/components/hero/Hero.tsx` | Headline, intro, CTAs, metadata readout, and the Nerve Trace plate; forwards station clicks to `scrollToSection` |
| `src/components/sections/*` | One file per section — Identity, Intelligence, Investigations, **Response** (six-phase lifecycle on the ink band), Projects, Journey, Education, Certifications, Contact. `DossierOverlay` renders the ten-part case sheet; `ProjectArt` renders small SVG motifs per project (`network`, `shield`, `queue`, `compass`, `horizon`) |
| `src/components/ui/*` | `SectionShell` (numbered eyebrow + heading + anchor), `Reveal` (motion wrapper, no-op under reduced motion), `SkipLink` |
| `src/components/CommandPalette.tsx` | Fuzzy `/alias` menu plus built-in commands; exact alias matches sort first. Twelve options: the eight sections plus `/signal`, `/whoami`, `/ping`, `/help`. `/ir` and `/response` both resolve to Incident Response, `/skills` to Intelligence, `/ping` answers `pong — the site is static and fully client-side.` |
| `src/components/DiagnosticsPanel.tsx` | Hidden technical readout (build mode, base URL, viewport, DPR, timezone, user agent summary, shortcuts) |
| `src/components/Header.tsx`, `Footer.tsx`, `Toast.tsx` | Persistent navigation, footer links and a small transient message host |
| `src/App.tsx` | Composition root: state for palette/dossier/diagnostics/toast, keyboard listener (palette, `G H`, `signal`, `artex`), section anchors, and the hidden-extras wiring |
| `src/main.tsx`, `src/index.css` | Entry, font imports, theme tokens, base styles |

## Data flow at runtime

1. `main.tsx` mounts `App` inside `StrictMode`.
2. `App` imports the static `portfolio` object and derives `sections = getSections(portfolio)` once. Every navigation target, palette entry, footer link and hero node is derived from that list — adding a section is a content change plus one component mapping.
3. Section components receive slices of the content as props and render. Interactive state is local (open dossier id, active cluster, timeline selection).
4. `DossierOverlay` is rendered only when a case is selected; it takes focus, locks scroll, closes on Escape or backdrop click, and returns focus to the invoking card.
5. The contact form owns its field state, runs `validateContact` on submit/blur, and calls `submitContact(contactEndpoint, values)`; no personal data is persisted in browser storage.

## Build pipeline

- **Vite 6 + `@vitejs/plugin-react` + `@tailwindcss/vite`**, target `es2022`, sourcemaps off.
- `vite.config.ts` is a function of `mode`:
  - reads `BASE_PATH` (default `/`) → `base`. GitHub Pages project hosting needs `/portfolio/`.
  - reads `VITE_SITE_URL` (default `https://anuup-10.github.io/portfolio/`) and normalises a trailing slash.
  - registers a build-only `contentSecurityPolicy` plugin that replaces the `<!--CSP-->` marker in `index.html` with a `<meta http-equiv="Content-Security-Policy">` and, when `VITE_SITE_URL` is non-default, rewrites the five absolute default URLs (canonical, OG/Twitter image and URL) in the built HTML. `og-image.png` is still expected at `${siteUrl}og-image.png`.
  - configures Vitest (jsdom, setup file, `src/**/*.test.{ts,tsx}`).
- `index.html` carries title, description (SOC operations, SIEM monitoring, threat detection, network security, incident response and security investigations), canonical, Open Graph/Twitter tags, JSON-LD `Person` (only confirmed facts: name, job title "Cybersecurity Enthusiast", location Nepal, sameAs GitHub, alumniOf college, knowsAbout incl. Incident Response), theme colour `#14110E`, light `color-scheme`, favicon and a `<noscript>` message.
- **Brand assets** (`public/favicon.svg`, `public/og-image.png` 1200×630) are generated from the SIGNAL LEDGER tokens by `scripts/generate_brand_assets.py` (Pillow, Georgia/Consolas fallback if Fraunces is not installed).
- **Fonts** are bundled from `@fontsource*` in `main.tsx`; **icons** come from `lucide-react` and are tree-shaken by Vite.

## Content invariants (guarded by `portfolio.test.ts`)

- Unique IDs for capability clusters/items, cases, projects, journey items and identity lists; project links are either `null` or one of the two real ARTEX repositories (or the GitHub profile for contact), and `email`/`linkedin` stay `null` until supplied.
- Seven cases `CASE 001`…`CASE 007`, each with all ten dossier parts, non-trivial paragraphs and at least one sample captioned as illustrative/sample. CASE 007 walks a credential-theft incident through the six-phase response lifecycle. `ILLUSTRATIVE_DISCLAIMER` names the data illustrative.
- Incident Response content: six phases in lifecycle order, each with summary, actions and output; a non-empty principles list and a note that the section is illustrative / lab practice.
- No semester/year-standing wording (`semester`, `third year`, `final year`, `first year`) and no WordPress-stack wording (`wordpress`, `elementor`, `astra`, `directorist`, `cpanel`) anywhere in the content.
- Every IPv4 address anywhere in the content falls inside documentation ranges (`192.0.2.0/24`, `198.51.100.0/24`, `203.0.113.0/24`), so no real-looking host can leak through copy.
- No credential-shaped strings (GitHub tokens, `sk-` keys, AWS keys, private key blocks) and no inflated claims (the word "expert", skill percentages).
- Certifications empty → section list has no `certifications` and numbering stays contiguous; `openToOpportunities` is `false` by default.
- `lib/sections.test.ts` covers section derivation and numbering; `lib/contact.test.ts` covers validation, honeypot rejection, the not-configured and network-failure paths and `mailto` construction.

## CI and deployment

- `.github/workflows/ci.yml` — push to `main` and PRs: `npm ci`, lint, typecheck, test, build (`BASE_PATH=/portfolio/`).
- `.github/workflows/deploy.yml` — push to `main` and manual dispatch: build with `BASE_PATH=/portfolio/`, `configure-pages@v5` (`enablement: true`), upload `dist/`, deploy with `deploy-pages@v4` to the `github-pages` environment.
- Both pin Node 22 and use npm caching. No repository secrets are required.

## Threat-model notes for the site itself

| Concern | Handling |
|---------|----------|
| XSS in content | React escaping everywhere; no `dangerouslySetInnerHTML`; lint and typecheck in CI |
| Unsafe links | External links `target="_blank"` + `rel="noopener noreferrer"`; URL scheme validated in tests |
| Contact spam / abuse | Honeypot field; client-side validation is UX only; server-side rate limiting and CSRF are the endpoint's responsibility (documented, not claimed) |
| Third-party supply chain at runtime | None: no external scripts, fonts or analytics; CSP restricts sources to self |
| Secrets | Only `VITE_*` public vars; `.env*` ignored; `.env.example` contains no values |
| Clickjacking / headers | CSP meta only (GitHub Pages header limitation documented in README) |
