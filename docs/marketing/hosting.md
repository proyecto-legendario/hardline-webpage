# Hosting one-pager — owner actions

Everything that needs the owner's hands: the DNS attach at Vercel, the
redirect, the App Store Connect privacy-policy URL, and the Search
Console submission. **Domains purchased Dec 17, 2026** (see section 2);
Vercel itself is already configured (see below); nothing here needs the
app repo.

Budget for all of it: **$23.80/yr** for the two domains (paid). Time:
about an hour, mostly waiting for DNS.

## 1. Where the site lives now (context)

The Vercel project is already set up by the orchestrator:

- Project **`hardline-webpage`** — root directory `site/`, framework
  "Other", no build command. Source: GitHub repo
  `proyecto-legendario/hardline-webpage`, connected via the org's Git
  integration; **every push to `main` deploys automatically**.
- Dashboard: start at <https://vercel.com/new> to see the project (or
  <https://vercel.com/dashboard> once signed in).
- Until the domain is attached, the project's `*.vercel.app` URL is the
  temporary canonical address — share it, submit it, nothing blocks on
  the domain purchase.

## 2. Domain purchase — **done Dec 17, 2026**

Purchased (Vercel-verified pricing):

| Domain                | Role                          | Cost               |
| --------------------- | ----------------------------- | ------------------ |
| `hardlinetracker.com` | **canonical**                 | $11.90/yr paid     |
| `hardline75.com`      | 301 → canonical (SEO variant) | $11.90/yr paid     |

Skipped: `hardline.fit` (not carried by the Vercel check; only worth a
registrar lookup if the brand alt matters later) and
`75daychallenge.io` ($66.70/yr renewal — more than both .coms
combined; revisit only if a keyword landing ships).

Two standing cautions:

- **`hardline.mx` is taken and expires 2027-11-20.** Do not build on
  it; if it matters later, a backorder watch is the owner's call.
- **Nothing with the phrase "75 hard" in it.** `75hardtracker.com` was
  free and was skipped on purpose: "75 hard" is trademarked by 44Seven
  Media and a matching domain is UDRP bait. Factual references in copy
  are fine; the domain is not.

## 3. DNS attach at Vercel — **domains attached Dec 17, 2026; DNS pending**

Done via CLI Dec 17, 2026: `hardlinetracker.com` and
`www.hardlinetracker.com` are attached to project `hardline-webpage` as
the production domains, and `hardline75.com` + `www.hardline75.com`
redirect to `hardlinetracker.com` with a **301** (owner call, Dec 17:
the tracker domain is canonical — "75 hard tracker" is the noun
searchers type). **Registrar: Squarespace** — the remaining work is DNS
records (or a nameserver swap) in the Squarespace panel; both domains
currently still point at Squarespace's parked pages.

Vercel returned these exact records Dec 17 (rank-1 recommendation; if
the dashboard shows different values later, the dashboard wins):

| Domain                    | Record  | Name  | Value                                  |
| ------------------------- | ------- | ----- | -------------------------------------- |
| `hardlinetracker.com`     | `A`     | `@`   | `216.198.79.1`                          |
| `hardlinetracker.com`     | `A`     | `@`   | `64.29.17.1`                           |
| `www.hardlinetracker.com` | `CNAME` | `www` | `c10c9a0a3907b6ff.vercel-dns-017.com.`  |
| `hardline75.com`          | `A`     | `@`   | `216.198.79.1`                          |
| `hardline75.com`          | `A`     | `@`   | `64.29.17.1`                           |
| `www.hardline75.com`      | `CNAME` | `www` | `c10c9a0a3907b6ff.vercel-dns-017.com.`  |

- Delete Squarespace's parked `A` records first (`198.49.23.144`,
  `198.49.23.145`, `198.185.159.144`, `198.185.159.145`) or they will
  conflict with the ones above.
- The redirect domains get real records too — a 301 only fires once
  traffic actually reaches Vercel.
- **Alternative (one step instead of six):** change both domains'
  nameservers at Squarespace to `ns1.vercel-dns.com` /
  `ns2.vercel-dns.com` — Vercel then manages both zones and serves
  everything, including both `www`s. Pick this if the domains have no
  other DNS uses.
- After applying either path, verify:
  `vercel domains verify hardlinetracker.com` and
  `vercel domains verify hardline75.com` (or re-check in the
  dashboard). Vercel issues the certificate automatically once the
  records answer.

Sanity check once DNS answers: `curl -I https://hardline75.com` should
answer `301` with `location: https://hardlinetracker.com/`, and
`curl -I https://www.hardlinetracker.com` should answer `301` to the
apex.

## 4. Canonical + hreflang swap in `site/` — **not needed**

The site was written with `https://hardlinetracker.com` placeholders, and
`hardlinetracker.com` is the purchased canonical — so no replacement is
needed. Sanity-check once the domain resolves:

```bash
curl -s https://hardlinetracker.com/ | grep -o 'hardlinetracker.com' | head -1
```

Every canonical, hreflang and JSON-LD `@id`/`url` in `index.html`,
`compare.html`, `calculator.html`, the `es/` twins, `sitemap.xml`,
`llms.txt`, `pricing.txt` and `robots.txt` already points at the right
host. If the canonical ever changes, a find-and-replace across `site/`
covers all of them.

## 5. App Store Connect privacy-policy URL (owner)

App Store Connect → the app → **App Privacy** → the privacy policy URL
field requires a live web URL. Fill it with the served policy page:
`https://hardlinetracker.com/privacy.html` (ES twin:
`https://hardlinetracker.com/es/privacy.html`).

The policy text comes from `docs/privacy-policy.md` in the app repo
(`75-hard-challenge`), adapted to the served pages. If the pages are
ever removed, the URL field can fall back to the domain root — but
keep the pages: review expects a policy URL that is the policy.

## 6. Search Console + Bing/Brave submission (owner)

After the domain resolves:

1. Add a property at <https://search.google.com/search-console>
   (domain property on `hardlinetracker.com` — verify via the registrar's
   DNS TXT record).
2. Submit `https://hardlinetracker.com/sitemap.xml` under **Sitemaps**.
3. Submit the same sitemap to **Bing Webmaster Tools**
   (<https://www.bing.com/webmasters>) and index it into **Brave
   Search** (<https://search.brave.com/help/publishers-creators>):
   ChatGPT and Claude search those indexes, so this feeds the
   AI-answer surface directly.

This is checklist item 4 of the "Get real numbers" section in
[search-demand.md](./search-demand.md); once Search Console has data,
start reading the Generative AI performance report with the monthly
AI prompt check.

## 7. Speed Insights — **enabled, nothing to do**

Every page carries the Vercel Speed Insights script
(`/_vercel/speed-insights/script.js`), the same cookieless pattern as
Web Analytics. Real-user Core Web Vitals (LCP, CLS, INP, TTFB) show up
in the Vercel dashboard: project `hardline-webpage` → **Speed
Insights** tab. Data populates as visitors arrive — days, not minutes.
