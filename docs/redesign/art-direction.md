# SIGNAL LEDGER — locked art direction for the ANUP.EXE revamp

Status: LOCKED (orchestrator-authored after the first Art Director agent terminated before delivering).
This document is the single source of truth for the Design System agent and Build agents A–D.
Read it in full before editing. Do not invent tokens or class names outside this contract.

---

## 1. The concept

**SIGNAL LEDGER — a field notebook from the incident room.**

The old site was dark navy + mint glow + rounded cards + a neural-network canvas: the default
"cyber portfolio" look. SIGNAL LEDGER replaces it with the visual language of a forensic
case ledger: warm archival paper, carbon ink, vermilion stamps, teal verification marks,
monospace marginalia, ruled column grids and oversized index numerals.

The page is a **two-chamber structure**:

1. **The Signal Chamber** (hero, `#top`) — carbon ink (`--ink`) with a bright vermilion
   oscilloscope trace, the "Nerve Trace" plate. This is the only place the signal is alive.
2. **The Ledger** (sections 01–08) — warm paper (`--paper`) with ruled lines, ink slips for
   evidence/code, stamps for disclaimers, and a red thread of numbering. Content is *filed*,
   not *carded*.
3. **The Vault** (footer) — carbon ink again; contact/colophon in inverted text.

Brand stays: **ANUP.EXE**, "The Digital Nerve Center", H1 "I explore the space between /
signal & threat." What changes is everything visual: light archival base, editorial serif,
hard rules, stamps, plate numbers, no glow, no glassmorphism, no gradient text, no cards
with rounded corners.

Why it is not a template: the SIGNAL LEDGER combines (a) an editorial dossier layout,
(b) a live instrument strip that reports the section you are reading, (c) an oscilloscope
nerve trace whose stations are the section buttons, and (d) physical-feeling stamps and
redaction bars that encode the honesty rules (illustrative data is literally stamped).

---

## 2. Colour tokens (light + ink surfaces)

All ratios are WCAG 2.x contrast against the stated background. Do not use a colour for text
below 4.5:1. Decorative/graphic use may be 3:1.

| Token | Hex | Role | Contrast |
|---|---|---|---|
| `--paper` | `#F4EFE3` | Ledger background | — |
| `--paper-deep` | `#E9E2D2` | Alternating bands, inset panels | — |
| `--paper-line` | `#D3C9B4` | Ruled hairlines, table rules | 1.4:1 (decor) |
| `--paper-line-strong` | `#B5A88E` | Emphasis rules, input borders | 3.0:1 (UI) |
| `--ink` | `#14110E` | Signal chamber + footer + ink slips | — |
| `--ink-raised` | `#1E1A15` | Ink panels inside ink surfaces | — |
| `--ink-line` | `#332B22` | Hairlines on ink | — |
| `--text` | `#1A1713` | Body text on paper | 15.6:1 on paper |
| `--text-soft` | `#4B443B` | Secondary text on paper | 8.4:1 on paper |
| `--text-faint` | `#665D4F` | Mono marginalia on paper | 5.5:1 on paper |
| `--text-invert` | `#F4EFE3` | Text on ink | 16.4:1 on ink |
| `--text-invert-soft` | `#BDB2A0` | Secondary text on ink | 8.4:1 on ink |
| `--vermilion` | `#D0401F` | Graphic accent on ink and paper (rules, bars, stamps, large display only) | 4.7:1 on ink, 4.3:1 on paper → NOT for normal text on paper |
| `--vermilion-text` | `#B3311A` | Text accent on paper | 5.4:1 on paper |
| `--vermilion-bright` | `#FF5A36` | Text accent + focus ring on ink | 6.0:1 on ink |
| `--teal` | `#146B52` | "Verified / evidence / ok" text + graphics on paper | 5.6:1 on paper |
| `--teal-bright` | `#3DDC97` | "Verified / live" on ink | 10.6:1 on ink |
| `--amber` | `#7A5200` | "In progress / familiar" text on paper | 6.0:1 on paper |
| `--amber-bright` | `#F2B33D` | "In progress / familiar" on ink | 9.6:1 on ink |

