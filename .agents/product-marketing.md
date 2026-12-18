# Product Marketing Context — Hardline

**Document version:** v1
**Last updated:** 2026-12-06

Context doc for every marketing deliverable in this repo (landing copy, ASO
packages, ad drafts, compare pages). Sources of truth:
[`docs/marketing/strategy-map.md`](../docs/marketing/strategy-map.md)
(positioning, channels, money model, gates) and
[`docs/marketing/search-demand.md`](../docs/marketing/search-demand.md)
(measured demand, keywords, seasonality). Product decisions D03, D06, D09,
D10, D11, D13 live in the app repo's `docs/decisions.md`.

## Product Overview

**One-liner:** Hardline — the 75 Hard tracker you buy once. No subscription,
no account, no data leaves the phone. English and Spanish.

**What it does:** Tracks every daily task of the 75 Hard challenge — strict
diet, two 45-minute workouts (one outdoors), a gallon of water, ten pages of
nonfiction, one progress photo — plus 75 Soft and 75 Medium as first-class
challenges. Difficulty is data on the challenge definition: `passRatio`,
`allowedMisses`, and what a miss does (restart, roll back N days, or
continue). Attempts are archived, never deleted, so restarts keep their
history. The user picks when their day ends (21:00–06:00, default midnight),
so night-shift days count where they should.

**Product category:** iOS habit/fitness tracker. The shelf it sits on is the
search phrase people actually type: "75 hard tracker" / "75 hard app".

**Product type:** Consumer iOS app (Expo dev build, App Store). No backend,
no analytics, no network except StoreKit.

**Business model (D13, decided 2026-12-05):** the app is free forever, no
trial. One non-consumable lifetime unlock gates sharing — progress-photo,
milestone and grid cards, and later duo challenges. Tracking, history,
widgets and export/import stay free. Unlock price is an owner decision set
in App Store Connect: **US$10 (200 MXN in Mexico)**, decided 2026-12-17. The paywall fires at
the moment of highest willingness to pay: showing off progress.

## Target Audience

**Target companies:** n/a (B2C). People running or about to start 75 Hard
and its variants, on iPhone.

**Decision-makers:** the individual doing the challenge. Zero approval
chain; the purchase is a one-time, <$15 discretionary spend.

**Primary use case:** keep 75 straight days of strict tasks honest — know
exactly what passed, what missed, and what happens next after a miss —
without renting the tracker.

**Jobs to be done:**

- Start the challenge on Day 1 (January resolution wave) and stay on it.
- Restart without shame and without losing history — a miss on a Hard
  challenge restarts at Day 1, and the archive keeps every past attempt.
- Show progress off: milestone and photo cards worth posting.
- Do the day right on an odd schedule: the day ends when the user says
  (21:00–06:00), not at some server's midnight.

**Use cases:**

- January Day-1 start after seeing `#75Hard` content (1.6 B+ TikTok views).
- February restart wave — the measured curve puts February at 68 vs
  January's 100, driven by people missing early days and coming back.
- Spanish-first users in Mexico (79 % Hard share) and Spain (75 %) — an
  underserved segment the official app serves weakly.
- 75 Soft / 75 Medium runners — combined roughly a third of Hard's search
  volume, shipped here as first-class challenges.

## Problems & Pain Points

**Core problem:** 75 days of strict daily tasks is hard, and the tools
around it rent themselves out. The official app went subscription
($4.99/mo, $39.99/yr) and took a complaint thread in r/75HARD for it;
competitors bill weekly (Reset75 $4.99/wk, Her 75 $7.99/wk, Coty
$3.99/wk), so one full 75-day run costs $42–85 on those apps.

**Why alternatives fall short:**

- Subscriptions punish the restart-heavy reality of the challenge: a
  person on their third attempt pays three times for the same feature set.
- Most trackers are English-only; Spanish speakers get machine-translated
  or nothing.
- Apps with accounts and sync hold the user's progress photos on someone
  else's servers.
- Hard presets only: several apps offer no honest lighter variants, though
  75 Soft alone is ~24 % of Hard's search volume.

**What it costs them:** money per run (chart in `search-demand.md`: one
75-day run runs $14.97 official to $85.49 Her 75), plus the emotional tax
of losing a paid streak to one bad day.

**Emotional tension:** restart shame. The strict rule (any miss restarts at
Day 1) is the point of 75 Hard, and people quit partly because a missed day
feels like losing their money too. Hardline keeps the strict rule but
archives every attempt, so a restart is a new chapter, not an erasure.

