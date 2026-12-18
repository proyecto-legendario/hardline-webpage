# Hardline brand style — one page

Decided 2026-12-17. Chosen from three samples (`design/samples/`): direction A,
**Paper and ink**, with the ledger details of direction B. Tokens and component
rules live in [`DESIGN.md`](../../DESIGN.md); this page is the why and the voice.

**Three words:** premium, precise, private.
**Not:** loud, gym-bro, gamified, "transform your life".
**Close to:** Apple Fitness+ (calm product rows, big type), with Hermes-style
ledger labels (`// LABEL`, `#01`) for precision. Strava and Nike Training
Club gave the focus on progress, not the look.

## Look

| Choice | Decision | Why |
|---|---|---|
| Base | Warm paper `#F4F2EE`, ink `#111111` | It is the app's default "ember" light theme and splash color: site and app read as one brand. |
| Accent | Ember `#C8380B` on paper, `#FF5A26` on night | One hue only, used for what to click and the numbers that matter. |
| Night | `#0B0B0C` tiles and bands | The app's dark theme; used as rhythm (alternate tiles, the "why" band, the final CTA), never as the whole page. |
| Type | Inter, bold, tight tracking (−0.035 to −0.048em) for headings | Premium without a second display face; one font file to load. |
| Ledger detail | System mono, uppercase, 11–13px: `// EYEBROW`, `#01 · FEATURE`, stat labels, legends | Precision: reads like a log of the attempt. Never for sentences. |
| Shape | 28px tiles, 20px cards, pill buttons; no drop shadows on chrome | Soft and calm; shadows only under product mocks. |
| Imagery | HTML/CSS product mocks only: iPhone with the Today screen, the 75-day grid, widgets, a reminder | Real UI, no stock photos, no people, no bodies. Before/after photos are placeholders, not models. |
| Motion | One entrance rise in the hero; hover nudges; `prefers-reduced-motion` turns all of it off | Calm, never decorative. |

## Voice

Short sentences. The user's words, not the engineer's. Facts over hype.
Never shame a miss.

| We'd say this | Not that |
|---|---|
| Finish the list. Keep the streak. | Transform your life in 75 days! |
| Missing a day erases nothing. Your history stays. | Failed? Start over and try harder this time. |
| Your data stays on your phone. | Military-grade privacy with zero-knowledge architecture. |

## Rules that do not change

- "75 Hard" appears only as a factual reference to the challenge, plus the
  footer disclaimer (trademark of 44Seven Media).
- Every page reads as plain text through `curl`; mocks are `aria-hidden`.
- English and Spanish pages stay in parity (sections, FAQ, JSON-LD).
- Prices: free to track; the one-time unlock gates only progress-grid
  sharing, at US$10 (200 MXN in Mexico), decided 2026-12-17.