Rules:
- Never use `--vermilion` for normal-size body text on `--paper`; use `--vermilion-text`.
- Focus ring: `2px solid var(--teal)` with `outline-offset: 2px` on paper surfaces;
  `2px solid var(--vermilion-bright)` on ink surfaces (hero, footer, ink slips, instrument strip).
- Selection: background `#F2B33D`, colour `#1A1713`.
- No box-shadows except one subtle paper lift `0 1px 0 rgba(20,17,14,.08)` if truly needed.
  No glows. No glass blur. No gradient text. Gradients only as flat two-stop fills on
  decorative SVG if required.
- `color-scheme: light` in `index.html` (the page is light-based). Remove `color-scheme: dark`.

---

## 3. Typography

Font families already installed via `@fontsource`:
- `--font-display: 'Fraunces Variable', 'Fraunces', Georgia, 'Times New Roman', serif;`
- `--font-body: 'Manrope Variable', 'Manrope', system-ui, -apple-system, 'Segoe UI', sans-serif;`
- `--font-mono: 'JetBrains Mono Variable', 'JetBrains Mono', ui-monospace, 'Cascadia Mono', Consolas, monospace;`

Import in `src/index.css` (keep existing @fontsource imports; add `@fontsource-variable/fraunces/full-italic.css` if not already imported).

Scale (CSS custom properties; use `clamp()`):

| Token | Value | Use |
|---|---|---|
| `--step--2` | `0.72rem` | micro mono labels, stamps |
| `--step--1` | `0.82rem` | mono metadata |
| `--step-0` | `1rem` / 1.65 | body (Manrope 450–500) |
| `--step-1` | `clamp(1.12rem, 0.4vw + 1rem, 1.28rem)` | lead paragraphs (Fraunces 400) |
| `--step-2` | `clamp(1.5rem, 1.6vw + 1rem, 2.2rem)` | card-row titles / dossiers (Fraunces 500) |
| `--step-3` | `clamp(2rem, 3vw + 1rem, 3.4rem)` | section headings (Fraunces 450) |
| `--step-4` | `clamp(2.8rem, 6vw + 1rem, 6.2rem)` | hero headline (Fraunces 380) |
| `--step-index` | `clamp(4.5rem, 10vw, 9.5rem)` | big section index numerals (Fraunces 300, tabular) |

Mono labels: uppercase, letter-spacing `0.14em`, size `--step--2` or `--step--1`.
Display italics: Fraunces italic for the accent phrase ("signal & threat.", "threat", section
heading accent words) — use `<em>` inside headings, styled with `.it`.

---

## 4. Layout grammar

- Page max width: `--shell: 1280px`; gutters `--gutter: clamp(20px, 4vw, 56px)`.
- `.ledger` = max-width shell, margin auto, padding-inline gutter. Every section inner uses it.
- 12-column ruled grid is implied: `.ledger` sections get a left **margin rail** on wide
  screens (`grid-template-columns: 84px minmax(0,1fr)` or absolutely-positioned margin
  notes at `--gutter`). On < 900px the rail collapses into a horizontal header row.
- Section header pattern (`.sheet-head`): mono kicker `§ 02 — INTELLIGENCE` + optional
  right-aligned mono readout (counts, dates, "FIG. 02"), then display heading, then
  optional lead paragraph max-width 62ch. Followed by a 2px ink rule with a 56px vermilion
  segment at the left (`.rule-ink`).