## Competitive Landscape

**Direct:** same shelf, same problem.

- **Official 75 Hard app** ($4.99/mo, $39.99/yr) — strongest brand, but the
  subscription switch created a documented backlash in r/75HARD (Mar 2025)
  and left the "no subscription, one-time" gap open. Wins a single run on
  price; loses on every run after the first and on accounts/privacy.
- **Reset75** (from $4.99/wk → ~$53.39 per run) — runs SEO content
  (`reset75.com/compare`); weekly billing is the weakness.
- **BeHard** ($12.99/mo → ~$32.48 per run) — monthly, mid-priced; still a
  rental and English-first.
- **Her 75** ($7.99/wk → ~$85.49 per run) — women-focused angle; the most
  expensive way to track one run.
- **Pure 75** — the only competitor already attacking one-time pricing.
  Our edge over it: free core (tracking costs nothing at all), bilingual
  UI, and data-driven difficulty rather than a fixed preset.
- **Coty** ($3.99/wk → ~$42.69 per run) — cheapest weekly rate, worst
  total per run at 10.7 weeks.

**Secondary:** generic habit trackers and journals (HabitBox and peers, all
running 75 Hard SEO blogs) — they track habits, not this challenge's rules
(strict diet, outdoor workout, custom day end, archive semantics).

**Indirect:** paper trackers, spreadsheets, screenshots and the #75Hard
TikTok community — free and social, but they lose history, miscalculate
streaks, and can't be cited by AI answers as a recommendation.

## Differentiation

**Key differentiators:**

1. **One-time unlock, free tracking forever.** Nobody else gives the whole
   tracker away and charges once, only for sharing. Only Pure 75 is
   one-time at all.
2. **On-device, no account.** No backend, no sync, no analytics; data
   never leaves the phone (D10). The privacy line is a product fact, not
   marketing.
3. **Bilingual by design.** Spanish and English UI ship together (D06),
   backed by measured demand: Mexico 79 % and Spain 75 % Hard share, on
   par with the US (79 %).
4. **Data-driven difficulty.** Hard (strict restart, default for 75 Hard),
   Medium (3 grace misses, 7-day rollback), Soft (80 % pass ratio) from
   the same engine (D09) — plus a custom day end (21:00–06:00, D11).
5. **Every run after the first is $0.** The structural difference from
   every subscription competitor; none of their pricing charts show it.

**How we do it differently:** the paywall sits at sharing, not at
tracking. A user never loses their streak, photos or history to a payment
wall — they pay once, when they want to show the work off.

**Why that's better:** it matches the challenge's economics (restarts are
normal, so per-run billing is hostile) and the audience's mood (documented
fatigue with the official app's subscription).

**Why customers choose us:** buy-once price, privacy, Spanish UI, honest
variant support — each is a measurable gap against the named competitors.

## Objections

| Objection                                          | Response                                                                                                                                                                                     |
| -------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| "The official app is cheaper for one run."         | True on one run. Every run after the first is $0 here; and you keep no account, your data never leaves the phone, and the app speaks Spanish. The anchor is "one month of the official app". |
| "Why pay at all? There are free trackers."         | Tracking stays free forever here too. The unlock buys only the share cards — photo, milestone, grid — and later duo challenges.                                                              |
| "Do I need an account? What happens to my photos?" | No account. No network except the purchase itself. Everything lives on your phone (D10).                                                                                                     |
| "Is a restart the end?"                            | No — attempts are archived, never deleted. A miss on Hard restarts at Day 1 by rule; your history is kept, and Medium/Soft presets soften the rule if that's the challenge you chose.        |

**Anti-persona:** anyone who wants cloud sync, social/team accountability,
or to run the official program's own content and coaching. Also Android
users (iOS only). Free riders who want clean branded cards without paying —
the watermark-hybrid model was considered and declined (D13): free users do
not generate branded share cards.

## Switching Dynamics

**Push:** subscription fatigue; the official app's switch to $39.99/yr with
a public complaint thread; weekly-billing surprises ($4.99/wk reads small,
is ~$53/run); privacy worry about photos in an account.

**Pull:** buy once and own it; free tracking; bilingual UI; archived
restarts; the day ends when you say it does.

**Habit:** mid-run users won't switch mid-run — the switching moments are
Day 1 (January), the February restart, and the moment a subscription
renews.

