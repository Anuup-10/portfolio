# Owner-information checklist

The site is complete and deployed with **only the facts you supplied**. Nothing below was guessed or invented: where information was missing, the UI shows a placeholder or hides the element. Work through this list when you are ready; every change is a small edit to `src/content/portfolio.ts` followed by a push to `main` (the deploy workflow republishes automatically).

## 1. Contact channels (section 08)

- [ ] **Email** — set `contact.email` (currently `null`). Until then the contact section shows it as pending, not as a fake address.
- [ ] **LinkedIn** — set `contact.linkedin` (currently `null`) to your full profile URL (`https://www.linkedin.com/in/…`).
- [ ] **Contact form delivery** — without a backend the form honestly says delivery is not configured and offers a `mailto:` fallback. To enable real delivery, point `VITE_CONTACT_ENDPOINT` at an HTTPS endpoint that accepts `POST` JSON `{ name, email, subject, message, website }` and returns 2xx. Add it as a repository Variable (Settings → Secrets and variables → Actions → Variables) and uncomment the matching line in `.github/workflows/deploy.yml`. The endpoint — not this static site — must handle rate limiting and CSRF.
- [ ] **GitHub** — already set to `https://github.com/Anuup-10`.

## 2. Status badge (hero metadata)

- [ ] `owner.status.openToOpportunities` is `false`, so "STATUS: OPEN TO PROFESSIONAL OPPORTUNITIES" is hidden. Flip it to `true` **only after you have confirmed** you want it displayed. `owner.status.label` holds the text.

## 3. Journey dates (section 06)

Only confirmed periods are shown; items with `period: null` render "Period not stated".

- [ ] Started Bachelor of Computer Science — add year/period if you want it shown.
- [ ] Built GuideMyAdventure — add year/period if you want it shown.
- [ ] "Security operations practice" — currently `Ongoing`; add a start date only if accurate.
- [ ] Final-year project (ARTEX) — currently `Final year · in progress`; update when it is completed, together with the README of the ARTEX repos.

Rule: add dates only when you can confirm them. Omit rather than approximate.

## 4. Certifications (section 08)

- [ ] `certifications` is `[]`, which hides section 08 and numbers Contact as 08. Add an entry for each certification you actually hold (see the `Certification` type in `src/content/types.ts`: name, issuer, year, optional verification URL). The section reappears as 08 and Contact shifts to 09 automatically. Do not add in-progress or planned certifications as if earned.

## 5. Projects (section 05)

- [ ] **GuideMyAdventure** — `repoUrl` and `demoUrl` are `null`, so no link is shown. Add the GitHub repository URL and/or the live site URL when you are happy to publish them.
- [ ] **SIEM Monitoring & Detection Queries** — practice work; add a repository URL only if you publish sanitised notes/queries (never real customer logs, internal IPs, hostnames or live detection rules).
- [ ] **Next build** — placeholder card; replace or remove as you like.
- [ ] **ARTEX Defence / ARTEX Target** — already linked to `https://github.com/Anuup-10/artex-defence` and `https://github.com/Anuup-10/artex-target`. Update `status` strings if the projects move on.

## 6. Claims to confirm

- [ ] **Exposure labels** on each technology (`hands-on` vs `familiar`) in `capabilities`. These are honest self-assessments written from your topic list — swap any you would describe differently.
- [ ] **Interests** list in `identity.interests` — ten items taken from your brief; remove any that no longer fit.
- [ ] **Investigation dossiers** — all seven cases (CASE 001–007) are written as *illustrative, sanitised sample walkthroughs on the practice topics you listed*, and the UI says so. CASE 007 walks a credential-theft incident through the six-phase response lifecycle. If you later want to base one on real practice, replace the sample values with sanitised ones only and keep the "illustrative / sample" captions where the data is synthetic. Never paste real customer logs, internal infrastructure, confidential IPs or sensitive production rules.
- [ ] **Incident Response section (04)** — `response.phases` (Preparation, Identification, Containment, Eradication, Recovery, Lessons Learned), `response.principles` and `response.note` are written as lab practice, not a claim of production incident work. Keep the "Lab practice" stamp, the "Illustrative · lab practice" label and the note unless you can back a stronger claim. Edit the six phase texts to match your own process.
- [ ] **Capability clusters** — the Incident Response cluster (`ir-*` items) was added from your brief; check the exposure labels (`hands-on` vs `familiar`) as above.
- [ ] **Removed on request** — semester/year-standing wording and all WordPress-stack wording were removed from the content and guarded by tests. Do not reintroduce them.
- [ ] **Education** — Texas College of Management & IT, Bachelor of Computer Science, Cyber Security & Network Technology. Confirm each field is exactly right.

## 7. Site configuration

- [ ] **Custom domain** (optional) — if you attach one later: set `VITE_SITE_URL` as a repository Variable, add `public/CNAME`, set `BASE_PATH` to `/` in `deploy.yml`, and edit the URLs in `public/robots.txt` and `public/sitemap.xml`. See README → Configuration.
- [ ] **Social preview** — `public/og-image.png` (1200×630) was generated for the default URL; replace it only if you change the branding.
- [ ] **LICENSE** — MIT, copyright Anup Bhandari (2026). Change if you prefer another licence.
- [ ] **GitHub Pages source** — confirm Settings → Pages → Source is "GitHub Actions" if the first deploy workflow reported that Pages could not be enabled automatically.

## 8. Manual browser checks (not possible in the build environment)

See `docs/testing-report.md` → "Not verified here" for the list: responsive sizes, Nerve Trace station behaviour and reduced-motion mode, keyboard-only pass, screen-reader smoke test, Lighthouse run, contact form states, live URL smoke test and social preview.