- Backgrounds: `#top` and `footer` = `--ink`; alternating sections:
  identity `--paper`, intelligence `--paper-deep`, investigations `--paper`, response
  `--ink` (a deliberate "night shift" band — the IR section lives in the dark, with an
  ink slip aesthetic because incident response happens in the dark), projects `--paper`,
  journey `--paper-deep`, education `--paper`, contact `--paper-deep`. The ink Response
  band is a key rhythm accent: it must use `--text-invert`, `--text-invert-soft`,
  `--ink-line` hairlines, `--vermilion-bright` / `--teal-bright` / `--amber-bright` accents.
- Spacing rhythm: section padding-block `clamp(72px, 10vw, 136px)`.

---

## 5. Signature elements (CSS class contract)

Class names below are a hard contract. Build agents must use these names; the Design System
agent must define them in `src/index.css`.

### 5.1 `.instrument` — persistent living instrument readout (fixed top strip, ink)
- Height `56px` (desktop), `52px` mobile. Fixed top, `z-index: 60`. Background `--ink`,
  bottom border `1px solid var(--ink-line)`.
- Contents: `.instrument-brand` (ANUP.EXE logotype + small `▍` block cursor), `.instrument-readout`
  centre: `§ 03/08 · INVESTIGATIONS` mono with the section label; `.instrument-trace`
  thin progress bar (1px track `--ink-line`, fill `--vermilion-bright` scaled by scroll
  progress); `.instrument-status` LED dot (teal-bright, `aria-hidden`) + `UTC hh:mm` mono.
- Mobile: hide readout label's long part, keep `§ 03/08`, trace and a menu/palette trigger.
- The page body needs `padding-top: 56px` (or hero accounts for it) — handled in CSS via `--strip-h: 56px`.

### 5.2 `.chamber` — hero (`#top`)
- Background `--ink`, colour `--text-invert`, min-height `calc(100svh - var(--strip-h))`.
- Grid: left editorial column (headline, lead, CTAs, facts), right/bottom **Nerve Trace plate** `.trace-plate`.
- Headline: `--step-4`, Fraunces 380, tight line-height 1.02; accent `<em class="it">` in
  `--vermilion-bright`. Must contain H1 text "I explore the space between signal & threat."
  (line break allowed).
- `.trace-plate`: bordered (`1px solid var(--ink-line)`), background `--ink-raised`, with
  corner ticks (`.tick-tl .tick-tr .tick-bl .tick-br`), caption row in mono
  (`FIG. 00 — NERVE TRACE` / `LIVE` with blinking dot).
- Inside: the Nerve Trace SVG/positioned buttons: 7 station buttons (one per node section,
  in order: Identity, Intelligence, Investigations, Response, Projects, Journey, Contact)
  rendered as `<button type="button" data-node={section.id}>` inside
  `<div role="group" aria-label="Interactive section network">`. Each button has an
  accessible name containing the section node label (e.g. `Go to Intelligence`). Visual: a
  horizontal waveform `<path>` drawn through the stations, station = small tick + mono
  label; active station = vermilion spike + bright label. Keep buttons at least 32×32px
  hit area (labels can sit beside ticks).
- CSS: `.trace`, `.trace-line` (stroke `--vermilion-bright`, 1.5px, non-scaling), `.trace-station`,
  `.trace-station[aria-current="true"]`, `.trace-spike`.

### 5.3 `.sheet` / `.sheet-head` — section wrapper
- `SectionShell` renders `<section id={section.id} className="sheet sheet--paper|sheet--deep|sheet--ink">`
  with `.sheet-head` containing `.sheet-kicker` (`§ 02 — INTELLIGENCE`), `.sheet-index`
  big numeral (`02`), `.sheet-title` (heading), and optional `.sheet-lead`.
- `.sheet-index` in Fraunces 300, `--step-index`, colour `--paper-line-strong` on paper,
  `--ink-line` on ink; positioned in the margin rail on desktop (`position:absolute` left
  or within the rail column).

### 5.4 `.rule-ink` — heavy rule with vermilion segment
- 2px ink line full width with a 56×4px vermilion bar overlapping its left end. On ink
  surfaces, line `--text-invert`/`--ink-line` and bar `--vermilion-bright`.

