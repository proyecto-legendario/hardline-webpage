---
version: 3
name: Hardline-landing
description: "Hardline for iPhone in English and Spanish. Ember paper and ink, six progress tracks, localized app screenshots and an optional dark ASCII view."
source: "App Ember theme in src/theme/presets.ts and simulator captures from app PR #26 at e697db2."

colors:
  paper: "#F4F2EE"
  surface: "#FFFFFF"
  surface-raised: "#ECE9E3"
  line: "#E2DED6"
  line-strong: "#CBC6BC"
  ink: "#111111"
  ink-soft: "#4A4743"
  ink-muted: "#6B6762"
  accent: "#C8380B"
  accent-hover: "#A82E08"
  on-accent: "#FFFFFF"
  night: "#0B0B0C"
  night-surface: "#161617"
  night-raised: "#222224"
  night-line: "#2A2A2D"
  night-ink: "#F4F2EE"
  night-soft: "#B9B5AE"
  night-muted: "#8F8B85"
  night-accent: "#FF5A26"

typography:
  text:
    fontFamily: "Inter, -apple-system, BlinkMacSystemFont, Segoe UI, system-ui, sans-serif"
    weights: [400, 500, 600, 650, 700]
  mono:
    fontFamily: "ui-monospace, SF Mono, JetBrains Mono, Menlo, Consolas, monospace"
    use: "Short labels and ASCII artwork"
  body:
    fontSize: 17px
    lineHeight: 1.55

rounded:
  button: 14px
  view-switch: 10px
  icon: 8px
  tile: 28px
  card: 20px
  small: 12px

spacing:
  container: 1080px
  hero-header-footer: 1220px
  gutter: "24px, 20px at 920px and below, 14px at 365px and below"

components:
  site-header: "Sticky header with app icon, navigation, language link and ASCII view switch"
  hero: "Six tracks, Today screenshot and links to the app tour and calculator"
  tour: "Native radio controls select a screenshot and its caption"
  rules: "Definition list of missed-day rules beside the difficulty screen"
  pricing: "Free tracking and one optional purchase"
  faq: "Native details and summary elements"
  finish: "Link to the finish-date calculator"
---

# Hardline landing design

Use the app’s Ember theme. The site follows one attempt through Today,
Progress and the Home Screen widget. See the [brand guide](docs/brand/brand-style.md)
for voice and product claims.

## Shared styles

[base.css](site/base.css) defines the palette, typography, buttons, header
and footer. Keep the header in sync across all 12 pages. The six-line
[app icon](site/images/icon.svg) appears beside the Hardline wordmark.
Every header links to the ASCII home in the current language.

- Use ink on warm paper and switch to light text on night surfaces.
  Use ember for actions and progress, with the brighter accent on night.
  Check contrast after changing a foreground or background.
- Serve Inter from `site/fonts/`. Use bold, tightly spaced headings and
  comfortable line spacing for paragraphs. Give primary buttons a
  14px corner radius with 14px by 26px padding.
- Preserve the skip link, visible keyboard focus and reduced-motion
  support. At narrow widths the navigation moves to a second row.

## Home pages

[styles.css](site/styles.css) serves both [English](site/index.html) and
[Spanish](site/es/index.html). Keep these section anchors stable.

1. Start with the daily checklist. The six tracks in
   `site/images/tracks.svg` align with the task marks on Today. The two
   active tracks match the outdoor workout and diet on Day 21.
   Keep both actions visible and the phone legible.
2. In the tour (`#features`, `#how`), native radio controls switch between
   Today, Progress, Day end and Widget. Start on Progress, with 20 days
   complete and Day 21 partly filled. The day ends at 1 a.m. Use the
   keyboard to verify each caption appears with the right screenshot.
3. Show the default rules beside the difficulty screen. Hard restarts
   at Day 1. The first three missed days in Medium count toward the 75
   and break the streak. Each later miss costs up to seven days. Soft
   continues after a miss. Its 80% threshold rounds up to all four
   standard tasks.
4. At `#pricing`, explain that tracking and sharing photos or milestone
   cards are free. Sharing the grid costs US$9.99 once in the US. Keep
   the [pricing summary](site/pricing.txt) and software offers in sync.
5. Use native `<details>` for `#faq`. Match visible answers to the
   localized FAQ structured data. End at `#get` with the calculator.

Use [localized simulator captures](docs/ember-images.md) with descriptive
alt text, intrinsic dimensions and the correct aspect ratio. Prioritize
the hero image and lazy-load the rest. Keep the core copy in HTML.

## ASCII view

Open `/?view=ascii` or `/es/?view=ascii`. A small inline script reads the
query before styling the page. The language switch preserves this view.
Each language keeps its standard canonical URL. The screenshots, tour
and product details remain available in both views.

Use the [generated mark and grid](scripts/ascii/README.md) on dark
surfaces. These decorative SVGs are static and use local monospace fonts.
The ASCII Magic dependency stays in the generator.
