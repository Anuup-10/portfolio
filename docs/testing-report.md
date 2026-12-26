# Testing report

Date: 2026-12-26 (updated after the SIGNAL LEDGER revamp). Environment: Windows 11, Git Bash, Node v26.15.1, npm 11.21.3. Headless environment — **no real browser was available**, so this report separates what was executed from what still needs a human on a real browser (see the end).

## What was run

| Check | Command | Result |
|-------|---------|--------|
| TypeScript strict check | `npm run typecheck` (`tsc --noEmit`, includes `vite.config.ts`) | **Pass** — 0 errors |
| Lint | `npm run lint` (`eslint .`, flat config: js + typescript-eslint + react-hooks recommended) | **Pass** — 0 errors, 0 warnings |
| Unit + component tests | `npm test` (`vitest run`, jsdom, Testing Library) | **Pass — 6 files, 56 tests** |
| Production build (root) | `npm run build` | **Pass** |
| Production build (GitHub Pages subpath) | `MSYS_NO_PATHCONV=1 BASE_PATH=/portfolio/ npm run build` | **Pass** |
| Output inspection | read `dist/index.html` | Asset URLs prefixed `/portfolio/assets/…`; CSP meta injected; canonical/OG/Twitter URLs present; meta description includes "incident response" |
| Custom `VITE_SITE_URL` build | `VITE_SITE_URL=https://example.test npm run build` | Verified on the first round (the plugin is unchanged); rebuilt with defaults afterwards |

### Test breakdown (56)

| File | Tests | Covers |
|------|------:|--------|
| `src/content/portfolio.test.ts` | 13 | Content integrity: owner facts only as supplied, no certifications by default, only real GitHub links, unique IDs, all ten dossier parts on all seven cases (CASE 001–007), illustrative labels, incident response lifecycle content (six phases, principles, note), IPv4 restricted to documentation ranges, no credential-shaped strings, no "expert"/skill-percentage claims, status hidden, no semester/year-standing wording, no WordPress-stack wording |
| `src/lib/sections.test.ts` | 3 | Section list derivation (eight visible sections including `response` at 04), hiding Certifications, contiguous numbering after filtering |
| `src/lib/contact.test.ts` | 11 | Pure validation: empty fields, malformed email, short message, upper length limits, whitespace-only treated as empty; `submitContact`: honest non-success when unconfigured, honeypot blocks the request, trimmed JSON posted to configured endpoint on 2xx, rejection on non-2xx, network failure reported not thrown; `mailto` builder encodes subject/body and includes sender |
| `src/components/CommandPalette.test.tsx` | 10 | Renders nothing while closed; opens as a modal dialog and moves focus to the input; `/skills` alias navigates to Intelligence; `/ir` and `/response` resolve to Incident Response; `/ping` easter-egg command runs; `/signal` opens diagnostics; Escape closes; unknown query shows an honest empty state; lists all eight sections plus the four system commands (twelve options) |
| `src/components/sections/sections.test.tsx` | 14 | Contact (5): validation errors focus first invalid field, honest "not configured" message, delivery through configured endpoint without the honeypot, honeypot silently rejected without calling the endpoint, only real channels shown (email/LinkedIn not fabricated). Investigations (4): seven cases with accessible open controls; dossier opens with all ten parts and illustrative samples; Escape closes and returns focus to the opener; explicit close button works. Certifications (2): renders nothing when none supplied; renders supplied certifications with pending-or-real verification link. Response (3): lifecycle renders on the ink band as section 04 with an ordered rail, every phase in order with summary/actions/output, "Lab practice" and "Illustrative · lab practice" labels plus operating principles |
| `src/App.test.tsx` | 5 | Full app renders the hero, the eight visible sections and the skip link; Status metadata hidden until opt-in; palette opens with `/` and `Ctrl+K`; typing `signal` opens the hidden diagnostics panel; nerve-trace stations are exposed as buttons matching the sections, with exactly one `aria-current="true"` |

### Build output (last production build with `BASE_PATH=/portfolio/`)

