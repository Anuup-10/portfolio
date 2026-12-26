# Creative concepts

The first design ("Nerve Center": dark navy room, mint glow, canvas node-link hero, every section a card) shipped, then was rejected by the owner as too close to the generic dark-cyber-portfolio template. This file records the original exploration and the revamp decision.

## Original round (superseded)

**Concept A — "Nerve Center" (shipped, later replaced).** A dark operations room with an interactive node-link canvas, mint on near-black, oversized serif headings, a jump menu and hidden extras. It worked, but it is the look most developer portfolios share: dark background, neon accent, glow, card grid.

Concepts **B — "Field Notebook"** (cream paper, ink serif, red pencil annotations) and **C — "Signal Monitor"** (literal SOC console) were sketched but not chosen at the time. B is the seed of the revamp.

## Revamp round — concept chosen: SIGNAL LEDGER

**Idea.** *"A field notebook from the incident room."* The page opens in an **ink Signal Chamber** (dark, warm, like the inside of a rack at night) where the hero is a single **vermilion oscilloscope "Nerve Trace"** running through seven stations. As you scroll, the lights come on: every reading section sits on a **warm paper ledger sheet** with a huge serif index numeral, mono kickers, hairline rules, stamps and exposure "slips". The Incident Response section drops back into **ink** as the incident room itself, then the page closes in the ink Vault footer.

**Why it fits.** It is genuinely uncommon: light, editorial paper for the reading matter (where most dark portfolios are hard to read) paired with a dark signal chamber; the trace is a line, not a glowing network of dots; the UI vocabulary (ledger, sheet, fiche, slip, stamp, redaction) reads as an investigator's notebook rather than a SaaS dashboard. It keeps the tagline literal — *the space between signal (vermilion trace) and threat (the ink void)*.

**Owner brief it answers.**
- Removes the WordPress/stack aspect and all semester/year-standing details.
- Adds **Incident Response** as a first-class pillar: a capability cluster, the six-phase lifecycle section, CASE 007 and role/identity framing.
- Fully new design language, not a reskin: new tokens, new fonts' roles, new section tones, new components, new hero interaction, regenerated brand assets.

**Risks handled.** Dark-to-light transitions can feel disjointed → the ink/paper alternation is deliberate and driven by section *kind* (reading = paper, incident room = ink, signals = ink), with a shared hairline, mono kicker and stamp vocabulary tying it together. Oscilloscope trace as decoration → every station is a real button; the SVG is `aria-hidden`; reduced motion renders the still trace. Paper texture must stay CSS-only → no image textures, just flat warm tones and 1px rules.

**Alternatives kept as influences.** Concept C's command palette (`Ctrl/⌘ + K`, `/ir`, `/response`) and hidden Technical readout survive; the dossier overlay stays a focused case sheet, restyled as a ledger document.

## Decision

**SIGNAL LEDGER**, executed with subagents split by concern (design system, shell & hero, person sections, work & response, overlays, QA, docs). Full art direction, tokens and component contracts: [`redesign/art-direction.md`](./redesign/art-direction.md).