### 5.5 `.stamp` — rubber stamp label
- Mono uppercase, `--step--2`, letter-spacing `.14em`, padding `.28rem .6rem`,
  border `2px double currentColor`, border-radius `2px`, transform `rotate(-1.5deg)`,
  colour variants: `.stamp--vermilion` (`--vermilion-text` on paper / `--vermilion-bright`
  on ink), `.stamp--teal`, `.stamp--amber`, `.stamp--ink` (`--text-invert` on ink).
- Used for: "ILLUSTRATIVE", "NOT A REAL INCIDENT", "LAB PRACTICE", "IN PROGRESS",
  "SAMPLE DATA", "HANDS-ON", "FAMILIAR".

### 5.6 `.slip` — ink slip (code/sample block)
- Dark block on paper or slightly raised block on ink: background `--ink`, colour
  `--text-invert`, border `1px solid var(--ink-line)`, radius `2px`, mono `--step--1`,
  line-height 1.7, padding `1.25rem 1.4rem`, overflow-x auto. `.slip__label` top row mono
  `--text-invert-soft` with a small vermilion square marker. On ink surfaces `.slip--raised`
  uses `--ink-raised`. Language tag `.slip__lang` in `--amber-bright`.

### 5.7 `.fiche` — content block unit (replaces "card")
- NO border-radius cards. A fiche is a ruled block: top border `2px solid var(--text)` (or
  `--ink-line` on ink), padding-top `1rem`, no background on paper (or `--paper` on deep
  bands), optional left vermilion tick on hover. Class `.fiche`. Modifiers `.fiche--deep`,
  `.fiche--ink`.
- Grids: `.fiche-grid` (auto-fit minmax(260px,1fr), gap 0 with column dividers `1px solid var(--paper-line)`
  and padding) for capabilities/projects/principles.

### 5.8 `.btn` buttons
- `.btn` base: mono uppercase `--step--1`, letter-spacing .1em, padding `.9rem 1.4rem`,
  border-radius `2px`, border `1.5px solid currentColor`, transition 160ms, no shadow.
- `.btn--signal` (primary on paper): background `--ink`, colour `--paper`, border `--ink`;
  hover: background `--vermilion-text`, border `--vermilion-text`.
- `.btn--signal-invert` (primary on ink): background `--vermilion-bright`, colour `--ink`;
  hover background `--paper`.
- `.btn--ghost`: transparent, border `--paper-line-strong` on paper / `--ink-line` on ink
  (`.btn--ghost-invert`), colour inherit; hover border `--text` / `--text-invert`.
- `.link` inline text link: colour inherit, text-decoration underline with
  `text-decoration-color: var(--vermilion)` and `text-underline-offset: .22em`; hover
  colour `--vermilion-text` / `--vermilion-bright`.

### 5.9 `.redact` — decorative redaction bar
- Inline-block height `.9em`, width `4em`, background `--text` on paper (or `--text-invert`
  on ink), vertical-align baseline, `aria-hidden="true"`, border-radius 1px.

### 5.10 `.chip` — mono tag
- Mono `--step--2`, uppercase, letter-spacing .1em, border `1px solid --paper-line-strong`
  (paper) / `--ink-line` (ink), padding `.2rem .5rem`, radius `2px`, bg transparent.

### 5.11 `.field` — form inputs (Contact)
- Inputs/textarea: transparent background, border `0 0 1.5px` bottom hairline `--paper-line-strong`,
  padding `.7rem 0`, body font, colour `--text`; focus: border-bottom `--teal` plus
  standard focus ring. Labels mono uppercase small.

### 5.12 `.tab` — dossier part navigation
- Vertical rail of numbered mono tabs on desktop (inside dossier overlay), horizontal scroll
  on mobile. Active tab: background `--ink`, colour `--paper`.

