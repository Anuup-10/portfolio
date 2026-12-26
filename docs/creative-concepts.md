# Creative concepts (Phase 2)

Three directions were sketched before any code was written, scored against the brief (identity fit, originality, usability, accessibility, buildability with the required stack, and honesty with the owner's real material), and one was selected.

## Concept A — "Nerve Center" (selected)

**Idea.** A dark, precise operations room rendered as an editorial magazine. An interactive node-link sculpture sits in the hero as a living *digital nervous system*: nodes stand for Identity, Intelligence, Investigations, Projects, Journey and Contact, and the eye travels the connections between them. Scrolling expands the network into the page; each section is a *terminal* on that network, not a card in a grid. Metadata is set in monospace like telemetry; headlines are oversized serif for contrast.

**Why it fits the owner.** SOC and threat-detection work is literally about finding the signal among noise in a graph of events. The metaphor maps to the discipline, matches the tagline, and gives the spec's "cinematic scroll transition" and node-navigation a natural form. It also lets the six investigation dossiers read as classified-but-declassified case files, which is the tone the material wants.

**Risks and how they were handled.** Canvas WebGL/"3D" can be cliché, heavy and hostile to keyboard users. Mitigation: custom 2D canvas with a hand-written pseudo-3D projection (no Three.js), generous respect for `prefers-reduced-motion`, paused rendering offscreen, a static path on small screens, and full parallel navigation through header, jump menu and footer so the sculpture is never load-bearing. The "Matrix green terminal" cliché is avoided by using mint sparingly on near-black with warm white serif display type.

## Concept B — "Field Notebook" (not selected)

**Idea.** A light-paper investigative journal: cream background, ink-black serif, red pencil annotations, evidence tags and thread lines linking timeline items to dossiers.

**Strengths.** Very distinctive against typical dark developer portfolios; excellent reading comfort for long case studies; low motion footprint.

**Why not.** The brief specifies an Obsidian/Midnight Navy/Electric Mint palette and a 3D hero sculpture, and the owner's identity ("cybersecurity enthusiast", SOC) reads more naturally at night; a paper notebook would also make the hero network feel bolted on. Kept as an influence: dossier layouts borrow the editorial, footnoted feel of a case file.

## Concept C — "Signal Monitor" (not selected)

**Idea.** A literal SOC console: left rail with event stream, severity chips, sparkline panels and a command palette as the primary surface.

**Strengths.** Strongly on-brand for a SOC analyst; the command palette becomes the core interaction; very easy to communicate.

**Why not.** It collapses into the generic "dark dashboard SaaS" template the brief warns against, risks looking like a product UI rather than a person, and pushes the actual story (investigations, education, projects) behind chrome. Kept as an influence on the interaction layer: the jump menu (`Ctrl/⌘ + K`), the monospace metadata readout and the hidden diagnostics panel are echoes of this concept.

## Decision

**Concept A — "Nerve Center"**, with the editorial layout discipline of B and the command-driven interaction layer of C. The named sections, signatures (neural navigation, capability ecosystem, dossiers, timeline, command palette, hidden extras) and the "asymmetrical, generous negative space, controlled borders" art direction all follow from that choice.
