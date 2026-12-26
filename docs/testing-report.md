# Testing report

Date: 2026-12-26. Environment: Windows 11, Git Bash, Node v26.15.1, npm 11.21.3. Headless environment — **no real browser was available**, so this report separates what was executed from what still needs a human on a real browser (see the end).

## What was run

| Check | Command | Result |
|-------|---------|--------|
| TypeScript strict check | `npm run typecheck` (`tsc --noEmit`, includes `vite.config.ts`) | **Pass** — 0 errors |
| Lint | `npm run lint` (`eslint .`, flat config: js + typescript-eslint + react-hooks recommended) | **Pass** — 0 errors, 0 warnings |
| Unit + component tests | `npm test` (`vitest run`, jsdom, Testing Library) | **Pass — 6 files, 47 tests** |
| Production build (root) | `npm run build` | **Pass** |
| Production build (GitHub Pages subpath) | `MSYS_NO_PATHCONV=1 BASE_PATH=/portfolio/ npm run build` | **Pass** |
| Output inspection | read `dist/index.html` | Asset URLs prefixed `/portfolio/assets/…`; CSP meta injected; canonical/OG/Twitter URLs present |
| Custom `VITE_SITE_URL` build | `VITE_SITE_URL=https://example.test npm run build` | Built HTML canonical/OG URLs rewritten to `https://example.test/`, then rebuilt with defaults |

### Test breakdown (47)

| File | Tests | Covers |
|------|------:|--------|
| `src/content/portfolio.test.ts` | 9 | Content integrity: owner facts only as supplied, no certifications by default, only real GitHub links, unique IDs, all ten dossier parts on all six cases, illustrative labels, IPv4 restricted to documentation ranges, no credential-shaped strings, no "expert"/skill-percentage claims, status hidden |
| `src/lib/sections.test.ts` | 3 | Section list derivation, hiding Certifications, contiguous numbering after filtering |
| `src/lib/contact.test.ts` | 11 | Pure validation: empty fields, malformed email, short message, upper length limits, whitespace-only treated as empty; `submitContact`: honest non-success when unconfigured, honeypot blocks the request, trimmed JSON posted to configured endpoint on 2xx, rejection on non-2xx, network failure reported not thrown; `mailto` builder encodes subject/body and includes sender |
| `src/components/CommandPalette.test.tsx` | 8 | Renders nothing while closed; opens as a modal dialog and moves focus to the input; `/skills` alias navigates on Enter; `/ping` easter-egg command runs; `/signal` opens diagnostics; Escape closes; unknown query shows an honest empty state; lists all seven sections plus system commands |
| `src/components/sections/sections.test.tsx` | 11 | Contact (5): validation errors focus first invalid field, honest "not configured" message, delivery through configured endpoint without the honeypot, honeypot silently rejected without calling the endpoint, only real channels shown (email/LinkedIn not fabricated). Investigations (4): six cases with accessible open controls; dossier opens with all ten parts and illustrative samples; Escape closes and returns focus to the opener; explicit close button works. Certifications (2): renders nothing when none supplied; renders supplied certifications with pending-or-real verification link |
| `src/App.test.tsx` | 5 | Full app renders the hero, the seven visible sections and the skip link; Status metadata hidden until opt-in; palette opens with `/` and `Ctrl+K`; typing `signal` opens the hidden diagnostics panel; neural sculpture nodes are exposed as buttons matching the sections |

### Build output (last production build with `BASE_PATH=/portfolio/`)

- `dist/assets/index-*.js` ≈ 492 kB (≈ 155 kB gzip) — React 19, Framer Motion, Lucide tree-shaken, bundled fonts.
- `dist/assets/index-*.css` ≈ 76 kB (≈ 27 kB gzip) — includes four font files as separate woff2 assets.
- Static files copied: `favicon.svg`, `og-image.png` (1200×630, ≈ 137 kB), `robots.txt`, `sitemap.xml`.
- `dist/index.html` contains `<meta http-equiv="Content-Security-Policy" content="default-src 'self'; script-src 'self'; …">` and five occurrences of `https://anuup-10.github.io/portfolio/` when built with defaults.

## Design and security checks done by inspection

- **No `dangerouslySetInnerHTML`** anywhere in `src/`.
- **External links** (`ProjectsSection`, `ContactSection`, `CertificationsSection`) carry `rel="noopener noreferrer"`.
- **No third-party runtime origins**: `index.html` loads only bundled assets; the CSP `default-src 'self'` would block anything else. `connect-src` allows `https:` only for the optional contact endpoint.
- **Theme token contrast** computed from hex values: lowest pairing in use is `ash` on `panel` at 6.7:1; body text 14.8–18:1 (see `docs/design-system.md`).
- **Secret scan** of the repository excluding `node_modules/`, `dist/` and lockfiles: no API keys, tokens, passwords or private keys; `.env.example` holds names only.
- **Reduced motion**: `useReducedMotion` gates `Reveal` and the canvas loop; the neural network draws one static frame.
- **Keyboard path**: skip link → header nav → hero CTAs → sections → palette (`Ctrl/⌘+K`, `/`) → Escape closes palette/dossier/diagnostics; visible `:focus-visible` ring defined globally.

## Not verified here (needs a real browser / device)

No headless browser or Lighthouse was installed in this environment, so the following are **manual follow-ups for the owner** on the live site (and once locally with `npm run preview`):

1. **Visual pass** at 360 px, 768 px, 1024 px, 1440 px, 1920 px — no horizontal scroll, hero headline wraps cleanly, dossier overlay scrolls on mobile.
2. **Hero canvas** — pointer response feels subtle, nodes click through to each section, animation pauses when scrolled away, and with OS "reduce motion" enabled it shows a still image and all information remains reachable.
3. **Keyboard only** — tab through the whole page; open and close a dossier; open the palette, run `/investigations`, press Escape; confirm focus returns sensibly.
4. **Screen reader smoke test** (NVDA or Narrator) — landmarks, heading order, button labels, dialog names ("Case dossier", "Jump menu", "Technical readout").
5. **Lighthouse** (Chrome DevTools) — performance, accessibility, best practices, SEO on the deployed URL.
6. **Contact form** — with no endpoint: shows the "delivery not configured" message and the mailto fallback; every validation message appears on blur and submit.
7. **Live URL smoke test** after the first Pages deployment — the page, `/favicon.svg`, `/og-image.png`, `/robots.txt`, `/sitemap.xml` return 200, the JS/CSS load from `/portfolio/assets/…`, and there are no console errors or CSP violations.
8. **Social preview** — paste the URL into a chat/OG debugger and confirm the title, description and `og-image.png` render.

Anything found in these steps should be fixed in `src/` and pushed to `main`; CI re-runs lint, typecheck, tests and build on every push.
