---
plan: 004-ember-landing
status: in-progress
created: 2026-12-19
scope: English and Spanish home pages and an optional ASCII view
---

# 004 — Ember landing

Use the real example from app PR #26, revision e697db2. On Day 21 the
reader has finished the outdoor workout and diet task. The second workout,
water, reading and photo are still pending. The deadline is 1 a.m.
Use the app's six progress lines to connect the page to Today.
Keep the existing headline shared by the App Store listing and the site.

## Commit checklist

- [x] Match the 75 Medium pages and machine-readable tracking and pricing
  summaries to the current challenge rules and purchase terms.

- [x] Import the localized Today, Progress, strictness, day-end and widget
  captures from the app and its six-line icon. Keep images local. Document
  their source and avoid showing unrelated apps from the Home Screen.
- [x] Use ASCII Magic to render a text illustration from the Ember artwork.
  Include generation instructions and license information.
- [ ] Build the two home pages around the real checklist, the late night
  cutoff, the 75-day grid and rules for misses. Keep #features, #how,
  #pricing, #faq and #get. Offer the existing calculator and a tour while
  the app listing URL is unknown. Show the US$9.99 grid sharing unlock
  separately from free tracking, photos and milestone cards.
- [ ] Include a visible ASCII switch and shareable view in each language.
  Preserve the real screenshots and readable content. Keep one canonical
  URL for each language. Avoid runtime dependencies and external fonts.
- [ ] Check page titles, descriptions, language links, screenshot URLs,
  FAQ and SoftwareApplication structured data, sitemap, pricing and
  llms.txt against visible content. Refresh design and project docs.
- [ ] Run npm run check, verify local links, structured data, image sizes,
  keyboard access, reduced motion, language switching, and desktop and
  mobile rendering of both views. Review the Vercel preview.

## Parallel split

Three independent agents handle image preparation, bilingual content and
metadata, and ASCII artwork. The lead implements layout and integrates
the deliverables. Then run independent visual, accessibility and content
reviews before release.