### 5.13 `.dossier` — full-screen case-file overlay
- Full-screen `position: fixed; inset: 0; z-index: 80; background: var(--paper); colour: var(--text)`;
  paper texture via repeating hairline background optional. Header row (sticky) with case
  code, title, `ILLUSTRATIVE` stamp, close button `.dossier__close`. Two-column: `.tab` rail
  + content. `.dossier__part` blocks on paper; samples inside `.slip`.

---

## 6. Motion

- framer-motion only. Ledger feel = restrained: `Reveal` primitive fades + translates 12px
  Y over 420ms `easeOut` with `viewport={{ once: true, margin: '-80px' }}`. No scale pops.
- `useReducedMotion()` must be respected in every animated component (hero trace, instrument
  LED, Reveal, dossier transition, command palette). Under reduced motion render static.
- Hero trace: one slow scan of the needle / stroke draw on mount (1200ms), then static;
  station hover/focus moves the active readout.
- Instrument LED: blinking via CSS `@keyframes ledger-blink` (opacity 1↔.35, 1.6s steps);
  disabled under `prefers-reduced-motion: reduce`.
- No parallax, no scroll-jacking, no canvas loops.

---

## 7. Accessibility non-negotiables

- Keep every accessible name and message asserted by tests (see §9).
- Skip link `.skip-link` visible on focus, top-left on ink.
- Focus-visible styles as in §2 for all interactive elements; never `outline: none` without replacement.
- Dialogs (palette, diagnostics, dossier): `role="dialog" aria-modal="true"`, labelled, Escape closes, focus moves in and returns to the opener (existing behaviour).
- Touch targets ≥ 40px; contrast ≥ 4.5:1 for all text.
- `@media (prefers-reduced-motion: reduce)` kills animations/transitions site-wide too.

---

## 8. File ownership map (do not edit outside yours)

| Owner | Files |
|---|---|
| Design System | `src/index.css`, `src/components/ui/*`, `index.html`, `public/favicon.svg`, `public/og-image.png`, `scripts/generate_brand_assets.py` |
| A — Shell & Hero | `src/App.tsx`, `src/App.test.tsx`, `src/components/Header.tsx`, `src/components/Footer.tsx`, `src/components/Toast.tsx`, `src/components/hero/Hero.tsx`, new `src/components/hero/NerveTrace.tsx`, delete `src/components/hero/NeuralNetwork.tsx` |
| B — Person sections | `src/components/sections/IdentitySection.tsx`, `IntelligenceSection.tsx`, `JourneySection.tsx`, `EducationSection.tsx`, `CertificationsSection.tsx`, `ContactSection.tsx` |
| C — Work & Response | `src/components/sections/InvestigationsSection.tsx`, `DossierOverlay.tsx`, new `ResponseSection.tsx`, `ProjectsSection.tsx`, `ProjectArt.tsx`, `src/components/sections/sections.test.tsx` |
| D — Overlays | `src/components/CommandPalette.tsx`, `src/components/CommandPalette.test.tsx`, `src/components/DiagnosticsPanel.tsx`, `src/hooks/*` |

`src/content/*`, `src/lib/*` are done and frozen. `src/components/ui/Reveal.tsx`, `SectionShell.tsx`, `SkipLink.tsx` belong to Design System only.

Workdir for every agent: `D:\FYP\portfolio\.claude\worktrees\signal-ledger-revamp` (run all commands from there; do NOT run git commands, do NOT touch the main checkout).

---

## 9. Structural / test contracts to preserve

