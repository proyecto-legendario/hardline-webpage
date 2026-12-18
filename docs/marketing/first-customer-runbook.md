# First-customer runbook — Dec 17 → Jan 15

The checklist for getting Hardline live in the App Store and buying the
first paid-install cohort with ASA. Companion docs:
[`strategy-map.md`](./strategy-map.md) (money model, gate),
[`asa-plan.md`](./asa-plan.md) (campaigns, budgets),
[`aso-listing.md`](./aso-listing.md) (listing fields, screenshot shot-list),
[`search-demand.md`](./search-demand.md) (demand curve). Dates follow the
runway in `strategy-map.md`: installs must flow by Dec 26, first read
Jan 10, kill/scale Jan 15.

## Definition

**First customer = the first unlock purchase (D13)** — the first real
person who pays for the one-time non-consumable unlock.

The chain that produces it:

```
free install → first share attempt → paywall fires → unlock purchase
```

Three dependencies, all required before the chain works:

1. App **Ready for Sale** in App Store Connect.
2. Plan 008 ([`docs/plans/008-free-core-paid-sharing.md`](../plans/008-free-core-paid-sharing.md),
   free-core-paid-sharing) shipped in the
   [app repo](https://github.com/proyecto-legendario/75-hard-challenge) —
   the paywall sits at sharing; no trial gate.
3. The unlock IAP created at **$9.99** in App Store Connect.

## State as of 2026-12-17

- App **not submitted** to review.
- Plan 008 **not started** in the app repo.
- Unlock price **decided: $9.99** (owner call, Dec 17, 2026). The
  "start high" suggestion in `strategy-map.md` was not taken.
- Domains **purchased: `hardlinetracker.com` (canonical) +
  `hardline75.com` (301)**, Dec 17, 2026 ($23.80/yr). DNS attach,
  redirect and Search Console are the remaining owner steps in
  [`hosting.md`](./hosting.md) sections 3 and 6.

## Breakeven math at $9.99

Net revenue per unlock:

- **30 % Apple cut:** $9.99 × 0.7 = **$6.99**
- **15 % (Small Business Program):** $9.99 × 0.85 = **$8.49**

Breakeven CPI = net × u, where u = install → unlock conversion of the
full cohort.

| u    | CPI ≤ (30 % cut) | CPI ≤ (Small Business Program) |
| ---- | ---------------- | ------------------------------ |
| 5 %  | $0.35            | $0.42                          |
| 10 % | $0.70            | $0.85                          |
| 15 % | $1.05            | $1.27                          |
| 20 % | $1.40            | $1.70                          |
| 25 % | $1.75            | $2.12 |

- **Tighter than the $12.99 example in `asa-plan.md`** ($1.36 at 15 %):
  less ASA headroom, so the Jan 15 kill gate is more likely to trip. The
  owner accepted the tradeoff.
- **Enroll in the App Store Small Business Program** if eligible
  (under $1 M/yr): it lifts every breakeven number above by ~21 %.

## Day-by-day checklist Dec 17 → Jan 15

Tags: **[owner]** = owner action · **[agent]** = agent action in this
repo · **[app repo]** = work in the app repo.

### Dec 17–22

- **[owner]** Attach the purchased domains per
  [`hosting.md`](./hosting.md) section 3: add `hardlinetracker.com` +
  `www.hardlinetracker.com` to the Vercel project as production
  domains, with `hardline75.com` + `www.hardline75.com` 301 →
  `hardlinetracker.com`. Then Search Console domain property + sitemap
  (section 6). No `site/` swap needed — the canonical matches the
  placeholders already in the site.
- **[app repo]** Ship plan 008 (free-core-paid-sharing): paywall sits at
  sharing; the 10-day trial gate is gone.
- **[owner]** Create the non-consumable unlock IAP at $9.99 in App Store
  Connect.
- **[owner]** Paste the ASO fields from
  [`aso-listing.md`](./aso-listing.md) into App Store Connect: name,
  subtitle, keyword fields (en-US, es-MX, es-ES), promotional text,
  descriptions, first-release notes.
- **[app repo]** Shoot the 9-slot screenshot set per the shot-list in
  `aso-listing.md` — after 008 lands, from seeded demo data, no trial
  banner, no paywall frame.
- **[owner]** Set the privacy-policy URL per
  [`docs/marketing/hosting.md`](./hosting.md).

### Dec 22–23

- **[owner]** Submit for review. Apple review buffer: 24–48 h.
  Privacy-policy URL in App Privacy:
  `https://hardlinetracker.com/privacy.html` (ES twin:
  `https://hardlinetracker.com/es/privacy.html`).

### On Ready for Sale

- **[owner]** ASA live per [`asa-plan.md`](./asa-plan.md): 5 exact-match
  campaigns (`direct-en`, `variants-en`, `competitor-en`,
  `freeintent-en`, `spanish-es`), keywords and negatives as drafted.
  Budget: **$15/day** if live before Dec 26; **$30/day** from Dec 26
  through Jan 15.

### Continuous from Dec 17

- **[owner]** Reddit floor: ~20 min/week in r/75HARD, per
  [`strategy-map.md`](./strategy-map.md).

### Jan 10 — first ASA read

- **[owner]** Run the exports: `npm run apple:asa-export` and
  `npm run apple:asc-export` (owner-created keys; setup in
  [`reports.md`](./reports.md)) — or export the App Store Connect
  search-term report and StoreKit revenue by hand into
  `docs/marketing/data/apple/`.
- **[agent]** Analyzes the pasted reports, computes breakeven, flags the
  gate.

### Jan 15 — kill/scale decision

- **[owner + agent]** Kill/scale decision. **Gate:** unlock revenue ≥
  ASA spend across the full January–February cohort (~500 installs). Do
  not scale a losing number into the March decay.

## Standing rules

- **Agents never touch the ASA account or App Store Connect** (from
  `.agents/product-marketing.md`, "Agent may not"): no logins, no budget
  changes, no bids, no submissions, no IAP changes. The owner executes
  everything there.
- **Never say "free trial"** — D13 removed trials; the paywall fires at
  the first share attempt.
- **"75 hard" only as a factual reference** — never in the app name or
  domains (44Seven Media trademark).
- **Judge full cohorts, never weekly ROAS** — the unlock lags the
  install by days.
