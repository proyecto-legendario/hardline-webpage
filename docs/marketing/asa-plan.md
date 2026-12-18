# Apple Search Ads campaign plan

Execution plan for the one paid channel ([`strategy-map.md`](./strategy-map.md)):
**exact-match ASA only**, five ad groups, budget paced to the measured
demand curve, gated by unlock revenue — not by CPI alone. Keywords and
negatives come straight from the keyword tiers in
[`search-demand.md`](./search-demand.md). This is a draft for the owner:
**agents never touch the ASA account** — no logins, no budget changes, no
bids, no pausing or launching, no creative publication. Everything here is
proposed; the owner executes in App Store Connect.

## Campaign structure — exact match only

All campaigns use **exact match** (no broad, no Search Match), Search
Results placement only. Each ad group is its own campaign so budget,
pacing and kill decisions are isolated per tier.

Naming convention: `[tier]-[lang]` — campaign and its single ad group
share the name. Languages: `en` (US storefront), `es` (MX + ES
storefronts).

| Campaign      | Storefronts | Role                                                                 |
| ------------- | ----------- | -------------------------------------------------------------------- |
| `direct-en`   | US          | The core: searchers typing the challenge's own name. Highest volume, highest intent. |
| `variants-en` | US          | 75 Soft / 75 Medium searchers — ~⅓ of Hard's volume, shipped as first-class presets. |
| `competitor-en` | US        | Conquesting: people searching a competitor's app by name. Bid as factual reference, never in copy. |
| `freeintent-en` | US        | "Free" searchers. The app *is* free to download and track — this tier answers them, then the unlock earns revenue. |
| `spanish-es`  | MX, ES      | The underserved segment: measured 79 % / 75 % Hard share, weak official support. Split into `spanish-es-mx` / `spanish-es-es` if the storefronts diverge in the search-term report. |

`creator-en` (`andy frisella`) appears in
[`.agents/product-marketing.md`](../../.agents/product-marketing.md) but is
**not** in this plan: it bids on a person's name, not a product term, and
the owner has not approved it. Leave it out unless the owner adds it.

## Keywords and negatives per campaign

From the keyword tiers in `search-demand.md`. Negatives keep tiers from
cannibalizing each other and keep spend in the campaign that was priced
for it.

### `direct-en` (US)

- **Keywords (exact):** `75 hard`, `75hard`, `75 hard app`,
  `75 hard challenge`, `75 hard tracker`
- **Negatives (exact):** `75 soft`, `75 medium`, `75 hard free`,
  `75 hard app free`, `reset75`, `pure 75`, `her 75`, `75 hard official`,
  `official 75 hard app`

### `variants-en` (US)

- **Keywords (exact):** `75 soft`, `75 medium`, `75 soft challenge`,
  `75 day challenge`
- **Negatives (exact):** `75 hard` (the direct tier owns it — a Soft
  searcher who also types "75 hard" belongs in `direct-en` analytics)

### `competitor-en` (US)

- **Keywords (exact):** `reset75`, `pure 75`, `her 75`, `75 hard official`
- **Negatives (exact):** none required beyond tier separation; add a
  competitor name as a negative here the moment it also lives in another
  campaign
- **Trademark rule (binding):** bidding on these terms is a *factual
  reference* and is allowed. They must never appear in ad copy as slogans,
  never be called "official" by us, and nothing may imply affiliation with
  or endorsement by Andy Frisella / 44Seven Media. Copy answers the
  searcher's real question — "that app bills weekly; this one you buy
  once" — without naming us as anything but Hardline.

### `freeintent-en` (US)

- **Keywords (exact):** `75 hard free`, `75 hard app free`
- **Negatives (exact):** competitor and variant terms as above, so the
  free-intent budget only buys free-intent searches
- Copy leads with the fact: free to download, free to track, one-time
  unlock only for sharing. D13 removed trials — never say "free trial".

### `spanish-es` (MX + ES storefronts)

