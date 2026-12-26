# Production hosting

The canonical site is [hardlinetracker.com](https://hardlinetracker.com/).
Both purchased domains are live as of December 23, 2026. The secondary
domain [hardline75.com](https://hardline75.com/) redirects to the canonical host.
Canonical tags, language alternates, robots.txt and the sitemap use the canonical host.

## Deployment and domains

Vercel publishes the static files in `site/` from
`proyecto-legendario/hardline-webpage`. A push to `main` deploys production.
Check deployment status in the Vercel project `hardline-webpage`.

Squarespace is the registrar. Both domains were purchased on December 17,
2026 for $11.90 each per year. The domain configuration is already live.

## App Store Connect privacy-policy URL

App Store Connect → the app → **App Privacy** → the privacy policy URL
field requires a live web URL. Fill it with the served policy page:
`https://hardlinetracker.com/privacy.html` (ES twin:
`https://hardlinetracker.com/es/privacy.html`).

The policy text comes from `docs/privacy-policy.md` in the app repo
(`75-hard-challenge`), adapted to the served pages. If the pages are
ever removed, the URL field can fall back to the domain root — but
keep the pages: review expects a policy URL that is the policy.

## Free App Store release

Use the localized homepages for marketing and support. Before app submission,
verify the production privacy pages describe on-device storage, optional
Apple Health access and user-initiated sharing. Website analytics are
documented separately on each policy page.

The landing links to its app tour until the free iOS listing is available.
After publication, verify the product page in the target storefronts and
add direct App Store download links to the English and Spanish homepages.

## Search Console and search submissions

Google Search Console verification and sitemap submission have not been
confirmed. The owner can check the domain property and submission status:

1. Add a property at <https://search.google.com/search-console>
   (domain property on `hardlinetracker.com` — verify via the registrar's
   DNS TXT record).
2. Submit `https://hardlinetracker.com/sitemap.xml` under **Sitemaps**.
3. Submit the same sitemap in [Bing Webmaster Tools](https://www.bing.com/webmasters).

This is checklist item 4 of the "Get real numbers" section in
[search-demand.md](./search-demand.md); once Search Console has data,
start reading the Generative AI performance report with the monthly
AI prompt check.

## Speed Insights

Every page carries the Vercel Speed Insights script
(`/_vercel/speed-insights/script.js`), the same cookieless pattern as
Web Analytics. Real-user Core Web Vitals (LCP, CLS, INP, TTFB) show up
in the Vercel dashboard: project `hardline-webpage` → **Speed
Insights** tab. Data populates as visitors arrive — days, not minutes.
