# Product Marketing Context — Hardline

**Document version:** v2
**Last updated:** 2026-12-25

Context doc for every marketing deliverable in this repo (landing copy, ASO
packages, ad drafts, compare pages). Sources of truth:
[`docs/marketing/strategy-map.md`](../docs/marketing/strategy-map.md)
(positioning, channels, launch metrics) and
[`docs/marketing/search-demand.md`](../docs/marketing/search-demand.md)
(measured demand, keywords, seasonality). Product decisions D03, D06, D09,
D10 and D11 live in the app repo's `docs/decisions.md`.

## Product Overview

**One-liner:** Hardline is a free iPhone tracker for 75 Hard and its variants. Track each day, keep every attempt and share your progress in English or Spanish.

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

**Product type:** Consumer iOS app with on-device challenge storage. The
app has no account, backend or in-app analytics.

**Release model:** All tracking and sharing features are free, including
the progress grid. See website plan 009 and app plan 039.

## Target Audience

**Target companies:** n/a (B2C). People running or about to start 75 Hard
and its variants, on iPhone.

**Decision-maker:** The individual doing the challenge.

**Primary use case:** Keep 75 straight days of tasks honest and see what
passed, what missed and what happens next.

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

**Direct:** App Store competitors and prices observed in December 2026.

- **Official 75 Hard app** ($4.99/mo, $39.99/yr) — strongest brand, but the
  subscription switch drew complaints in r/75HARD (Mar 2025) and appears
  in searches for "75 hard app without subscription".
- **Reset75** (from $4.99/wk → ~$53.39 per run) — runs SEO content
  (`reset75.com/compare`); weekly billing is the weakness.
- **BeHard** ($12.99/mo → ~$32.48 per run) — monthly, mid-priced; still a
  rental and English-first.
- **Her 75** ($7.99/wk → ~$85.49 per run) — women-focused angle; the most
  expensive way to track one run.
- **Pure 75** — the only competitor already attacking one-time pricing.
  Hardline offers free tracking and sharing, bilingual UI and configurable
  difficulty.
- **Coty** ($3.99/wk → ~$42.69 per run) — cheapest weekly rate, worst
  total per run at 10.7 weeks.

**Secondary:** generic habit trackers and journals (HabitBox and peers, all
running 75 Hard SEO blogs) — they track habits, not this challenge's rules
(strict diet, outdoor workout, custom day end, archive semantics).

**Indirect:** paper trackers, spreadsheets, screenshots and the #75Hard
TikTok community — free and social, but they lose history, miscalculate
streaks, and can't be cited by AI answers as a recommendation.

## Differentiation

1. **Free through every attempt.** Tracking, photos, history, widgets,
   and sharing are included.
2. **On-device, no account.** The app stores challenge data locally.
   Sharing and export are user-initiated.
3. **Bilingual by design.** English and Spanish ship together.
4. **Challenge presets and custom rules.** Hard restarts after a miss,
   Medium gives three grace misses then a seven-day rollback, and Soft
   counts days at 80%. The user picks when the day ends (21:00–06:00).

## Objections

| Objection | Response |
| --- | --- |
| How much does Hardline cost? | The app and all of its features are free. |
| Do I need an account? | Open the app and start. |
| What happens to my photos? | They stay on your iPhone unless you share or export them. |
| What happens when I restart? | The restart applies the challenge rules and archives your attempt. |

## Switching Dynamics

**Push:** subscription fatigue; the official app's switch to $39.99/yr with
a public complaint thread; weekly-billing surprises ($4.99/wk reads small,
is ~$53/run); privacy worry about photos in an account.

**Pull:** Free tracking and sharing, bilingual UI, archived attempts and a custom day end.

**Habit:** mid-run users won't switch mid-run — the switching moments are
Day 1 (January), the February restart, and the moment a subscription
renews.

**Anxiety:** Losing history after a restart, missing a day on an odd schedule and keeping photos private.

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

**Words to use:** free, checklist, on your iPhone, streak, Day 1, archived attempts. Spanish: gratis, sin cuenta, lista diaria, racha, historial.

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
| Share card  | Progress-photo, milestone or grid card the user can share.                    |
| Streak      | Consecutive passing days, derived from the engine; shown per attempt.         |

## Brand Voice

| Attribute                | Means                                                        | Doesn't mean                                         | Example line                                                                  |
| ------------------------ | ------------------------------------------------------------ | ---------------------------------------------------- | ----------------------------------------------------------------------------- |
| Factual                  | Numbers and dates beat adjectives; competitors named openly. | Cold, or bashing competitors.                        | "one 75-day run costs $42–85 on weekly-billed apps; every Hardline attempt is free." |
| Plain                    | Short sentences, common words, no hype.                      | Simpleminded or sloppy.                              | "Everything is included. Start without an account."                      |
| Private by default       | Privacy stated as a fact, verifiable in the product.         | Fear-mongering about other apps.                     | "Your progress stays on your iPhone unless you share it."                                          |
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

**Brand terms:** Hardline, daily checklist, progress grid, archived attempts.

Use challenge names only as factual references. Hardline’s messaging avoids
promises about future pricing or affiliation with the official challenge.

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
  $14.97 (official, 3 months) to $85.49 (Her 75); Every Hardline run is free.

**Customers:** none public yet (pre-launch).

**Testimonials:** none yet. Never fabricate; earn honest App Store reviews
instead (the KPI table tracks rating, never fake).

**Value themes:**

| Theme             | Proof                                                                        |
| ----------------- | ---------------------------------------------------------------------------- |
| Free              | Tracking and every sharing format are included.                              |
| Private           | On-device storage, no account and no in-app analytics.       |
| Bilingual         | D06 ships EN + ES from day one; MX/ES measured demand.                       |
| Honest difficulty | D09 presets from one engine; attempts archived, never deleted; D11 day end.  |

## Goals

Grow first-time downloads, measure product page conversion and review
feedback by storefront. See the [strategy map](../docs/marketing/strategy-map.md)
for launch metrics.

## Paid Ads

Launch is organic. [Apple Ads campaign options](../docs/marketing/asa-plan.md)
are draft only and require separate spend approval. Report acquisition costs
and first-time downloads where available. Paid sharing revenue is absent
from the free release.

## Learnings

_Empty by design. Fills as work ships: one row per tested lesson, newest
first, ~20 active entries max._

| Date | Learning | Evidence | Applies to | Status |
| ---- | -------- | -------- | ---------- | ------ |
|      |          |          |            |        |

## Changelog

- v2 (2026-12-25) — Free release positioning, localized launch copy and acquisition reporting.

- v1 (2026-12-06) — Initial context: positioning, audience, competitor
  landscape, differentiation, D13 money model, customer-language proxies,
  brand voice, proof points, goals, Paid Ads section with the breakeven
  CPI gate. Competitor pricing and demand data as measured Dec 2026.
