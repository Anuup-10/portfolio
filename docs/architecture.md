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
| `src/content/types.ts` | All content types: `Owner`, `IdentityContent`, `CapabilityCluster`, `CaseStudy`, `Project`, `TimelineItem`, `EducationContent`, `Certification`, `ContactContent`, `PortfolioContent` |
| `src/content/portfolio.ts` | The single `portfolio` object + `ILLUSTRATIVE_DISCLAIMER` + `contactEndpoint` (read from `VITE_CONTACT_ENDPOINT`) |
| `src/lib/sections.ts` | `getSections(content)` — ordered visible section list with computed numbers; `getNodeSections(content)` — the subset shown as hero nodes. Filters out Certifications when `certifications.length === 0` |
| `src/lib/contact.ts` | `validateContact`, `isValidContact`, `submitContact`, `buildMailto` — pure validation plus a `fetch` wrapper with timeout and result union `{ ok } | { ok: false, reason: 'not-configured' \| 'network' \| 'rejected' }` |
| `src/hooks/useReducedMotion.ts` | Live media-query subscription for `prefers-reduced-motion` |
| `src/hooks/useScrollSpy.ts` | IntersectionObserver-based active-section tracking for header/palette highlighting |
| `src/hooks/useLockBodyScroll.ts` | Locks page scroll while overlays are open (restores on unmount) |
| `src/components/hero/NeuralNetwork.tsx` | Canvas renderer: nodes, edges, pulse packets along edges, pointer repulsion/attraction; DPR-capped at 2; pauses with `IntersectionObserver` when offscreen; renders one static frame when reduced motion or on narrow screens; exposes hit regions for node clicks |
| `src/components/hero/Hero.tsx` | Headline, intro, CTAs, metadata readout, overlays the canvas, forwards node clicks to `scrollToSection` |
| `src/components/sections/*` | One file per section. `DossierOverlay` renders the ten-part case sheet; `ProjectArt` renders small SVG motifs per project (`network`, `shield`, `queue`, `compass`, `horizon`) |
| `src/components/ui/*` | `SectionShell` (numbered eyebrow + heading + anchor), `Reveal` (motion wrapper, no-op under reduced motion), `SkipLink` |
| `src/components/CommandPalette.tsx` | Fuzzy `/alias` menu plus built-in commands; exact alias matches sort first |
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
- `index.html` carries title, description, canonical, Open Graph/Twitter tags, JSON-LD `Person` (only confirmed facts: name, job title "Cybersecurity Enthusiast", location Nepal, sameAs GitHub, alumniOf college), theme colour, favicon and a `<noscript>` message.
- **Fonts** are bundled from `@fontsource*` in `main.tsx`; **icons** come from `lucide-react` and are tree-shaken by Vite.

## Content invariants (guarded by `portfolio.test.ts`)

- Unique IDs for capability clusters/items, cases, projects, journey items and identity lists; project links are either `null` or one of the two real ARTEX repositories (or the GitHub profile for contact), and `email`/`linkedin` stay `null` until supplied.
- Six cases `CASE 001`…`CASE 006`, each with all ten dossier parts, non-trivial paragraphs and at least one sample captioned as illustrative/sample. `ILLUSTRATIVE_DISCLAIMER` names the data illustrative.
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
