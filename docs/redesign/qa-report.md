# QA report — SIGNAL LEDGER revamp

Date: 2026-12-26. Branch: `worktree-signal-ledger-revamp` (from `main` at `7144a76`). Tooling: Node v26.15.1, npm 11.21.3, Windows 11 Git Bash, headless (no browser, no Lighthouse).

## 1. Concept and brief audit

| Requirement from the owner | Status | Evidence |
|---|---|---|
| Unique, different concept — not the common dark-navy + glow-card portfolio | **Done** | SIGNAL LEDGER: "a field notebook from the incident room" — ink hero chamber with a vermilion oscilloscope trace, then alternating paper / deep-paper / ink sheets. Full art direction in `docs/redesign/art-direction.md`, tokens and components in `src/index.css`, palette in `docs/design-system.md`. |
| Remove "6th semester" and year-standing details | **Done** | `portfolio.ts` rewritten: no semester, "third year", "final year", "first year" wording; journey `period` values are `null`, `Ongoing` or `In progress`. Guarded by `portfolio.test.ts` (`drops semester, year-standing and WordPress-stack references everywhere`). |
| Remove the WordPress aspect | **Done** | `webdev` cluster removed; GuideMyAdventure kept as a project with status `Web development project`; no WordPress / Elementor / Astra / WP Travel Engine / Directorist / cPanel wording anywhere. Guarded by the same test. |
| Add "IR" (read as Incident Response) | **Done** | New capability cluster "Incident Response" (`ir-lifecycle`, `ir-playbooks`, `ir-triage`, `ir-containment`, `ir-evidence`, `ir-lessons`); new section **04 Incident Response** on the ink band with the six-phase lifecycle (Preparation, Identification, Containment, Eradication, Recovery, Lessons Learned), actions, outputs, principles and an illustrative/lab-practice note; new dossier **CASE 007 — Incident Response: Containing a Credential-Theft Incident**; IR in role, identity traits, journey ("ARTEX detection & response lab"), palette aliases `/ir` and `/response`, meta/JSON-LD. |
| Fully new design | **Done** | New palette, typography usage (Fraunces / Manrope / JetBrains Mono), section rhythm, components (`sheet`, `fiche`, `stamp`, `slip`, `rule-ink`, `trace-*`, `response-rail`), regenerated `favicon.svg` and `og-image.png`, new `theme-color #14110E`. |
| Different agent structure | **Done** | Specialised subagents: Design System, Shell & Hero, Person sections, Work & Response, Overlays, QA, Docs; plus locally authored artefacts where an agent's upstream gateway timed out. |

## 2. Structure and contracts

- `main#main > section[id]` order: `top, identity, intelligence, investigations, response, projects, journey, education, contact` (when certifications are empty). `#top` is unnumbered.
- Visible two-digit numbers: `01` Identity, `02` Intelligence, `03` Investigations, `04` Incident Response, `05` Project Archive, `06` Journey, `07` Education, `08` Contact. Adding a certification section inserts it as `08` and renumbers Contact to `09` (also reflected in the `ResponseSection` heading only via `getSections`, no hard-coded numbers).
- Hero Nerve Trace: `role="group"` named "Interactive section network", exactly seven `button[data-node]` stations (`identity, intelligence, investigations, response, projects, journey, contact`), `type="button"`, `aria-label` "Go to …", exactly one `[aria-current="true"]`; SVG trace `aria-hidden`.
- Command palette: 12 options (8 sections + `/signal`, `/whoami`, `/ping`, `/help`); `/ir` and `/response` → Incident Response; `/skills` → Intelligence; `/ping` → `pong — the site is static and fully client-side.`
- Dossiers: 7 cases (CASE 001–007), ten parts each, open button `Open dossier: CASE 001 SIEM Monitoring and Threat Detection`, close button exposes `Close case 003 dossier`, Escape closes and restores focus, illustrative disclaimer present.
- Response section: labels "Lab practice" and "Illustrative · lab practice"; `role="note"` contains the illustrative note; principles list has one entry per `response.principles` item.
- Certifications hidden when empty, heading "Verified knowledge"; contact form validation, honeypot and honest no-backend message unchanged.

## 3. Automated checks (executed in the worktree)

| Check | Command | Result |
|---|---|---|
| Typecheck | `npx --no-install tsc --noEmit` | Pass — 0 errors |
| Lint | `npm run lint` | Pass — 0 errors, 0 warnings |
| Tests | `npx --no-install vitest run` | Pass — 6 files, 56 tests (`portfolio` 13, `sections` 3, `contact` 11, `CommandPalette` 10, `sections.test.tsx` 14, `App` 5) |
| Production build | `MSYS_NO_PATHCONV=1 BASE_PATH=/portfolio/ npm run build` | Pass — `dist/assets/index-Bjw5Ipk5.css` 97.78 kB (gzip 32.46 kB); `dist/assets/index-CThMYdNg.js` 508.91 kB (gzip 157.07 kB); chunk-size warning is informational |
| Built HTML | grep `dist/index.html` | CSP meta injected; `theme-color #14110E`; meta/og/twitter descriptions mention incident response; asset URLs under `/portfolio/assets/` |

Content guards verified in tests: no `semester|third year|final year|first year`; no `wordpress|\bwp\b|elementor|astra|directorist|cpanel`; IPv4 only in documentation ranges; no credential-shaped strings; no "expert"/skill percentages; `openToOpportunities` false by default; project links only real ARTEX repos; email/LinkedIn stay `null`.

## 4. Cascade-layer fixes found during QA

Tailwind utilities sit in `@layer utilities`, so unlayered component CSS on the same element (`.fiche`, `.response-rail > li`, `.response-principles`) won. Fixed by moving the Tailwind grid/padding utilities onto an inner child in `InvestigationsSection`, `ProjectsSection`, `ResponseSection`, and by splitting `.response-step` (2-column grid) from `.response-rail > li` (plain block marker) in `src/index.css`. Verified by tests and the build.

## 5. Accessibility and motion

- Contrast computed from tokens: see §"Design and security checks" in `docs/testing-report.md` — lowest text pairing 4.8:1 (AA pass), body text ≥ 13.8:1.
- Every animation is gated by `useReducedMotion()`; `@media (prefers-reduced-motion: reduce)` is the only place `!important` appears (in `src/index.css`).
- Focus ring `:focus-visible` defined globally; skip link present; dialogs are modal with labelled titles.
- Sections use `<section id aria-labelledby>` through `SectionShell`; heading order h1 → h2 → h3.

## 6. Brand assets

- `public/favicon.svg` — 844 B, 64×64 ink tile with vermilion trace and paper "A" mark.
- `public/og-image.png` — 66,794 B, 1200×630, regenerated by `scripts/generate_brand_assets.py` (Pillow 13.0.0, Georgia/Consolas fallback because Fraunces is not installed on the dev host). Visually inspected.
- `index.html` theme-color, JSON-LD `knowsAbout` (adds Incident Response) and descriptions updated.

## 7. Not covered here (owner manual checks, also in `docs/testing-report.md`)

Real-browser visual pass at 360/768/1024/1440/1920 px, live Nerve Trace interaction and reduced-motion mode, keyboard and screen-reader smoke tests, Lighthouse, contact form states, live URL smoke test after the Pages deploy, and the social preview card. None of these could be executed in this headless environment; they are listed so they are not mistaken for verified.
