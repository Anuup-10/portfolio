# Design system — SIGNAL LEDGER

The revamped visual language is **SIGNAL LEDGER**, *"a field notebook from the incident room."* It replaces the earlier dark navy + mint "Nerve Center" palette with a two-material system: an **ink Signal Chamber** that opens and closes the page, and **warm paper ledger sheets** that carry the reading sections in between, annotated with vermilion stamps and a single vermilion oscilloscope trace. Full rationale, tokens and component contracts are in [`redesign/art-direction.md`](./redesign/art-direction.md); this file is the working summary.

## Palette

Defined as CSS custom properties and Tailwind 4 `@theme` tokens in `src/index.css`. One light colour scheme (`color-scheme: light`), theme colour `#14110E`.

| Token | Hex | Role |
|-------|-----|------|
| `--paper` | `#F4EFE3` | Ledger sheet background |
| `--paper-deep` | `#E9E2D2` | Secondary paper tone (nested blocks, alternating sections) |
| `--paper-line` / `--paper-line-strong` | `#D3C9B4` / `#B5A88E` | Rules and dividers on paper |
| `--ink` | `#14110E` | Signal Chamber / Vault background, "ink" bands |
| `--ink-raised` | `#1E1A15` | Raised ink surfaces (fiche, dossier on ink) |
| `--ink-line` | `#332B22` | Rules and grid strokes on ink |
| `--text` | `#1A1713` | Primary text on paper |
| `--text-soft` | `#4B443B` | Secondary text on paper |
| `--text-faint` | `#665D4F` | Captions, metadata on paper |
| `--text-invert` | `#F4EFE3` | Primary text on ink |
| `--text-invert-soft` | `#BDB2A0` | Secondary text on ink |
| `--vermilion` | `#D0401F` | Graphic accent on paper (trace, stamps, rules) — not body text |
| `--vermilion-text` | `#B3311A` | Accessible vermilion text on paper |
| `--vermilion-bright` | `#FF5A36` | Vermilion on ink (trace, live indicator) |
| `--teal` / `--teal-bright` | `#146B52` / `#3DDC97` | Positive / resolved / "signal acquired" state |
| `--amber` / `--amber-bright` | `#7A5200` / `#F2B33D` | Caution / in-progress state |

Transitional aliases (`.text-mint`, `.text-chalk`, `.text-ash`) remain mapped onto the new palette so any straggler class still resolves.

Rules of use: vermilion is the one signal colour and appears as line work, stamps and small markers — never as a large fill on paper. Teal and amber are reserved for state (labels, indicators). No glows, no gradient washes, no glassmorphism.

## Typography

All three families are self-hosted via `@fontsource-variable` packages — no Google Fonts request at runtime.

| Role | Family | Usage |
|------|--------|-------|
| Display | **Fraunces Variable** (serif, full italic imported) | Sheet titles, case titles, pull quotes, the `ANUP.EXE` nameplate, oversized section index numerals |
| Body | **Manrope Variable** | Paragraphs, UI labels, buttons |
| Mono | **JetBrains Mono** 400/500 | Kickers, section indices, readouts, stamps, trace captions, keyboard hints |

Steps are fluid (`clamp()`): `--step--2` 0.72rem, `--step--1` 0.82rem, `--step-0` 1rem/1.65, `--step-1` → 1.28rem, `--step-2` → 2.2rem, `--step-3` → 3.4rem, `--step-4` → 6.2rem, `--step-index` (the oversized two-digit section numeral) → 9.5rem. Mono is for *facts that read like data*; serif for *statements*; sans for *explanation*.

## Layout, tones and components

- **Shell:** `--shell: 1280px`, `--gutter: clamp(20px, 4vw, 56px)`, `.ledger` grid with an 84px margin rail, sticky strip `--strip-h` 56/52px, `--section-pad clamp(72px, 10vw, 136px)`.
- **Section rhythm:** every section is a `.sheet` with a tone modifier — `sheet--paper`, `sheet--deep`, `sheet--ink`. Current order: identity paper → intelligence deep → investigations paper → response ink → projects paper → journey deep → education paper → contact deep. Hero and footer are ink.
- **Sheet anatomy:** `.sheet-head` (`.sheet-kicker`, `.sheet-index`, `.sheet-title`, `.sheet-lead`, `.sheet-readout`) above a `.rule-ink` hairline and `.sheet-body`. Section numbers are computed from the visible section list (`src/lib/sections.ts`), so hiding Certifications renumbers later sections without gaps.
- **Signature components:** `.chamber` + `.trace-plate` (oscilloscope plate with `tick-*` marks, `.trace-line`, `.trace-station[aria-current="true"]`, `.trace-spike`, `.trace-caption`, `.trace-live`); `.fiche` / `.fiche--deep` / `.fiche--ink` (ledger card with hairline + corner grid); `.slip` (exposure slip), `.stamp` (vermilion / teal / amber / ink status stamp), `.redact`, `.chip`, `.btn--signal` / `.btn--ghost` (+ `-invert` variants), `.link`, `.field`, `.dossier*` (full-screen case sheet), `.response-rail` / `.response-step` / `.response-principles`.
- **Cascade note:** Tailwind utilities live in `@layer utilities`, so the unlayered component classes (`.fiche`, `.response-rail > li`, `.response-principles`) win over utility classes on the *same* element. Put Tailwind layout utilities (grid/flex/padding) on an inner wrapper inside `.fiche`, not on `.fiche` itself.
- **Borders and elevation:** 1px rules only; elevation is a tone step (`paper → paper-deep`, `ink → ink-raised`). No drop shadows on ink, no heavy outlines.

## Motion

- Framer Motion only. Shared `Reveal` wrapper: 12px rise, 420ms ease-out, once, viewport-triggered.
- Easing is short and calm; the nerve trace has a single idle drift and a `ledger-blink` indicator for the live caption. No autoplaying video, no parallax on text, no content hidden until an animation plays.
- **Reduced motion** is first-class: every animated component checks `useReducedMotion()`; the trace renders its full static path; `Reveal` becomes a no-op; the single `!important` block in `src/index.css` neutralises transitions/animations under `prefers-reduced-motion: reduce`.

## Accessibility

- Semantic landmarks (`header`, `main`, `nav`, `footer`, `section` with `aria-labelledby`), one `h1`, ordered heading levels, skip link to `#main`.
- Visible `:focus-visible` ring (vermilion on paper, bright vermilion on ink, 3px offset); logical tab order; Escape closes overlays; focus moves into and returns from dialogs; body scroll locked while overlays are open.
- The oscilloscope trace is `aria-hidden`; its seven stations are real `<button type="button">` elements with `aria-label` "Go to …" and exactly one `aria-current="true"`.
- Colour is never the only signal (exposure labels and stamps carry text).
- Contrast: text tokens were chosen per surface (e.g. `--text` on `--paper` ≈ 15:1, `--text-soft` on `--paper` ≈ 8:1, `--text-invert` on `--ink` ≈ 15:1, `--text-invert-soft` on `--ink` ≈ 7.5:1; `--vermilion-text` on paper ≈ 5.4:1, `--vermilion` reserved for graphics). See the QA report for the measured table.

## Iconography

Lucide icons only, uniform stroke; small functional markers (external link, arrow, close, copy), never decoration.