- Section components keep signature: `({ section, content }: { section: Section; content: PortfolioContent })`; root `<section id={section.id}>` with visible `section.index` (two-digit) inside. `#top` (hero) is NOT numbered.
- `getSections` returns 8: identity 01, intelligence 02, investigations 03, response 04, projects 05, journey 06, education 07, contact 08 (certifications 08 / contact 09 when a cert exists). Components get the `Section` object with `.index` and `.label` from `getSections` — do not hardcode numbers.
- `App` renders `main#main > section[id]` in order: `top, identity, intelligence, investigations, response, projects, journey, education, contact`.
- Hero `role="group"` name `Interactive section network`; 7 buttons `data-node` = `identity, intelligence, investigations, response, projects, journey, contact`.
- CommandPalette: option count 12 (8 sections + `/signal`, `/whoami`, `/ping`, `/help`); keep `/skills` → intelligence, `/ping` → `'pong — the site is static and fully client-side.'`, `/signal` → diagnostics, `/help`. Add alias `/ir` → response (so typing `/ir` jumps to response). Update the test count to 12 and keep existing assertions.
- Diagnostics dialog name `Technical readout`; keep key sequence `signal`.
- Investigations: 7 cases, button names `Open dossier: CASE 001 …`; overlay semantics as before; close button name `Close case 003 dossier`; part headings unchanged: Case overview, Problem statement, Investigation context, Methodology, Technologies, Detection logic, Analysis, Findings, Resolution & recommendations, Lessons learned.
- Contact: labels Name/Email/Subject/Message; messages unchanged; honeypot `input[name="website"]` inside `[aria-hidden="true"]`; links: only GitHub.
- Certifications: heading `Verified knowledge` when certs exist; null when none.
- `ProjectsSection`: rename label `'Final year project'` → `'Capstone build'` (kind `'fyp'`), `'Web platform'` stays. No "final year", "semester" or WordPress wording anywhere in rendered UI.
- Content strings may contain HTML entities such as `&amp;` — render as plain text (React escapes). Never use `dangerouslySetInnerHTML`.

---

## 10. Per-component build checklist

**Design System**: rewrite `src/index.css` with all tokens/classes above + base resets + utilities; restyle `Reveal`, `SectionShell` (accepts `tone?: 'paper' | 'deep' | 'ink'`, defaults `'paper'`), `SkipLink`; `index.html` theme-color `#14110E`, `color-scheme: light`, noscript restyle; regenerate favicon (ink square, vermilion trace line, paper "A") and og-image 1200×630 (ink bg, Fraunces headline, vermilion trace, ANUP.EXE logotype) via `scripts/generate_brand_assets.py` using Pillow from `D:\FYP\.venv\Scripts\python.exe -I`.

**A**: `Header` → `.instrument` (brand button scrolls top or opens palette; palette trigger button labelled `Open command palette`; mobile shows `§ idx/total`); `Hero` → `.chamber` with NerveTrace; `Footer` → ink vault with section index links, GitHub links, disclaimer stamp, copyright; `Toast` → ink slip toast bottom-left; `App` wires everything with `getSections`; delete NeuralNetwork.tsx; update `App.test.tsx` (9 ids incl. `response`; numbered sections exclude `top`).

**B**: Identity → editorial lede with name/headline/status stamp, facts as ruled definition rows; Intelligence → capability clusters as `.fiche-grid` with exposure stamps and tech `.chip`s; Journey → ruled timeline (period rail + entries); Education → single ruled record (degree, institution, specialization, coursework); Certifications → unchanged contract, `.fiche`; Contact → `.field` form + direct channel + honest state note.

**C**: Investigations → evidence register: ruled rows per case (code, title, discipline stamp, summary, `Open dossier` button) — not cards; DossierOverlay → `.dossier` case file with `.tab` rail, stamp `ILLUSTRATIVE — NOT A REAL INCIDENT`, parts, samples in `.slip`; Response → ink `.sheet--ink` six-phase rail (`.response-rail`) numbered 01–06 with name, summary, actions, output, plus `.response-principles`; Projects → ledger of plates with `ProjectArt`, status stamp, stack chips, links; update `sections.test.tsx` to 7 cases and add a ResponseSection smoke test (heading + 6 phases).
