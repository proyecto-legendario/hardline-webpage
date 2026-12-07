---
version: 1
name: Hardline-landing
description: A dark, high-contrast landing for a 75 Hard tracker. Near-black canvas, one orange accent (#FF6A2B), Space Grotesk headlines with tight negative tracking, Inter body copy. Bands alternate canvas and a barely-raised surface; cards are flat dark tiles with a hairline border. No gradients, no drop-shadows, no product imagery.
source: Palette and type taken from the "Setenta5 · Landing 75 Hard" mock (December 2026). Replaces the vendored Apple DESIGN.md the site used before.

colors:
  accent: "#FF6A2B"
  accent-hover: "#FF8A57"
  on-accent: "#0D0D0F"
  canvas: "#0D0D0F"
  surface-raised: "#121215"
  surface-card: "#17171B"
  hairline: "#26262C"
  control-line: "#3A3A42"
  track: "#26262C"
  bar-muted: "#4A4A52"
  ink: "#F4F4F5"
  ink-soft: "#B4B4BC"
  ink-muted: "#8E8E96"
  nav-link: "#C9C9CF"

typography:
  display:
    fontFamily: "Space Grotesk, Inter, system-ui, sans-serif"
    weights: [500, 600, 700]
  text:
    fontFamily: "Inter, system-ui, -apple-system, Segoe UI, sans-serif"
    weights: [400, 500, 600, 700]
  h1:
    fontFamily: display
    fontSize: "clamp(34px, 6vw, 56px)"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: -0.03em
  h2:
    fontFamily: display
    fontSize: "clamp(28px, 4vw, 40px)"
    fontWeight: 700
    lineHeight: 1.05
    letterSpacing: -0.02em
  h3:
    fontFamily: display
    fontSize: 21px
    fontWeight: 700
    lineHeight: 1.19
    letterSpacing: -0.01em
  stat-number:
    fontFamily: display
    fontSize: 40px
    fontWeight: 700
    lineHeight: 1.05
    letterSpacing: -0.02em
    color: accent
  brand:
    fontFamily: display
    fontSize: 22px
    fontWeight: 700
    letterSpacing: -0.01em
  lede:
    fontFamily: text
    fontSize: 24px
    lineHeight: 1.5
  body:
    fontFamily: text
    fontSize: 17px
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: 0
  caption:
    fontFamily: text
    fontSize: 14px
    lineHeight: 1.43
  fine-print:
    fontFamily: text
    fontSize: 12px
    lineHeight: 1.43
  button:
    fontFamily: text
    fontSize: 16px
    fontWeight: 600

rounded:
  card: 20px
  pill: 9999px

spacing:
  band-y: 80px
  band-y-mobile: 48px
  card-padding: 28px
  grid-gap: 24px
  container: 980px

components:
  button-primary:
    background: accent
    color: on-accent
    radius: pill
    padding: 13px 24px
    hover: accent-hover background
    active: scale(0.95)
  button-ghost:
    background: transparent
    color: ink
    border: 1px solid control-line
    radius: pill
    hover: border ink-muted
  text-link:
    color: accent
    hover: accent-hover
  site-header:
    background: canvas
    border-bottom: 1px solid hairline
    links: nav-link, hover/current ink
  card:
    background: surface-card
    border: 1px solid hairline
    radius: card
    padding: card-padding
  band-raised:
    background: surface-raised
  band-dark:
    background: surface-card
    border-block: 1px solid hairline
  input:
    background: surface-card
    border: 1px solid control-line
    radius: pill
    height: 44px
  progress-bar:
    track: track
    fill: accent
    fill-ours: ink
    fill-none: bar-muted
  footer:
    background: surface-raised
    border-top: 1px solid hairline
    color: ink-muted
---

# Hardline landing — design system

## Overview

The site is a dark, text-first marketing page. Every page is plain HTML that
should still read correctly through `curl`. The style keeps that text
legible and puts emphasis in one place: the orange accent marks what to click
and the numbers that matter. Everything else stays in greys.

Where it lives:

- `site/styles.css`: the home pages (`/`, `/es/`)
- `site/compare.css`: the compare pages
- inline `<style>` in `site/calculator.html` and `site/es/calculator.html`

Each page sets its own CSS variables. Some variable names are left over from
the earlier Apple system (`--blue`, `--parchment`) and now hold the values
below. Keep the values in sync when one changes.

## Colors

### Accent

- **Accent** `#FF6A2B`: primary buttons, text links, stat numbers, the
  calculator's finish date, cost bars.
- **Accent hover** `#FF8A57`: hover on links and primary buttons; also the
  focus-ring color.
- Text on an accent fill uses the canvas color `#0D0D0F`, not white.

Use only one accent. Never add a second hue for emphasis. The one exception is
the blue `#4DA3FF` the source mock uses for a water-progress bar inside a
phone mock. The site has no such mock, so it is not part of this system.

### Surfaces

| Token | Hex | Use |
|---|---|---|
| canvas | `#0D0D0F` | page background, header |
| surface-raised | `#121215` | alternating bands, footer |
| surface-card | `#17171B` | cards, plan tiles, inputs, the dark proof band |

### Text

| Token | Hex | Use |
|---|---|---|
| ink | `#F4F4F5` | headings, body |
| ink-soft | `#B4B4BC` | ledes, card body, band intros |
| ink-muted | `#8E8E96` | notes, captions, footer, dates |
| nav-link | `#C9C9CF` | header links (hover / current page → ink) |

All text tokens pass WCAG AA on canvas and surface-card. ink-muted is about
6:1 on canvas.

### Lines

- **hairline** `#26262C`: card borders, section dividers, bar tracks.
- **control-line** `#3A3A42`: ghost-button and input borders.

## Typography

### Font families

- **Space Grotesk** (500–700) for headlines, the logo and stat numbers.
- **Inter** (400–700) for everything else.

Both are self-hosted as variable Latin subsets in `site/fonts/`, with the
license in `site/fonts/OFL.txt`. The Latin subset covers English and Spanish.
Google Fonts is not used, so the site makes no third-party font requests
(README rules). `font-display: swap`.

The font file has no weight below 400. Any `font-weight: 300` left in the CSS
(ledes) renders at 400.

### Hierarchy

| Role | Family | Size | Weight | Line height | Tracking |
|---|---|---|---|---|---|
| h1 | Space Grotesk | clamp(34px, 6vw, 56px) | 700 | 1.0 | -0.03em |
| h2 | Space Grotesk | clamp(28px, 4vw, 40px) | 700 | 1.05 | -0.02em |
| h3 | Space Grotesk | 21px | 700 | 1.19 | -0.01em |
| Stat number | Space Grotesk | 40px | 700 | 1.05 | -0.02em |
| Brand | Space Grotesk | 22px | 700 | — | -0.01em |
| Lede | Inter | 24px | 400 | 1.5 | 0 |
| Body | Inter | 17px | 400 | 1.55 | 0 |
| Button | Inter | 16px | 600 | — | 0 |
| Caption | Inter | 14px | 400 | 1.43 | 0 |
| Fine print | Inter | 12px | 400 | 1.43 | 0 |

### Principles

- Headlines get tight negative tracking, and the bigger the size, the tighter.
  Body text keeps normal tracking.
- Use weight 700 for display text. Use weight 600 for Inter labels (buttons,
  `dt`, table headers).
- Never set body text in Space Grotesk.

## Layout

- Container: 980px max (680px on the calculator), with 24px side padding
  (20px on mobile).
- Bands: 80px vertical padding (48px at ≤640px); the hero is 96px / 80px.
- Bands alternate canvas and surface-raised. The proof band uses
  surface-card with hairline borders above and below.
- Grid gap: 24px. Feature cards use 3 columns, 2 at ≤834px and 1 at ≤640px.

## Elevation & depth

Flat. No box-shadows and no gradients. Surfaces are told apart only by the
small step between `#0D0D0F`, `#121215` and `#17171B` plus a 1px hairline.

## Shapes

- Cards and plan tiles: 20px radius.
- Buttons, inputs and cost bars: pill (9999px).

## Components

### Header

Canvas background with a hairline bottom border. The brand is in Space
Grotesk 700. Links are 14px nav-link grey and turn ink on hover or on the
current page.

### Buttons

- **Primary**: accent fill with canvas-colored text, 16px/600, padding
  13px 24px, pill. Hover → accent-hover.
- **Ghost**: transparent with ink text and a control-line border. Hover → the
  border lightens to ink-muted.
- Both shrink to `scale(0.95)` on `:active` (120ms ease-out). This is
  switched off under `prefers-reduced-motion`.

### Cards

surface-card fill, hairline border, 20px radius, 28px padding. Titles are h3
in Space Grotesk; body text is 14px ink-soft.

### Inputs

44px tall pill with a surface-card fill and control-line border. The page sets
`color-scheme: dark` so native date pickers render dark.

### Cost bars (compare)

Track `#26262C`, fill accent. The Hardline row's fill is ink. "No price"
rows use `#4A4A52`.

### Footer

surface-raised background with a hairline top border. Text is 12px
ink-muted.

## Do's and don'ts

### Do

- Keep every color on a token above.
- Use the accent for actions and key numbers only.
- Keep the focus ring visible: 2px solid, accent-hover color, 2px offset.

### Don't

- Add shadows, gradients or glows.
- Use white `#ffffff` or pure black `#000000`. Use ink and canvas instead.
- Load fonts from a third-party CDN.
- Introduce a light theme without redoing the contrast checks.

## Responsive behavior

| Breakpoint | Change |
|---|---|
| ≤834px | feature cards go to 2 columns |
| ≤640px | single column for cards, plans and stats; bands at 48px; lede at 21px |

Touch targets: buttons and inputs are at least 44px tall.

## Motion

Motion is limited to small CSS transitions:

- color changes on hover, 150ms
- button press scale, 120ms
- skip-link slide-in, 150ms
- calculator `<details>` expand, 200ms

All of these are disabled under `prefers-reduced-motion: reduce`.
