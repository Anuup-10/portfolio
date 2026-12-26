# ANUP.EXE — The Digital Nerve Center

Personal portfolio site for **Anup Bhandari** — cybersecurity enthusiast focused on SOC operations, SIEM monitoring, threat detection and network security.

> Exploring the space between signal and threat.

- **Live site:** https://anuup-10.github.io/portfolio/
- **Stack:** React 19, TypeScript (strict), Vite 6, Tailwind CSS 4, Framer Motion, Lucide icons
- **Backend:** none. Static site, zero third-party requests at runtime, no cookies, no analytics.
- **License:** [MIT](./LICENSE)

---

## What is in the site

| # | Section | What it holds |
|---|---------|---------------|
| — | Hero | Headline, intro, primary/secondary CTAs, metadata readout, and an interactive canvas neural network whose nodes open each section |
| 01 | Identity — *Behind the Signal* | Who Anup is, interests, philosophy, current direction |
| 02 | Intelligence — *My Technical Ecosystem* | Capability clusters (SIEM, endpoint, operating systems, network, threat intelligence, web app security, web development) with honest `hands-on` / `familiar` exposure labels |
| 03 | Investigations — *Under the Surface* | Six case dossiers (001–006). Each opens a ten-part report built from clearly labelled **illustrative, sanitised sample data** |
| 04 | Project Archive | ARTEX Defence, ARTEX Target (both real, linked to GitHub), SIEM practice notes, GuideMyAdventure, and a "next build" placeholder |
| 05 | Journey | Interactive timeline — only confirmed facts, dates left configurable |
| 06 | Education | Texas College of Management & IT — Bachelor of Computer Science, Cyber Security & Network Technology (Third Year / Sixth Semester) |
| 07 | Certifications | **Hidden automatically** while none are listed. Section numbers are computed, so adding one renumbers everything cleanly |
| 08 | Contact | GitHub (real), email / LinkedIn placeholders, validated contact form, location |

**Signature interactions**

- **Neural network navigation** — the hero sculpture reacts subtly to the pointer, respects reduced-motion, pauses when offscreen, and falls back to a plain static backdrop on small screens or when motion is reduced. Every node is also reachable through the header, the jump menu and the footer, so the canvas is never the only way to navigate.
- **Jump menu (command palette)** — `Ctrl/⌘ + K` or `/` anywhere; tries `/about`, `/skills`, `/investigations`, `/projects`, `/journey`, `/education`, `/certifications`, `/contact`, plus small system commands (`whoami`, `diagnostics`, `ping`, `help`).
- **Easter eggs** — type `signal` or `artex` outside an input field, `G` then `H` to jump to the top, and a hidden diagnostics panel with the keyboard shortcuts and build readout. None of them are required to find any information.

---

## Run it locally

Requires Node 22+ (developed on Node 26) and npm.

```bash
npm ci
npm run dev        # http://localhost:5173
```

| Script | Purpose |
|--------|---------|
| `npm run dev` | Vite dev server with HMR |
| `npm run build` | `tsc --noEmit` + production bundle into `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run typecheck` | TypeScript strict check only |
| `npm run lint` | ESLint (flat config) |
| `npm test` | Vitest + Testing Library (jsdom) — 47 tests |

### Base path (important on Git Bash)

The site is hosted as a GitHub **project** page at `/portfolio/`, so production builds must be made with `BASE_PATH=/portfolio/`.

```bash
# Git Bash on Windows — stop MSYS rewriting "/portfolio/" into a Windows path
MSYS_NO_PATHCONV=1 BASE_PATH=/portfolio/ npm run build

# PowerShell / cmd / Linux / macOS
BASE_PATH=/portfolio/ npm run build
```

Leaving `BASE_PATH` unset builds for the domain root (`/`), which is what you want for a custom domain or a local preview.

---

## Editing content

**All copy lives in `src/content/portfolio.ts`.** Components read from it; they contain no personal facts of their own. The shape is typed in `src/content/types.ts`, and `src/content/portfolio.test.ts` guards the invariants (unique IDs, every case having all ten dossier parts, no placeholder URLs presented as real, section links resolving, etc.).

Things worth knowing before you edit:

1. **Illustrative dossiers.** The six investigations are written as sanitised sample walkthroughs based on practice topics — not client work. Keep the `ILLUSTRATIVE_DISCLAIMER` in place and do not add real logs, customer data, internal IPs/hostnames or live detection rules. When you replace sample values with your own, keep them sanitised.
2. **Status badge.** `owner.status.openToOpportunities` is `false`, so the "Open to professional opportunities" status is not shown. Flip it to `true` only once you have confirmed you want that displayed.
3. **Certifications.** `certifications: []` hides section 07 entirely. Add entries (`name`, `issuer`, `year` or similar as typed) and the section appears; numbering of later sections recomputes from `getSections()`.
4. **Journey dates.** Items with `period: null` render "Period not stated". Fill in only dates you can confirm.
5. **Projects.** `repoUrl` / `demoUrl` set to `null` render without a link for that target — the UI never invents a URL. GuideMyAdventure currently has no public URLs.
6. **Contact.** `owner` email and LinkedIn are `null`; the UI shows them as placeholders rather than fake addresses.

