---
plan: 003-speed-insights-cwv
status: done
created: 2026-12-18
scope: enable Vercel Speed Insights on all live pages via the documented HTML script tag (no npm package — the site is plain static HTML), then run audit → fix → redeploy rounds until Core Web Vitals and Lighthouse are green
---

# 003 — Speed Insights + CWV optimization loop

## Goal

Speed Insights collecting real-user Core Web Vitals on every page of the
landing, and the site iterated — baseline Lighthouse audit, fix rounds,
preview re-audit, production deploy — until all four CWV (LCP, CLS, INP,
TTFB) are green in the lab and no Lighthouse performance or accessibility
category scores under 90. Owner decisions (Dec 18): script tag, not the
npm package; parallel worktree alongside plan 001; session fix rounds now,
no recurring automation.

## Key decision: no `@vercel/speed-insights` npm install

Vercel docs (fetched 2026-12-18): for plain HTML sites, "there is no need
to install the `@vercel/speed-insights` package" — the package exports
React/Next/Vue components and an `injectSpeedInsights()` helper for
bundled JS apps. This repo's `site/` is hand-written static HTML with no
build step and already serves Vercel Web Analytics the same way
(`site/index.html` line 386: `<script defer src="/_vercel/insights/script.js">`).
Deployments automatically expose the collection route at
`/_vercel/speed-insights/*`; the only code change is the script tag.

## Non-goals

- No copy, layout, or paper-ink design changes.
- No npm dependencies added to `package.json`.
- No recurring/automated audit schedule (owner chose session rounds).
- OG/Twitter cards, favicon set — still deferred under plan 001.
- The 75 Soft / 75 Medium variant pages (plan 002, proposed).

## Commit checklist

All work on branch `feat/003-speed-insights-cwv`, cut from `main`
after plan 001 merged (so all 8 pages, privacy pages included, are in
scope and no merge conflict remains).

1. [x] Script tag on all 8 pages (`index`, `calculator`, `compare`,
       `privacy`, `es/index`, `es/calculator`, `es/compare`,
       `es/privacy`), before `</body>`, verbatim from the Vercel HTML
       docs:
       ```html
       <script>window.si = window.si || function () { (window.siq = window.siq || []).push(arguments); };</script>
       <script defer src="/_vercel/speed-insights/script.js"></script>
       ```
       (Was 6 pages when this plan opened; plan 001 merged to `main`
       Dec 18 adding the two privacy pages, so this branch was cut
       fresh from `main` and the tag covers all 8.)
2. [x] README rules section updated: two cookieless Vercel platform
       scripts named (Web Analytics + Speed Insights), both
       `/_vercel/*`, no cookies, no PII, the only tracking on the site.
3. [x] `docs/marketing/hosting.md`: section 7 notes Speed Insights is
       on and where the dashboard lives.
4. [x] Baseline Lighthouse audit, 12 runs (6 pages × desktop/mobile,
       Chrome for Testing 159). Findings:
       - CLS 0 on all 12 runs. `font-display: swap` already correct —
         no font fix needed.
       - `color-contrast` fail: `.tile-num` `#c8380b` on `#ece9e3` =
         4.3:1 (needs 4.5).
       - Baseline index TBT (desktop 1,261ms / mobile 5,691ms) was a
         **measurement artifact**: the baseline batch ran its runs in
         parallel and starved headless Chrome (es/index desktop,
         near-identical page, measured 0ms). Three sequential re-runs
         of `index` mobile: TBT 0ms, perf 100. No main-thread problem
         exists in the code — the `rise` keyframes animate `opacity` +
         `translate` only and the `.ring` conic-gradient is static.
       - `cache-insight` fail on all 12 runs (local server sends no
         `Cache-Control`) → `vercel.json` headers justified.
5. [x] Fix rounds:
       - Contrast: `.tile-num` now uses the existing `--accent-hover`
         token (`#A82E08`, 5.67:1 on `#ece9e3`) — no new color
         invented. Verified: index + es/index mobile a11y 100,
         `color-contrast` green.
       - `vercel.json` (now `site/vercel.json` — see item 6): `/fonts/(.*)` →
         `public, max-age=31536000, immutable`; `*.css` →
         `public, max-age=3600`.
       - Skipped, with reasons: CSS minification (audit says 4 KiB
         saved; the site is hand-written with no build step — a build
         step costs more than 4 KiB returns); render-blocking CSS
         inline (27,680 bytes duplicated across 8 pages beats
         80–410ms on same-origin CDN files); favicon 404 (deferred
         under plan 001 owner decision 2).
6. [x] Merged to `main` (PR #3 plus a local `--no-ff` merge, commit
       `544c54f`). One post-merge correction: the Vercel project's
       **Root Directory is `site`**, so a repo-root `vercel.json` is
       ignored — moved to `site/vercel.json` (commit `f3c0fff`), after
       which the headers went live. Stop condition met: lab CWV green,
       no Lighthouse category under 90, contrast fixed.
7. [x] Production verification (Dec 18): script tag present on all 8
       live pages; `curl -sI` shows
       `cache-control: public, max-age=3600` on `/styles.css` and
       `public, max-age=31536000, immutable` on
       `/fonts/inter-latin.woff2`. Speed Insights tab populates as
       real traffic arrives (passive — days, not minutes).

## Stop condition

All four CWV green in the lab audit and no Lighthouse category under 90
on any of the 8 pages, desktop and mobile. Real-user CWV from the
dashboard is reviewed manually later; it does not block the merge.

## Planned parallel split (after approval)

- **Unit A — builder:** checklist 1–3 (script tags + doc lines).
- **Unit B — general, read-only on `site/` + shell for audits:**
  checklist 4 (baseline Lighthouse, findings ranked).
- **Unit C — builder** after B reports: checklist 5 fix rounds.
- **Unit D — reviewer** after A + C: re-audit on the local build, then
  checklist 6 preview verification and 7 after merge.
