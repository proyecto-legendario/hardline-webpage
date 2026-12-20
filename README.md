# hardline-webpage

**Hardline** tracks 75 Hard, 75 Medium, 75 Soft and custom challenges on
iPhone in English and Spanish. Tracking is free and requires no account or
subscription. Sharing the progress grid costs US$9.99 once in the US.
The App Store shows local prices elsewhere.

This repo holds the landing site and marketing work for
[Hardline for iOS](https://github.com/proyecto-legendario/75-hard-challenge).

## Preview the site

[PR #4](https://github.com/proyecto-legendario/hardline-webpage/pull/4)
links to the Ember preview. To run it locally, serve the static files from
the repository root on a port reserved for this worktree.

```sh
python3 -m http.server 8004 --directory site
```

| Language | Standard | ASCII |
|---|---|---|
| English | [Home](http://localhost:8004/) | [ASCII home](http://localhost:8004/?view=ascii) |
| Spanish | [Home](http://localhost:8004/es/) | [ASCII home](http://localhost:8004/es/?view=ascii) |

The 12 pages cover the home page, calculator, comparison, 75 Medium,
75 Soft and privacy in both languages. Each header links to its language's
ASCII home. A small inline script reads `?view=ascii` and keeps the view
when switching languages. The tour uses native radio controls and CSS.
The calculator uses vanilla JavaScript.

## Layout

- `site/` holds the HTML, styles, fonts, images and machine-readable
  files (`llms.txt`, `pricing.txt`, `robots.txt` and `sitemap.xml`).
  See [design system](DESIGN.md) and [brand voice](docs/brand/brand-style.md).
- See the [app image guide](docs/ember-images.md) for the localized
  screenshots, widget crops and six-line icon. The [ASCII guide](scripts/ascii/README.md)
  explains how to regenerate both SVGs.
- `design/samples/` holds the original brand explorations.
- [Product context](.agents/product-marketing.md) informs the marketing
  [feature brief](docs/marketing/feature-brief.md),
  [strategy](docs/marketing/strategy-map.md), [search demand](docs/marketing/search-demand.md)
  and [launch checklist](docs/marketing/first-customer-runbook.md).
  Raw trend exports live in `docs/marketing/data/`.
- `apple/` holds the Apple API export scripts and gate calculations
  (`apple:asa-export`, `apple:asc-export`, `apple:gate`). See
  [report setup](docs/marketing/reports.md). The `market` subagent in
  `.opencode/` handles read-only Apple data pulls, gate math and KPI drafts.
- `docs/plans/` holds the numbered plans. Follow [AGENTS.md](AGENTS.md)
  for worktree and review conventions.

## Deploying

Vercel publishes `site/` directly for the
[hardline-webpage project](https://hardline-webpage.vercel.app).
Feature branch pushes create public previews and post links to PRs.
Pushing `main` deploys production. The owner manages domains, DNS and the
App Store privacy-policy URL. See [hosting](docs/marketing/hosting.md).

## Rules

- Write docs in English. Keep the English and Spanish pages in sync.
- Keep the site static. Its only tracking scripts are Vercel Web Analytics
  and Speed Insights, served from `/_vercel/`. The app has no analytics.
- Use “75 Hard” only for factual references to the challenge. Keep it out
  of domains. The trademark belongs to 44Seven Media.
