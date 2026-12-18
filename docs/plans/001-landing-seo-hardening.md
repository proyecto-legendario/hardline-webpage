---
plan: 001-landing-seo-hardening
status: done
created: 2026-12-18
scope: close the Dec 18 audit findings on hardlinetracker.com — privacy page, OG/Twitter cards, favicon set, runbook doc drift; www redirects handled separately as an owner/MCP action
---

# 001 — Landing SEO hardening

## Goal

Close the audit findings on the live landing so it is ready for the
December 26 traffic window: a real privacy page for App Store review,
share cards for Reddit/iMessage links, a favicon set for tabs and
Google mobile results, and the stale runbook line. The site's SEO floor
(titles, canonicals, hreflang, FAQPage/SoftwareApplication schema,
llms.txt, sitemap) is already verified good — this plan only adds what
is missing.

## Owner decisions

1. **www redirects** (the highest-impact audit item, outside this
   plan's code): add `www.hardlinetracker.com` and
   `www.hardline75.com` to the Vercel project as **redirects** (301)
   to the apex hosts. Either the owner does it in the Vercel
   dashboard (Settings → Domains), or the orchestrator does it via the
   Vercel MCP on approval — pick one. Status Dec 18: curl still shows
   200 + content on both www hosts, no `Location`; the owner believes
   it is set — verify the Domains panel shows "Redirect", not
   "Valid", before closing.
2. **OG/Twitter cards, og:image and the favicon set are deferred** —
   the image/icon assets live in another repo and the owner chose to
   wait (Dec 18). They stay out of this plan; a small follow-up plan
   adds the head tags when the assets are ready.

## Non-goals

- Any change to existing copy, layout, or the paper-ink design.
- OG/Twitter cards, og:image, favicon (deferred, owner decision 2).
- The 75 Soft / 75 Medium variant pages — separate proposed plan
  `002-variant-pages.md`.
- ASA/ASO work (app repo and App Store Connect).

## Commit checklist

All work in `site/` of this repo, on branch
`feat/001-landing-seo-hardening` (worktree
`../hardline-webpage-001`).

1. [x] `site/privacy.html` + `site/es/privacy.html` — served privacy
       policy adapted from the app repo's `docs/privacy-policy.md`
       (English-only source; the ES twin is native Spanish, D06
       standard, not machine translation). Self-canonical, reciprocal
       hreflang (en/es/x-default), `<html lang>`, theme-color.
2. [x] `site/sitemap.xml`: add both privacy URLs (lastmod 2026-12-18).
       `site/llms.txt`: add both privacy pages to the page list.
       Footer link to the privacy page on all 8 pages.
3. [x] `docs/marketing/first-customer-runbook.md` line ~77: fix the
       stale attach direction — it still says set
       `hardlinetracker.com` to 301 → `hardline75.com`; the canonical
       is `hardlinetracker.com`, and `hardline75.com` (apex + www)
       301s to it.
4. [x] Deploy verification on the live host after Vercel builds:
       `curl -sI` 200 on `/privacy.html` and `/es/privacy.html`;
       canonical + hreflang present on the new pages; sitemap 8 URLs.
5. [x] Living docs refresh, same commit: `hosting.md` section 5
       (privacy-policy URL → the new `/privacy.html`), runbook Dec
       22–23 checklist names the live privacy URL.

## Planned parallel split (after approval)

Units are independent — the file set each touches is disjoint.

- **Unit A — builder:** checklist 1–2 (privacy pages + sitemap/llms/
  footer links).
- **Unit B — builder:** checklist 3 + the hosting.md/runbook doc
  refresh of item 5.
- **Unit C — reviewer** after A + B: audit-invariant re-check
  (canonicals, hreflang reciprocity on the new pages, English-only
  repo docs D03, ES page native not machine-translated), then item
  4's live verification.

Delegation prompts in megacave; every path, URL and denial line quoted
verbatim.
