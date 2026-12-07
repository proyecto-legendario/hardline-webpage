# Hosting one-pager — owner actions

Everything that needs the owner's hands: the domain purchase, the DNS
attach at Vercel, the URL swap in the site, the App Store Connect
privacy-policy URL, and the Search Console submission. Vercel itself is
already configured (see below); nothing here needs the app repo.

Budget for all of it: **≤ $100/yr** (see the buy list). Time: about an
hour, mostly waiting for DNS.

## 1. Where the site lives now (context)

The Vercel project is already set up by the orchestrator:

- Project **`hardline-webpage`** — root directory `site/`, framework
  "Other", no build command. Source: GitHub repo
  `proyecto-legendario/hardline-webpage`, connected via the org's Git
  integration; **every push to `main` deploys automatically**.
- Dashboard: start at <https://vercel.com/new> to see the project (or
  <https://vercel.com/dashboard> once signed in).
- Until a domain is attached, the project's `*.vercel.app` URL is the
  temporary canonical address — share it, submit it, nothing blocks on
  the domain purchase.

## 2. Domain purchase (owner)

Buy list, from [strategy-map.md](./strategy-map.md) open decision 3
(scanned Dec 2026, registry-verified):

| Domain                 | Role                          | Cost        |
| ---------------------- | ----------------------------- | ----------- |
| `hardline75.com`       | **canonical**                 | ~$12–15/yr  |
| `hardlinetracker.com`  | 301 → canonical (SEO variant) | ~$12–15/yr  |
| `hardline.fit`         | optional brand alt            | ~$30–40/yr  |
| `75daychallenge.io`    | optional keyword landing      | ~$40/yr     |

All in ≤ **$100/yr**. Registrar: whichever the owner already uses
(Cloudflare Registrar, Namecheap, Porkbun — any works; the DNS steps
below are the same shape).

Two cautions:

- **`hardline.mx` is taken and expires 2027-11-20.** Do not build on
  it; if it matters later, a backorder watch is the owner's call.
- **Nothing with the phrase "75 hard" in it.** `75hardtracker.com` was
  free and was skipped on purpose: "75 hard" is trademarked by 44Seven
  Media and a matching domain is UDRP bait. Factual references in copy
  are fine; the domain is not.

Plan: buy canonical first, attach it (section 3), then buy the 301
variants — a domain can be added and redirected in Vercel at any time.

## 3. DNS attach at Vercel (owner)

In the Vercel dashboard, project `hardline-webpage` → **Settings →
Domains** → add `hardline75.com`, then add `www.hardline75.com`.
Vercel walks through the records and **shows the exact values to copy —
use what the dashboard displays, not the numbers below** (Vercel's
anycast IP has been stable but is not contractual). The usual shape:

- Apex: an `A` record pointing at Vercel's apex IP — historically
  `76.76.21.21`.
- `www`: a `CNAME` record pointing at Vercel (`cname.vercel-dns.com`).

Copy the records into the registrar's DNS panel, save, and wait
(minutes to a couple of hours). Vercel marks the domain valid and
issues its certificate automatically.

**Redirect variants:** in the same Domains panel, add
`hardlinetracker.com` (and each optional domain bought) to the project
and set it to **redirect to `hardline75.com`** with a **301 (Moved
Permanently)** — Vercel asks redirect vs. add per domain; pick
redirect and the 301 option, not 302. Do this after the canonical is
attached so the redirect target is live. If the canonical ends up
being something other than `hardline75.com`, redirect to that instead
and apply section 4 accordingly.

Sanity check: `curl -I https://hardlinetracker.com` should answer
`301` with `location: https://hardline75.com/`, and
`curl -I https://www.hardline75.com` should answer `301` to the apex.

## 4. Canonical + hreflang swap in `site/` (owner or any editor)

The site is written domain-agnostic with `https://hardline75.com`
placeholders. Once the real domain is decided, replace every
occurrence:

```bash
grep -r 'hardline75.com' site/    # see what will change first
```

Files carrying the placeholder: `index.html`, `compare.html`,
`calculator.html` and the three `es/` twins (canonical + hreflang +
JSON-LD `@id`/`url`), plus the machine-readable root files
`sitemap.xml`, `llms.txt`, `pricing.txt` and `robots.txt` (Sitemap
line). A find-and-replace across `site/` covers all of them; commit,
push, and Vercel deploys the swap. If the final domain is not
`hardline75.com`, the same replace applies with the actual domain.

## 5. App Store Connect privacy-policy URL (owner)

App Store Connect → the app → **App Privacy** → the privacy policy URL
field requires a live web URL. Fill it with the site's root on the
Vercel domain (`https://<project>.vercel.app/` works today) or the
bought domain's `/` once section 3 is done.

The policy text already exists: `docs/privacy-policy.md` in the app
repo (`75-hard-challenge`). Serving it as a dedicated page
(`site/privacy.html`) is **optional follow-up** — the site does not
ship it today; until then the URL field gets the domain root and the
policy lives in the app's metadata/repo.

## 6. Search Console + Bing/Brave submission (owner)

After the domain resolves:

1. Add a property at <https://search.google.com/search-console>
   (domain property on `hardline75.com` — verify via the registrar's
   DNS TXT record).
2. Submit `https://hardline75.com/sitemap.xml` under **Sitemaps**.
3. Submit the same sitemap to **Bing Webmaster Tools**
   (<https://www.bing.com/webmasters>) and index it into **Brave
   Search** (<https://search.brave.com/help/publishers-creators>):
   ChatGPT and Claude search those indexes, so this feeds the
   AI-answer surface directly.

This is checklist item 4 of the "Get real numbers" section in
[search-demand.md](./search-demand.md); once Search Console has data,
start reading the Generative AI performance report with the monthly
AI prompt check.
