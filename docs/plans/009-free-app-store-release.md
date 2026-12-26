---
plan: 009-free-app-store-release
title: Align the Hardline website with the free app
status: in-progress
created: 2026-12-25
---

# 009 — Free App Store release

Pair with app plan 039. All features, including progress grid sharing, are
free. Keep the existing URLs, support contact and language routes. No new
analytics or ad spend.

## Execution

Use `feat/009-free-app-store-release` in a dedicated worktree. Website
copy, Apple Ads and App Store guidance, and reporting proceed in parallel.
Review the changes before merging. App submission is tracked in app plan 039.

## Checklist

- [x] Update both languages across the homepage, comparisons, guides, FAQ,
      structured offers, pricing summary and `llms.txt`.
- [x] Align both privacy pages with on-device storage and optional sharing.
      Document website measurement separately from app privacy.
- [x] Update marketing guidance and make acquisition reports read-only for
      the free release. Preserve historical export and analysis capability.
- [x] Run `npm run check`, check mobile and desktop layouts and crawl both
      locales. All 15 tests and 10 pages at 390px and 1440px passed.
- [ ] Push the feature branch, merge with `--no-ff`, push main and verify
      production on `https://hardlinetracker.com`.
- [ ] Once Apple publishes the free app, verify the public listing and add
      direct download links to both homepages in a follow-up.
