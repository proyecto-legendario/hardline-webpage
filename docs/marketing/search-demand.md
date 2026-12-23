# Search demand — evidence, seasonality, keywords

Companion to [`strategy-map.md`](./strategy-map.md). Answers: how big is
the demand, when does it happen, which words carry it, and how to verify
all of this with real data.

## TL;DR

Demand is real, evergreen since 2019, and spikes hard every January. It is
search-driven (App Store + Google + increasingly AI answers), not only
social. Numbers below are from public sources plus a **measured Google
Trends worldwide export (Dec 5, 2021 – Dec 5, 2026)** — source CSVs in
[`data/`](./data/).

## Evidence

| Signal                           | Value                                                                                                              | Source, date                         |
| -------------------------------- | ------------------------------------------------------------------------------------------------------------------ | ------------------------------------ |
| `#75Hard` TikTok views           | 1.6 B+                                                                                                             | press coverage, Jan 2025             |
| Posts tagged `#75Hard` on TikTok | 890,000+                                                                                                           | Forbes Health, 2025                  |
| Mainstream press cycle           | BBC, Forbes, Fast Company, RTE, Independent — all January                                                          | Jan 2025 spike                       |
| Challenge origin                 | 2019, Andy Frisella (not a fad)                                                                                    | Fast Company, Jan 2025               |
| Competitor count                 | 6+ dedicated tracker apps live, all running SEO content (reset75.com/compare, habitbox.app/blog, peakbff.com/blog) | checked Dec 2026                     |
| Official app backlash            | went subscription ($4.99/mo, $39.99/yr); complaint thread in r/75HARD                                              | Reddit, Mar 2025                     |
| Competitor pricing               | Reset75 from $4.99/wk · Her 75 $7.99/wk · BeHard $12.99/mo                                                         | app store listings, checked Dec 2026 |

Read: competitors spend on content marketing because volume exists; the
official app's subscription switch left a "no subscription, one-time" gap
that only one competitor (Pure 75) is attacking.

### What a 75-day run costs per app

```mermaid
xychart-beta
    title "Cost to track one 75-day run, USD (listings checked Dec 2026)"
    x-axis [Hardline, Official, BeHard, Coty, Reset75, Her 75]
    y-axis "USD, one 75-day run" 0 --> 100
    bar [0, 14.97, 38.97, 43.89, 54.89, 87.89]
```

The chart assumes a new subscription begins on Day 1 and stays active for
75 consecutive days. Three monthly payments cover that period on the
official app ($4.99/month) and BeHard ($12.99/month). Eleven weekly
payments cover it on Coty ($3.99/week), Reset75 (from $4.99/week) and
Her 75 ($7.99/week). Figures use the December 2026 US list prices and
exclude taxes, free trials and discounts. An existing subscriber can use
the time left in a paid period before another renewal is due.

Hardline tracking costs $0 from the first day of every attempt. Only
sharing the progress grid costs US$9.99 once in the US.

## Seasonality (measured)

Google Trends worldwide weekly data, Dec 2021 – Dec 2026
(`data/trends-75-hard-weekly.csv`), aggregated to a month-of-year average,
Jan = 100:

```mermaid
xychart-beta
    title "'75 hard' worldwide search interest by month, 5-year average (Jan = 100) — measured"
    x-axis [Jan, Feb, Mar, Apr, May, Jun, Jul, Aug, Sep, Oct, Nov, Dec]
    y-axis "Interest (Jan = 100)" 0 --> 110
    line [100, 68, 88, 82, 72, 65, 65, 67, 62, 53, 43, 90]
```

| Month             | Interest (Jan = 100) | Read                                       |
| ----------------- | -------------------- | ------------------------------------------ |
| January           | 100                  | peak: resolutions, "day 1" posts           |
| February          | 68                   | restarts after first misses                |
| March             | 88                   | second wave — much stronger than guessed   |
| April             | 82                   | slow decay                                 |
| May – September   | 62 – 72              | baseline                                   |
| October, November | 53, 43               | the trough: worst conversion, cheapest ads |
| December          | 90                   | planning searches; ramps late in the month |

Measured facts (weekly 0–100 index, monthly means): all-time peak
**Jan 2025 = 39.5** — the viral year. **Jan 2026 = 28.2**: cooling ~29 % off
the peak, still the year's top month by far. Earlier Januarys: 23.2 (2022),
21.0 (2023), 31.5 (2024). The trend grew through 2024–25 and is holding,
not collapsing.

Budget rule from this curve: ramp spend from mid-December (interest is
already at 90), push hard Dec 26 – March (Jan 100, Mar 88), step down to
baseline April – September, and go dark October – November — the measured
trough (43–53), unless the CPI gate says otherwise.

## Variant demand (measured)

