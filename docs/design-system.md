# Design system

## Palette

Defined as Tailwind CSS 4 theme tokens in `src/index.css`; used by name (`bg-obsidian`, `text-mint`, `border-[var(--hairline)]`, …) so a change here moves the whole site.

| Token | Hex | Role |
|-------|-----|------|
| `--color-obsidian` | `#080B10` | Page background. Near-black with a blue cast, never pure `#000` |
| `--color-navy` | `#101722` | Secondary background bands (alternating sections, footer) |
| `--color-panel` | `#17212D` | Raised surfaces: dossier sheets, palette, cards |
| `--color-mint` | `#43E6B1` | Primary accent — links, active states, focus ring, key data points |
| `--color-ice` | `#54C8E8` | Secondary accent — sparingly, for the second data series / hover nuance |
| `--color-chalk` | `#F1F5F9` | Primary text |
| `--color-ash` | `#9AA8B8` | Secondary text, captions, labels |
| `--hairline` | `rgb(241 245 249 / 0.09)` | Borders and dividers |
| `--hairline-strong` | `rgb(241 245 249 / 0.16)` | Hover / emphasis borders |

Rules of use: mint and ice are **selective** — used for one focal element per view (active node, metric, current timeline marker), not as fills across large areas. No gradient washes or glows; at most a soft radial vignette behind the hero canvas. Text/background contrast was computed from the token values and clears WCAG AA comfortably: `chalk` on `obsidian` 18.0:1; `ash` on `obsidian` 8.1:1; `mint` on `obsidian` 12.4:1; `ice` on `obsidian` 10.1:1. Even on the lightest surface (`panel`) the lowest pairing, `ash`, is 6.7:1.

## Typography

All three families are self-hosted via `@fontsource-variable` packages — no Google Fonts request at runtime.

| Role | Family | Usage |
|------|--------|-------|
| Display | **Fraunces Variable** (serif, weight 400, full italic imported) | Oversized section headings, case titles, pull quotes. Regular weight, tight tracking, large size |
| Body | **Manrope Variable** | Paragraphs, UI labels, buttons. Never below 0.875rem for body copy |
| Mono | **JetBrains Mono** 400/500 | Metadata readouts, section numbers, tags, code snippets, keyboard hints |

Scale is fluid (`clamp()`): hero headline runs from roughly 2.6rem on mobile to 7rem+ on wide screens. Uppercase mono eyebrow labels with wide letter-spacing (`tracking-[0.2em]`) mark every section. Mono is used for *facts that read like data*; serif for *statements*; sans for *explanation*.

## Layout and grid

- 12-column architectural grid feel expressed through CSS grid in each section, with a max content width around 72rem and generous side padding.
- **Asymmetry on purpose:** headings sit in a narrow left column while content occupies an offset right column; alternate sections flip the weight; the dossiers overlay as a right-hand sheet with a dimmed backdrop.
- **Negative space:** each section has a large vertical rhythm (roughly 6–9rem between blocks on desktop), with a numbered eyebrow and rule line to anchor it.
- **Controlled borders:** 1px hairlines only, no heavy outlines, no drop shadows on dark — elevation is indicated by background step (`obsidian → navy → panel`).
- Section numbers are computed from the visible section list (`src/lib/sections.ts`), so hiding Certifications renumbers the sections without gaps.

## Motion

- Framer Motion is used for reveal-on-scroll (`Reveal`), section transitions, the dossier sheet opening and the palette.
- Easing: one shared `--ease-out-expo` curve. Durations are short (150–400 ms) for UI, longer only for the hero canvas intro.
- **Reduced motion** is a first-class path: `useReducedMotion()` (and the matching media query) disables scroll reveals and the canvas animation loop; the hero paints a single static frame; the palette and overlays switch to instant opacity changes.
- No autoplaying loops, no parallax on text, no content that is hidden until an animation plays.

## Accessibility

- Semantic landmarks (`header`, `main`, `nav`, `footer`, `section` with `aria-labelledby`), one `h1`, ordered heading levels.
- Skip link to main content; visible `:focus-visible` ring (2px mint, 3px offset); logical tab order; Escape closes overlays; focus is trapped in the palette/dossier and returned to the trigger on close; body scroll locked while overlays are open.
- Decorative canvas/art is `aria-hidden`; network node targets exist again as real buttons/links outside the canvas.
- Colour is never the only signal (exposure labels are text, not just colour).
- Alt text on any images; icons paired with text or `aria-label`.

## Iconography

Lucide icons only, stroke width kept uniform; used at small sizes as functional markers (external link, arrow, close, copy), not as decoration.