**Anxiety:** "pay again mid-challenge?" (that's why tracking is free);
"will this app still exist?" (a one-time purchase with no server costs has
no reason to die); "is my data safe?" (on-device answer is verifiable).

## Customer Language

No interviews yet. Until then, the proxies are real: the phrases people
type (measured keyword tiers) and the community's own complaint vocabulary
in r/75HARD.

**How they describe the problem (search + community proxies):**

- "75 hard app free" / "75 hard gratis español"
- "best 75 hard app without subscription"
- "75 hard app that works offline"
- "app para el reto 75 hard"
- subscription complaints about the official app in r/75HARD (Mar 2025)

**Words to use:** buy once, one-time, free to track, no subscription, no
account, offline, on your phone, tracker, streak, Day 1, restart,
archived. Spanish: un solo pago, sin suscripción, sin cuenta, offline.

**Words to avoid:** "75 hard" as our brand, slogan or domain — only as a
factual reference to the challenge (trademark owned by 44Seven Media);
hype ("life-changing", "revolutionary", "crush your goals"); "AI-powered";
fake urgency. Never imply we are affiliated with or endorsed by Andy
Frisella / 44Seven Media.

**Glossary:**

| Term        | Meaning                                                                       |
| ----------- | ----------------------------------------------------------------------------- |
| 75 Hard     | The 75-day challenge by Andy Frisella; factual reference only, not our brand. |
| 75 Soft     | Community lighter variant (~24 % of Hard's volume); first-class preset here.  |
| 75 Medium   | Community middle variant (~10 % of Hard's volume); first-class preset here.   |
| Pass / miss | A day that met the challenge's rules / a day that did not.                    |
| Day end     | The user's chosen logical midnight (21:00–06:00) that closes the day (D11).   |
| Unlock      | The one-time non-consumable purchase that enables sharing (D13).              |
| Share card  | Progress-photo, milestone or grid card the unlock enables.                    |
| Streak      | Consecutive passing days, derived from the engine; shown per attempt.         |

## Brand Voice

| Attribute                | Means                                                        | Doesn't mean                                         | Example line                                                                  |
| ------------------------ | ------------------------------------------------------------ | ---------------------------------------------------- | ----------------------------------------------------------------------------- |
| Factual                  | Numbers and dates beat adjectives; competitors named openly. | Cold, or bashing competitors.                        | "one 75-day run costs $42–85 on weekly-billed apps; $0 after the first here." |
| Plain                    | Short sentences, common words, no hype.                      | Simpleminded or sloppy.                              | "No subscription, no account, no data leaves the phone."                      |
| Private by default       | Privacy stated as a fact, verifiable in the product.         | Fear-mongering about other apps.                     | "Your data never leaves your phone."                                          |
| Respectful of effort     | The challenge is hard; restarts are normal, never shamed.    | Softening the rules or the strict rule itself.       | "Attempts are archived, never deleted."                                       |
| One voice, two languages | Spanish is a native voice, not a translated afterthought.    | Machine-translated ES or English-only "coming soon". | "English and Spanish, out of the box."                                        |

**Tone by context:**

- Support (README, FAQ): plain, exact, no hedging.
- Launch (App Store, landing hero): the one-liner plus one proof.
- Errors / limitations (known-limitations, changelogs): say the limit
  directly; never spin it.
- Sales (pricing, compare pages): numbers first, objection answers second.
- Social (Reddit floor): a real user's voice; competitors included; never
  sells — it exists so AI answers can cite us.

**Terms we own:** Hardline, "buy once", "free to track", "no data leaves
the phone".

**Never use (and why):** "75 hard" as slogan/domain (44Seven Media owns
the trademark — UDRP bait); "official" anywhere near us (we are not);
"subscription" except in negation; "free trial" (D13 removed trials).

## Proof Points

**Metrics (measured, dated Dec 2026):**

- `#75Hard`: 1.6 B+ TikTok views; 890,000+ tagged posts (Forbes Health,
  2025). Demand is real and evergreen since 2019.
- 5-year Google Trends export with raw CSVs in `docs/marketing/data/`:
  January = 100, March = 88 (second wave), trough Oct–Nov (43–53);
  Jan 2026 ~29 % below the Jan 2025 peak — plan on the 5-year shape.
- Geography: Mexico 79 % / Spain 75 % Hard share, level with the US (79 %)
  — the bilingual wedge is measured.
- Cost to track one 75-day run, per app-store listings checked Dec 2026:
  $14.97 (official, 3 months) to $85.49 (Her 75); Hardline's second run
  onward costs $0.

**Customers:** none public yet (pre-launch).

**Testimonials:** none yet. Never fabricate; earn honest App Store reviews
instead (the KPI table tracks rating, never fake).

**Value themes:**

| Theme             | Proof                                                                        |
| ----------------- | ---------------------------------------------------------------------------- |
| Buy once          | D13 model; competitor pricing table; only Pure 75 shares the one-time model. |
| Private           | D10 architecture: no backend, no analytics, network only for StoreKit.       |
| Bilingual         | D06 ships EN + ES from day one; MX/ES measured demand.                       |
| Honest difficulty | D09 presets from one engine; attempts archived, never deleted; D11 day end.  |

## Goals

**Business goal:** flow installs through the Dec 26 – mid-January window
(the season's main harvest) and convert a measurable share of each cohort
to the one-time unlock, at an ad spend the money model can pay back.

**Conversion action:** install (free) → unlock, which fires at the first
share attempt — often days after install, so conversion is measured per
full cohort, never at a deadline.

**Current metrics:** pre-launch; none live yet. KPI targets from
`strategy-map.md`: installs Dec 26 – Jan 15; install → unlock conversion
per cohort; ASA CPI vs the breakeven gate; monthly AI shortlist rate
(10–15 prompts × 3–5 runs); honest App Store rating.

## Paid Ads

One paid channel only: **Apple Search Ads (ASA)** — ads inside App Store
search results, bought per keyword, highest intent available (the searcher
is already in the store).

**Target CPA / ROAS:** breakeven CPI = `net × u`, where net = unlock price
× 0.7 (30 % Apple cut; × 0.85 under the Small Business Program) and u =
install → unlock conversion of the full cohort. Example: $12.99 unlock at
15 % unlock conversion → CPI ≤ $1.36. Every dollar of net revenue raises
the affordable-CPI line proportionally.

**Hard floor (kill gate):** if unlock revenue < ASA spend across the full
January–February cohort (~500 installs), cut the budget and lean on ASO +
organic + AI surfaces. Do not scale a losing number into the March decay.
Kill/scale read lands Jan 15; ASA first read Jan 10.

**Monthly budget and pacing:** $20–30/day, exact-match keywords only.
Pacing follows the measured curve: ramp from mid-December (interest
already 90), push hard Dec 26 – March, baseline April–September, dark
October–November (measured trough 43–53) unless the CPI gate says
otherwise.

**Conversions that count:**

| Action          | Means                         | Value                        | Feeds bidding?                             |
| --------------- | ----------------------------- | ---------------------------- | ------------------------------------------ |
| Install         | ASA tap → App Store install   | feeds the cohort denominator | yes (ASA post-install reports)             |
| Unlock purchase | first share attempt → paywall | the revenue event            | measured per cohort; no trial exists (D13) |

**Known tracking weaknesses:** unlock lags install by days (share happens
mid-challenge), so weekly ROAS reads are meaningless — judge full cohorts.
No third-party attribution exists (and the app itself is analytics-free);
truth comes from App Store Connect's search-term report plus StoreKit
revenue. Spanish ad groups (MX, ES storefronts) are the cheaper, open
segment.

**Good install vs. cheap install:** a good install converts to an unlock
inside the cohort window; a cheap install that never shares is worth
nothing. Judge by cohort unlock revenue, not by CPI alone.

**Campaigns (draft convention, none live yet):** `[tier]-[language]` per
the keyword tiers in `search-demand.md` — `direct-en`, `direct-es`,
`variants-en` (75 soft / 75 medium), `competitor-en` (conquesting:
`reset75`, `pure 75`, `her 75`, `75 hard official`), `freeintent-en`,
`creator-en` (`andy frisella`).

**Agent may:** read reports pasted into this repo, draft keywords, ad
groups, negatives and copy, compute the breakeven line, flag when the gate
trips, recommend kill/scale.

**Agent may not (without approval):** touch the ASA account in any way —
no logins, no budget changes, no bids, no pausing or launching, no
creative publication. All account actions are the owner's.

## Learnings

_Empty by design. Fills as work ships: one row per tested lesson, newest
first, ~20 active entries max._

| Date | Learning | Evidence | Applies to | Status |
| ---- | -------- | -------- | ---------- | ------ |
|      |          |          |            |        |

## Changelog

- v1 (2026-12-06) — Initial context: positioning, audience, competitor
  landscape, differentiation, D13 money model, customer-language proxies,
  brand voice, proof points, goals, Paid Ads section with the breakeven
  CPI gate. Competitor pricing and demand data as measured Dec 2026.