- `dist/assets/index-CThMYdNg.js` ≈ 509 kB (≈ 157 kB gzip) — React 19, Framer Motion, Lucide tree-shaken, bundled fonts. Vite prints an informational chunk-size warning (> 500 kB); it is not a failure.
- `dist/assets/index-Bjw5Ipk5.css` ≈ 98 kB (≈ 32 kB gzip) — SIGNAL LEDGER tokens and components, plus bundled woff2 fonts as separate assets.
- Static files copied: `favicon.svg` (844 B), `og-image.png` (1200×630, 66,794 B — regenerated for SIGNAL LEDGER), `robots.txt`, `sitemap.xml`.
- `dist/index.html` contains `<meta http-equiv="Content-Security-Policy" content="default-src 'self'; script-src 'self'; …">`, `<meta name="theme-color" content="#14110E">`, and five occurrences of `https://anuup-10.github.io/portfolio/` when built with defaults.

## Design and security checks done by inspection

- **No `dangerouslySetInnerHTML`** anywhere in `src/`.
- **External links** (`ProjectsSection`, `ContactSection`, `CertificationsSection`) carry `rel="noopener noreferrer"`.
- **No third-party runtime origins**: `index.html` loads only bundled assets; the CSP `default-src 'self'` would block anything else. `connect-src` allows `https:` only for the optional contact endpoint.
- **Theme token contrast** computed from the hex values (WCAG 2.x relative luminance):
  - on paper: body `text` 15.6:1, `text-soft` 8.4:1, `text-faint` 5.6:1, `vermilion-text` 5.4:1, `teal` 5.6:1, `amber` 6.0:1;
  - on deep paper: `text` 13.8:1, `text-faint` 5.0:1, `vermilion-text` 4.8:1;
  - on ink: `text-invert` 16.4:1, `text-invert-soft` 9.0:1 (8.3:1 on ink-raised), `vermilion-bright` 6.1:1, `teal-bright` 10.6:1, `amber-bright` 10.1:1.
  - Every text pairing clears WCAG AA (4.5:1); the bright accents and `--vermilion` graphic tone are used only on ink, and `--vermilion` is never used for body text on paper (`--vermilion-text` replaces it).
- **Secret scan** of the repository excluding `node_modules/`, `dist/` and lockfiles: no API keys, tokens, passwords or private keys; `.env.example` holds names only.
- **Reduced motion**: `useReducedMotion` gates `Reveal`, the animated nerve-trace pulse and the palette/dossier transitions; with reduced motion the Nerve Trace renders a static full trace and every station stays a real button.
- **Keyboard path**: skip link → header nav → hero CTAs and Nerve Trace stations → sections → palette (`Ctrl/⌘+K`, `/`) → Escape closes palette/dossier/diagnostics; visible `:focus-visible` ring defined globally.
- **Dialogs**: Command Palette ("Jump menu"), Dossier Overlay ("Case dossier"), Diagnostics ("Technical readout") are modal dialogs with focus entry, focus return and Escape.

## Not verified here (needs a real browser / device)

No headless browser or Lighthouse was installed in this environment, so the following are **manual follow-ups for the owner** on the live site (and once locally with `npm run preview`):

1. **Visual pass** at 360 px, 768 px, 1024 px, 1440 px, 1920 px — no horizontal scroll; hero headline wraps cleanly; the paper/deep/ink sheet rhythm reads well between sections; the Response rail and its principles list stack cleanly on mobile; the dossier overlay scrolls on mobile.
2. **Nerve Trace** — the trace draws and the pulse moves, clicking a station scrolls to the matching section and that station becomes `aria-current="true"` while scrolling; with OS "reduce motion" enabled it shows the static trace and all information remains reachable.
3. **Keyboard only** — tab through the whole page; open and close a dossier; open the palette, run `/investigations` and `/ir`, press Escape; confirm focus returns sensibly.
4. **Screen reader smoke test** (NVDA or Narrator) — landmarks, heading order, button labels, dialog names ("Case dossier", "Jump menu", "Technical readout"), the ordered response rail and the illustrative disclaimer.
5. **Lighthouse** (Chrome DevTools) — performance, accessibility, best practices, SEO on the deployed URL.
6. **Contact form** — with no endpoint: shows the "delivery not configured" message and the mailto fallback; every validation message appears on blur and submit.
7. **Live URL smoke test** after the revamp's Pages deployment — the page, `/favicon.svg` (844 B), `/og-image.png` (66,794 B), `/robots.txt`, `/sitemap.xml` return 200; the HTML references the new JS/CSS hashes under `/portfolio/assets/…`; no console errors or CSP violations.
8. **Social preview** — paste the URL into a chat/OG debugger and confirm the title, description and the new SIGNAL LEDGER `og-image.png` render.

Anything found in these steps should be fixed in `src/` and pushed to `main`; CI re-runs lint, typecheck, tests and build on every push.
