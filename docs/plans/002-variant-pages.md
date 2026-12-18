---
plan: 002-variant-pages
status: in-progress
created: 2026-12-18
scope: dedicated 75 Soft and 75 Medium landing pages (EN + ES) targeting the measured variant search demand; independent of plan 001
---

# 002 — Variant pages: 75 Soft and 75 Medium

## Goal

Two dedicated pages per variant (EN + ES) that target queries the
homepage cannot rank for alone: "75 soft challenge", "75 soft app /
tracker", "75 medium", and their Spanish forms. Measured demand
(`search-demand.md`): 75 Soft ≈ 24 % of Hard's search volume, 75 Medium
≈ 10 % — combined roughly a third of the flagship term. The app ships
both as first-class challenges; today they exist on the site only
inside the homepage FAQ.

## Owner decisions

1. **Build or skip.** The strategy map's caveat — "only if a dedicated
   75 Soft landing gets built" — is the open call this plan answers.
   Recommended: build; the content source already exists in-repo
   (`search-demand.md` variant data, the app's rule definitions in
   `docs/screens.md`/`README.md`, and the D09 difficulty rules), so
   cost is one build pass, not research.
2. **Scope:** both variants in this one plan (`75-soft.html`,
   `75-medium.html`, + ES twins), not Soft-only. Medium's 10 % share
   rides along at near-zero extra cost.
3. **Trademark line, binding:** pages use "75 Soft" / "75 Medium" as
   factual references only; the disclaimer line (not affiliated with
   Andy Frisella / 44Seven Media) appears on both, same as the
   homepage.

## Non-goals

- Changing homepage copy or navigation structure beyond adding footer/
  index links to the new pages.
- `75soft.io` or any domain purchase — content pages only.
- App changes.

## Commit checklist

Branch `feat/002-variant-pages` (worktree `../hardline-webpage-002`).

1. [x] `site/75-soft.html` — EN: what 75 Soft is (the community
       variant's rules vs Hard: same structure, softer passes — 80 %
       task completion counts the day, no reset, from the app's D09
       preset), who it fits, how Hardline tracks it (free, one-time
       unlock for grid sharing, EN+ES). Self-canonical, hreflang set,
       FAQPage + SoftwareApplication schema pointing at the app, same
       paper-ink design system (`base.css`), OG/Twitter cards if plan
       001 has landed (else bare, plan 001's sweep adds them).
2. [x] `site/75-medium.html` — EN: same shape; Medium = 3 forgiven
       misses then a 7-day rollback, from the D09 preset.
3. [ ] `site/es/75-soft.html` + `site/es/75-medium.html` — native
       Spanish, D06 standard.
4. [ ] `site/sitemap.xml` +4 URLs; `site/llms.txt` +4 page entries;
       footer links on all pages; homepage FAQ answers link to the
       dedicated pages.
5. [ ] `docs/marketing/search-demand.md`: keyword-tier table notes the
       pages serving the Variants tier.
6. [ ] Living docs refresh, same commit: `strategy-map.md` channels
       table row for the landing gains the variant pages;
       `search-demand.md` as in item 5.
7. [ ] Deploy verification: 200 + canonical + hreflang on all four new
       URLs.

## Planned parallel split (after approval)

- **Unit A — builder:** checklist 1–2 (EN pages).
- **Unit B — builder:** checklist 3 (ES twins) — parallel with A; the
  ES copy is native rewriting of A's facts, so B needs A's rule
  summary, which comes verbatim from the app repo docs, not from A's
  output.
- **Unit C — builder:** checklist 4–6 (wiring + docs).
- **Unit D — reviewer** after A + B + C: trademark-line check, D06
  native-Spanish check, canonical/hreflang/schema re-check, then item
  7's live verification.

Timing: both plans aim to land before the Dec 26 window; 002 after 001
so the variant pages are born with cards and the privacy link in the
footer.
