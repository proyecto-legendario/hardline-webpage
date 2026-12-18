# hardline-webpage

Marketing and landing home for **Hardline** — the 75 Hard tracker you buy
once. No subscription, no account, no data leaves the phone. English and
Spanish.

This repo holds every marketing and landing effort for the iOS app
([75-hard-challenge](https://github.com/proyecto-legendario/75-hard-challenge)).
The app repo stays product-only; marketing strategy, store/ads copy
packages, and the static landing site live here.

## Layout

- `site/` — the agent-ready static landing site (EN + ES). Hand-written
  HTML + CSS, vanilla JS for the finish-date calculator only. Machine
  readable files at the root: `llms.txt`, `pricing.txt`, `robots.txt`,
  `sitemap.xml`. Deployed on Vercel. `site/base.css` holds the shared
  tokens, header and footer; the design system is [`DESIGN.md`](./DESIGN.md).
- `docs/brand/brand-style.md` — the brand style on one page: look, voice,
  "we'd say this, not that".
- `design/samples/` — the three style directions the brand was chosen from
  (not deployed; open `index.html` through a local server).
- `docs/marketing/` — the living marketing docs:
  [`feature-brief.md`](./docs/marketing/feature-brief.md) (the app's
  features as landing input),
  [`strategy-map.md`](./docs/marketing/strategy-map.md) (channels, money
  model, runway) and [`search-demand.md`](./docs/marketing/search-demand.md)
  (measured demand, keyword tiers), plus
  [`first-customer-runbook.md`](./docs/marketing/first-customer-runbook.md)
  (the Dec 17 → Jan 15 launch checklist), plus raw trend exports in `data/`.
- `apple/` — export scripts for the Apple APIs plus the gate math:
  `apple:asa-export` / `apple:asc-export` / `apple:gate`; report files and
  the key setup live in
  [`docs/marketing/reports.md`](./docs/marketing/reports.md).
- `.opencode/` — the repo's agent config; defines the `market` subagent
  (read-only Apple data pulls, gate math, KPI drafts).
- `.agents/product-marketing.md` — the product-marketing context doc;
  every other deliverable reads it.
- `docs/plans/` — numbered plans for this repo, same conventions as the
  app repo.

## Deploying

`site/` is static; it ships to Vercel (project `hardline-webpage`,
[`https://hardline-webpage.vercel.app`](https://hardline-webpage.vercel.app)).
Pushes to `main` auto-deploy to production; any other pushed branch
auto-deploys a **live preview** at
`https://hardline-webpage-git-<branch>-luisejrobles-projects.vercel.app`
(public, no auth) and comments on PRs. Custom domains, DNS and the App
Store privacy-policy URL are owner actions — see
[`docs/marketing/hosting.md`](./docs/marketing/hosting.md).

## Rules

- Writing is English-only in docs; the site serves EN + ES pages.
- No backend, static files only. Two exceptions, both cookieless Vercel
  platform scripts served from `/_vercel/*` — no cookies, no PII, the
  only tracking on the site: Web Analytics
  (`/_vercel/insights/script.js`) and Speed Insights
  (`/_vercel/speed-insights/script.js`). The app repo stays
  fully on-device (D10): no analytics there.
- No "75 hard" phrase in domains or claims beyond factual references
  (trademark owned by 44Seven Media).