A full list of what only you can supply is in [`docs/owner-checklist.md`](./docs/owner-checklist.md).

---

## Configuration

Copy `.env.example` to `.env.local` for local overrides. Nothing secret belongs in this repo.

| Variable | Default | Effect |
|----------|---------|--------|
| `BASE_PATH` | `/` | Vite `base`. Set to `/portfolio/` for GitHub Pages project hosting |
| `VITE_SITE_URL` | `https://anuup-10.github.io/portfolio/` | Canonical, Open Graph and Twitter URLs in the built `index.html` |
| `VITE_CONTACT_ENDPOINT` | *(empty)* | HTTPS URL that accepts `POST` JSON `{ name, email, subject, message, website }` |

**Contact form behaviour.** Validation and output encoding are real. With no endpoint configured, the form does *not* pretend to send: it tells the visitor that delivery is not configured and offers a `mailto:` fallback. If an endpoint is set, the request is sent with `fetch`, a 10 s timeout, and a honeypot field (`website`) that silently rejects bots. The site itself has no server, so rate limiting / CSRF belong on whatever endpoint you point it at.

**Custom domain later.** Set `VITE_SITE_URL` (e.g. as a repository Variable — see the commented lines in `.github/workflows/deploy.yml`), add a `CNAME` file in `public/`, and rebuild. Also update the URLs hard-coded in `public/robots.txt` and `public/sitemap.xml`, and set `BASE_PATH` to `/`.

---

## Deployment — GitHub Pages

Hosted from `main` via GitHub Actions; no `gh-pages` branch.

1. **`.github/workflows/deploy.yml`** runs on every push to `main` (and on manual dispatch):
   - `npm ci`, `npm run build` with `BASE_PATH=/portfolio/`
   - `actions/configure-pages@v5` with `enablement: true`
   - uploads `dist/` and deploys it with `actions/deploy-pages@v4`
2. **Pages source must be "GitHub Actions".** The workflow tries to enable Pages itself (`enablement: true`). If that step is rejected (some repositories restrict it for the default token), do it once by hand:
   **Settings → Pages → Build and deployment → Source: GitHub Actions**, then re-run the "Deploy to GitHub Pages" workflow from the Actions tab.
3. **`.github/workflows/ci.yml`** runs lint, typecheck, tests and a production build on every push and pull request.

Optional: set `VITE_CONTACT_ENDPOINT` or `VITE_SITE_URL` under **Settings → Secrets and variables → Actions → Variables**.

---

## Security and privacy posture

- **No runtime third-party requests.** Fonts are bundled (`@fontsource`), icons are tree-shaken, there are no scripts, pixels or CDNs. The Content-Security-Policy is `default-src 'self'` plus `connect-src 'self' https:` (only for the optional contact endpoint) and `form-action 'self' https:`.
- **CSP is injected at build time** (`contentSecurityPolicy` plugin in `vite.config.ts`) so it only ships in the production HTML.
- **No secrets in the client.** Everything prefixed `VITE_` is public by definition; never put tokens there.
- **Input handling.** Contact input is trimmed, length-limited and validated; output is rendered through React (auto-escaped); there is no `dangerouslySetInnerHTML` anywhere; external links use `rel="noopener noreferrer"`.
- **No fabricated security claims.** The dossier data is labelled illustrative; no statistics, metrics, employers, certifications or testimonials are invented.

A note on headers: GitHub Pages does not let you set arbitrary response headers, so `X-Frame-Options`, `Referrer-Policy` etc. are not configurable there. The CSP meta tag is the main enforceable control; if you move to Netlify/Cloudflare Pages later, add the same policy as a real header.

---

## Repository layout

```
.
├── .env.example
├── .github/workflows/{ci.yml,deploy.yml}
├── docs/                     design, architecture, testing, owner checklist
├── public/                   favicon, og-image, robots.txt, sitemap.xml
├── src/
│   ├── components/
│   │   ├── hero/             Hero, NeuralNetwork (canvas)
│   │   ├── sections/         Identity, Intelligence, Investigations + DossierOverlay, Projects + ProjectArt, Journey, Education, Certifications, Contact
│   │   ├── ui/               SectionShell, Reveal, SkipLink
│   │   ├── CommandPalette, DiagnosticsPanel, Header, Footer, Toast
│   ├── content/              portfolio.ts (all copy), types.ts, portfolio.test.ts
│   ├── hooks/                useReducedMotion, useScrollSpy, useLockBodyScroll
│   ├── lib/                  contact.ts, sections.ts (+ tests)
│   ├── test/setup.ts
│   ├── App.tsx, main.tsx, index.css
├── index.html
├── vite.config.ts
├── eslint.config.js
└── tsconfig.json
```

More detail in [`docs/architecture.md`](./docs/architecture.md), [`docs/design-system.md`](./docs/design-system.md), [`docs/creative-concepts.md`](./docs/creative-concepts.md) and [`docs/testing-report.md`](./docs/testing-report.md).

---

## Accuracy and scope

This is a personal portfolio, not a security product. It describes practice topics and a university final-year project; it does not claim professional employment, certifications, client work or benchmark results. The six dossiers are **illustrative reconstructions on sanitised sample data** and say so in the UI. Anything the owner has not confirmed is displayed as unknown or left out rather than guessed.