Comparison export `data/trends-variants-weekly.csv`, same window, scale
relative to 75 hard:

| Term        | 5-y mean | Peak | Read                                                   |
| ----------- | -------- | ---- | ------------------------------------------------------ |
| `75 hard`   | 20.5     | 100  | the flagship                                           |
| `75 soft`   | 4.9      | 25   | ~24 % of Hard's volume — real demand, own ASA ad group |
| `75 medium` | 2.0      | 14   | ~10 % of Hard's volume                                 |

Soft and Medium are not footnotes: combined they are roughly a third of
Hard's volume, and the app ships both as first-class challenges.

## Geography (measured)

`data/trends-by-country.csv` — each term's share of the combined
75 hard / soft / medium search interest per country, 5 years:

| Country        | `75 hard` share |
| -------------- | --------------- |
| India          | 87 %            |
| Australia      | 83 %            |
| UAE            | 82 %            |
| Canada         | 81 %            |
| New Zealand    | 81 %            |
| Portugal       | 81 %            |
| United States  | 79 %            |
| Mexico         | 79 %            |
| United Kingdom | 76 %            |
| Ireland        | 76 %            |
| Spain          | 75 %            |
| Germany        | 68 %            |

- **Mexico (79 %) and Spain (75 %) rank with the US** — the bilingual
  wedge is measured, not a guess. ASA Spanish ad groups target MX and ES
  storefronts.
- Outliers worth one look later: Turkey is the soft-heavy market
  (75 soft 41 % vs 75 hard 49 %); Indonesia is medium-heavy
  (75 medium 49 %).

## Where the searches happen

| Destination | What they type                             | What serves it               |
| ----------- | ------------------------------------------ | ---------------------------- |
| App Store   | "75 hard", "75 soft", "75 hard app"        | ASO + Apple Search Ads       |
| Google      | "best 75 hard app", "75 hard app free"     | landing + compare pages      |
| AI answers  | "what app tracks 75 hard" (conversational) | llms.txt, consensus surfaces |
| Reddit      | "app recommendations?" threads             | authentic participation      |

## Keyword tiers

| Tier             | Terms                                                                          | Served by                 |
| ---------------- | ------------------------------------------------------------------------------ | ------------------------- |
| Direct           | `75 hard` · `75hard` · `75 hard app` · `75 hard challenge` · `75 hard tracker` | ASO, ASA exact            |
| Variants         | `75 soft` · `75 medium` · `75 soft challenge` · `75 day challenge`             | ASO, ASA, landing variant pages (`75-soft.html`, `75-medium.html`) |
| Creator          | `andy frisella`                                                                | ASA                       |
| Competitor terms | `reset75` · `pure 75` · `her 75` · `75 hard official`                          | ASA conquesting           |
| Free-intent      | `75 hard free` · `75 hard app free`                                            | ASA (trial answers it)    |
| Spanish          | `75 hard español` · `desafío 75 días` · `reto 75` · `75 suave`                 | ASO + ASA (cheaper, open) |
| AI prompts       | see portfolio below                                                            | landing + consensus       |

Spanish set is the underserved segment: bilingual UI (D06) already ships;
official support is weak.

## AI prompt portfolio (track monthly)

Run each 3–5 times on ChatGPT, Perplexity and Google; log the mention
rate ("cited 3/5"). One run is an anecdote, not a measurement.

- [ ] `what app tracks 75 hard`
- [ ] `best 75 hard app without subscription`
- [ ] `is the official 75 hard app free`
- [ ] `75 hard app that works offline`
- [ ] `75 hard app that doesn't need an account`
- [ ] `app para el reto 75 hard`
- [ ] `75 hard gratis español`

## Get real numbers (5-minute checklist)

1. Done Dec 2026 — exports live in [`data/`](./data/): single-term weekly,
   three-term comparison weekly, country shares. Redo every January; the
   month-of-year profile shifts as the trend ages (Jan 2026 was already
   ~29 % below Jan 2025).
2. Ahrefs/Semrush free keyword check: monthly volumes for the direct tier.
3. Once ASA runs: App Store Connect search-term report = real popularity
   scores per keyword.
4. Once the landing is live: Search Console (submit to Bing and Brave too —
   ChatGPT and Claude search those indexes) + the Generative AI performance
   report. **Live since Dec 2026 at
   [`https://hardline-webpage.vercel.app`](https://hardline-webpage.vercel.app)**
   — add the property (URL-prefix type works for a *.vercel.app host), submit
   `https://hardline-webpage.vercel.app/sitemap.xml`. **Domains purchased
   Dec 17, 2026** — once `hardlinetracker.com` is attached
   ([`hosting.md`](./hosting.md) section 3), add the domain property and
   resubmit the sitemap at the new host.
