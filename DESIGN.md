---
version: 2
name: Hardline-landing
description: Paper and ink with ledger details. Warm paper canvas, ink type, one ember accent (#C8380B; #FF5A26 on dark). Night (#0B0B0C) tiles and bands set the rhythm. Inter for everything, bold with tight negative tracking; system mono for ledger labels (// EYEBROW, #01). Big rounded product tiles with HTML/CSS iPhone, grid and widget mocks.
source: Chosen 2026-12-17 from three brand-style samples (design/samples/) — direction A "Paper and ink" with the ledger details of B. Colors are the app's "ember" theme (75-hard-challenge src/theme/presets.ts). Replaces the dark Setenta5 system (version 1). Voice and rationale in docs/brand/brand-style.md.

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
  heat-complete: accent (night-accent on night)
  heat-partial: "#F4A58A" (night: "#8A3A1E")
  heat-upcoming: line (night: night-raised)
  heat-today: ink ring (night: night-ink ring)

typography:
  text:
    fontFamily: "Inter, -apple-system, BlinkMacSystemFont, Segoe UI, system-ui, sans-serif"
    weights: [400, 500, 600, 700]
  mono:
    fontFamily: "ui-monospace, SF Mono, JetBrains Mono, Menlo, Consolas, monospace"
    use: ledger labels only, 11–13px, uppercase, +0.04–0.06em
  hero:
    fontSize: "clamp(46px, 8.4vw, 96px)"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: -0.048em
  section-h2:
    fontSize: "clamp(34px, 4.6vw, 56px)"
    fontWeight: 700
    lineHeight: 1.05
    letterSpacing: -0.035em
  tile-h3:
    fontSize: "clamp(30px, 3.8vw, 46px)"
    fontWeight: 700
    letterSpacing: -0.035em
  lede:
    fontSize: "clamp(19px, 2.2vw, 23px)"
    lineHeight: 1.45
  body:
    fontSize: 17px
    lineHeight: 1.55
  eyebrow:
    fontFamily: mono
    fontSize: 12px
    textTransform: uppercase
    prefix: '"// " in accent'

rounded:
  tile: 28px
  card: 20px
  small: 12px
  pill: 999px

spacing:
  section-y: 112px
  section-y-mobile: 80px
  tile-padding: 64px 56px
  grid-gap: 16px
  container: 1080px
  gutter: 24px (20px ≤760px)

components:
  site-header: sticky, paper at 85% + backdrop blur, line bottom border, brand mark + links + ink "Download" pill
  button-primary: accent fill, on-accent text, pill, 14px 26px; on night → night-accent fill, night text
  button-ghost: transparent, ink text, 1px line-strong inset ring
  button-link: accent text with "→" that nudges 3px on hover
  tile: surface (or night / surface-raised), radius tile, 2 columns → 1 at ≤820px
  ledger: night-surface card, night-line border, mono header row, big number, 75-cell grid, legend, mono stat footer
  plan: surface (free) and ink (paid) cards, dashed rows with mono ✓
  faq: native <details>, line-strong dividers, mono "+" rotates to "×"
  footer: line top border, brand + links row, disclaimer, mono meta line
---

# Hardline landing — design system

## Overview

The site is a calm, light page in the colors of the app's default "ember"
theme: warm paper, ink type, one ember-orange accent. Dark "night" tiles and
bands give the page its rhythm. Precision comes from small ledger details:
mono labels (`// KEY FEATURES`, `#01 · DAILY CHECKLIST`), numbered steps, and
the 75-day grid shown as a log of an attempt. Voice and the reasoning behind
each choice: [`docs/brand/brand-style.md`](docs/brand/brand-style.md).

Every page is plain HTML that still reads correctly through `curl`. Product
mocks are decorative HTML/CSS marked `aria-hidden`.

## Where it lives

| File | Holds |
|---|---|
| `site/base.css` | the only place tokens are defined; fonts, type, header, buttons, footer, `.night` helper |
| `site/styles.css` | the home pages (`/`, `/es/`): hero, tiles, steps, ledger, pricing, FAQ, CTA, product mocks |
| `site/compare.css` | the compare pages |
| inline `<style>` in both `calculator.html` | the calculator form and result |

Page styles use the tokens from `base.css` and never redefine them. The header
and footer markup is identical on all six pages (only the language and
`aria-current` differ); change one, change all six.

## Colors

- **Accent** is the only hue. Use it for primary buttons, links, ledger labels
  and the numbers that matter. On night surfaces use `night-accent`.
- **Paper** surfaces: `paper` (page), `surface` (white tiles, plans, table),
  `surface-raised` (alternate tile).
- **Night** surfaces: `night` (tiles, the "why" band, the final CTA, the
  calculator result), `night-surface` (cards on night).
- **Text**: `ink` / `ink-soft` / `ink-muted` on paper; `night-ink` /
  `night-soft` / `night-muted` on night.

Contrast, checked 2026-12-17 (WCAG AA, 4.5:1 for text): every text token
passes on every surface it is used on. The tightest pairs are `ink-muted` on
`surface-raised` (4.63:1) and `accent` on `paper` (4.66:1). Re-run the check
when a color changes.

## Typography

- **Inter** for everything, self-hosted (`site/fonts/inter-latin.woff2`,
  OFL). Headings are 700 with tight negative tracking; the bigger the size,
  the tighter. Body text keeps normal tracking.
- **System mono** for ledger labels only: uppercase, 11–13px, slightly
  tracked. Never set a sentence in mono.
- `site/fonts/space-grotesk-latin.woff2` is no longer referenced (it was the
  version 1 display face).

## Layout

- Container 1080px (980px on compare, 720px on the calculator), 24px gutters.
- Sections 112px vertical (80px ≤820px). Section heads are two columns: label
  and h2 on the left, a one-paragraph intro on the right.
- Feature tiles: two columns (copy + art), `--flip` puts the art first; a
  `tile-pair` row holds two single-column tiles. All stack at ≤820px.

## Product mocks

Built in `styles.css`, themed by `.mock-light`, `.mock-dark` or any `.night`
ancestor through `--m-*` and `--heat-*` variables that mirror the app theme:

- `.phone > .screen`: iPhone frame and the Today screen (day, ring, stats,
  task list)
- `.grid75`: 75 cells (`.c` complete, `.p` partial, `.t` today, empty =
  upcoming)
- `.widget`, `.notif`, `.levels`, `.photos`

They are the only place with drop shadows. Keep their content consistent:
Attempt 2 of 75 Hard, Day 23, 3 of 6 tasks done, day ends at 01:00.

## Motion

- Hero entrance: one 0.8s rise, staggered; that's all.
- Hover: color 150ms, button press `scale(0.97)`, link arrow nudge.
- FAQ "+" rotates; the calculator `<details>` expands.
- `prefers-reduced-motion: reduce` switches off every transition and
  animation (`base.css`).

## Do's and don'ts

**Do**

- Keep every color on a token.
- Use mono labels to mark structure (eyebrows, numbering, stats).
- Keep the focus ring: 2px solid accent, 3px offset.

**Don't**

- Add a second accent hue, gradients on chrome, or glows.
- Use stock photography or people; show the product.
- Load fonts from a third-party CDN.
- Use "75 Hard" beyond factual references.