- **Keywords (exact):** `75 hard español`, `desafío 75 días`, `reto 75`,
  `75 suave`
- **Negatives (exact):** English head terms (`75 hard app`,
  `75 hard tracker`) live in the English campaigns; add storefront-specific
  negatives from the search-term report once it runs
- Copy is native Spanish, not translated English (D06 standard).
  Words to use: `un solo pago`, `sin suscripción`, `sin cuenta`, `offline`.
  This is the cheaper, open segment — expect lower CPI and judge it by the
  same cohort gate as everything else.

## Budget pacing to the measured curve

Daily budget $20–30/day during the paid season, stepped with the measured
interest curve (5-year monthly average, Jan = 100, from `search-demand.md`):

| Window            | Daily budget | Curve read                                            |
| ----------------- | ------------ | ----------------------------------------------------- |
| Dec 13 – Dec 25   | $15          | ramp: interest is already at 90 before the new year   |
| Dec 26 – Jan 15   | $30          | peak (Jan = 100): the season's main harvest           |
| Jan 16 – Feb 28   | $25          | Feb = 68, but the restart wave is our audience        |
| Mar 1 – Mar 15    | $20          | second wave (Mar = 88) — end of the heavy window      |
| Mar 16 – Apr 30   | $10          | decay; ASO + organic carry more of the load           |
| May – Sep         | $10          | baseline (62–72)                                      |
| **Oct – Nov**     | **$0 — dark** | measured trough (43–53): worst conversion; stay dark unless the gate says otherwise |

- January 2026 measured ~29 % below January 2025: the viral peak has
  passed. Plan on the 5-year shape, not the best year.
- All figures are proposals for the owner to set in the account
  (`strategy-map.md` open decision #2).
- The Jan 15 kill/scale decision (below) re-prices every window after it.

## The unlock-revenue gate (D13)

The app is free; the one-time unlock pays. Unlock revenue per install
cohort — never CPI alone — decides whether ASA keeps running:

> **Gate:** if unlock revenue < ASA spend across a full January–February
> cohort (~500 installs), cut spend and lean on ASO + organic + AI
> surfaces. Do not scale a losing number into the March decay.

Why full cohorts: the paywall fires at the first share attempt, often
days after install. Weekly ROAS reads are meaningless.

- **Breakeven CPI** = `net × u`, where net = unlock price × 0.7 (× 0.85
  under the Small Business Program) and u = install → unlock conversion
  of the full cohort. Example: $12.99 unlock at 15 % → CPI ≤ $1.36.
- **Reads:** ASA first read **Jan 10**; kill/scale decision **Jan 15**
  (per `strategy-map.md`). Cohort window: installs Jan 1 – Feb 28,
  judged after the window closes.
- A cheap install that never shares is worth nothing. Judge by cohort
  unlock revenue; the search-term report names which keywords buy good
  installs.
- Scaling rule if the gate holds: move budget toward the ad groups with
  the best cohort unlock revenue (likely `spanish-es` and `direct-en`),
  never into October–November dark.

## Measurement

No third-party attribution exists (the app itself is analytics-free, D10).
Truth comes from two reports pulled by the export scripts in
[`reports.md`](./reports.md) (owner keys, agent-run):

1. **App Store Connect ASA search-term report** — popularity, taps, CPI
   per keyword.
2. **StoreKit revenue** — unlock purchases, matched to the cohort window.

Agents may read pasted reports, draft keyword/negative changes, compute
the breakeven line, flag when the gate trips, and recommend kill/scale.
Agents may not touch the account.

## Open owner decisions

1. **Decided Dec 17, 2026 — $9.99.** The $12.99 figures elsewhere in
   this doc stay as illustration only. Set in App Store Connect;
   changeable there at any time. Every net dollar moves the breakeven
   CPI line proportionally.
2. Confirm the daily budgets in the pacing table above.
3. Confirm `creator-en` stays excluded.
