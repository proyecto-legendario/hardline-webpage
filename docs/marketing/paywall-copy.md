# Paywall copy — D13 (EN + ES)

**Version:** v1
**Written:** 2026-12-06
**Sources:** [`strategy-map.md`](./strategy-map.md) (money model, share
moment), `.agents/product-marketing.md` (positioning, brand voice,
objections). Product decision D13 lives in the app repo's
`docs/decisions.md`.
**Consumer:** plan 008 unit B (app repo) lifts the tables below into
`src/i18n/en.ts` and `src/i18n/es.ts`.

---

## The moment this copy runs

The paywall fires at the **first share attempt** — the moment of highest
willingness to pay. That is usually days after install, mid-challenge,
when the user has something to show: a progress photo, a milestone, a
full grid. Tracking is free forever (D13); this is the only purchase in
the app, and the copy must land like it: not a gate in front of
something taken away, but the price tag on the one thing worth paying
for.

## How to lift this into `t()` keys

- Keys use the app's flat `paywall.*` namespace (existing file
  `src/i18n/en.ts`). `{name}` placeholders are interpolated by `t()`.
- `[price]` in this doc is a stand-in for the localized StoreKit price.
  When lifting, replace `[price]` with `{price}` so the app interpolates
  the live localized price — never hard-code a dollar amount in either
  language. (Price is an owner decision set in App Store Connect,
  suggested $9.99–$14.99.)
- Spanish is written as a native voice, not a translation of the
  English (brand voice: one voice, two languages). `t()` key names stay
  English.
- No plurals are needed in this set; no `_one` / `_other` suffixes.

## Copy rules used

1. **Answer "why pay to share?" before it is asked.** The answer, in
   one line: tracking is always free — what you pay for, once, is only
   the share cards.
2. **One-time framing on every price mention.** "One payment, yours
   forever." Never write "subscription" except to negate it.
3. **No fake urgency.** No countdowns, no "limited time". A
   non-consumable purchase has no deadline.
4. **Privacy as fact, not fear.** "Your photos never leave your phone."
5. **Trademark discipline.** "75 Hard" appears only as a factual
   reference to the challenge, never as our brand, slogan or product
   name. The copy below stays to "the challenge", "your run", "Day 75".
6. **Restart respect.** Never imply a miss loses anything; attempts are
   archived, never deleted.

## What gets replaced vs. kept (for plan 008 unit B)

The current app strings are trial-era (pre-D13). Unit B **deletes**
`onboarding.trialNote`, all `trial.*`, `paywall.trialHeadline_*`,
`paywall.expiredHeadline`, `paywall.bodyExpired`,
`paywall.priceShownAbove`, and **rewrites** `paywall.body`,
`paywall.feature1–4`, `paywall.priceCaption`, `paywall.keepData`,
`paywall.thanksBody` with the keys below. **Kept unchanged** (mechanics,
not marketing copy): `paywall.buyNoPrice`, `paywall.restore`,
`paywall.notNow`, `paywall.priceLoading`, `paywall.priceUnavailable`,
`paywall.terms`, `paywall.pendingTitle` / `pendingBody`,
`paywall.errorTitle` / `errorBody`, `paywall.restoredTitle` /
`restoredBody`, `paywall.notFoundTitle` / `notFoundBody`.
`paywall.thanksTitle` ("Unlocked. Thank you." / "Desbloqueado. Gracias.")
also stays.

## Keys — headline and body

| Key | EN (lift verbatim) | ES (lift verbatim) |
| --- | --- | --- |
| `paywall.headline` | You did the work. Show it. | Hiciste el trabajo. Enséñalo. |
| `paywall.body` | Tracking in Hardline is free, forever. This buys one thing: the share — cards worth posting, not the counting. | Registrar tu progreso en Hardline es gratis, para siempre. Esto compra una sola cosa: compartir — las tarjetas listas para publicar, no el conteo. |
| `paywall.freeNote` | Every day, every attempt, your whole history: free. This is the only purchase in the app. | Cada día, cada intento, todo tu historial: gratis. Esta es la única compra de la app. |

## Keys — what the unlock buys (feature bullets)

| Key | EN (lift verbatim) | ES (lift verbatim) |
| --- | --- | --- |
| `paywall.sharePhoto` | Progress-photo card, ready to post | Tarjeta de foto de progreso, lista para publicar |
| `paywall.shareMilestone` | Milestone cards — Day 15, Day 30, Day 75 | Tarjetas de hito — Día 15, Día 30, Día 75 |
| `paywall.shareGrid` | Grid card — the whole attempt at a glance | Tarjeta de cuadrícula — todo el intento de un vistazo |
| `paywall.shareDuo` | Duo challenges when they ship — included in this unlock | Retos en duo cuando lleguen — incluidos en este desbloqueo |

## Keys — objection lines ("why pay to share?")

| Key | EN (lift verbatim) | ES (lift verbatim) |
| --- | --- | --- |
| `paywall.objectionWhyTitle` | Why pay to share? | ¿Por qué pagar por compartir? |
| `paywall.objectionWhyBody` | You never pay to track. Days, streaks, photos and history are free, always. The one payment covers the cards you post — nothing else. | Nunca pagas por registrar. Días, rachas, fotos e historial son gratis, siempre. El único pago cubre las tarjetas que publicas — nada más. |
| `paywall.objectionOneTime` | Not a subscription. One payment, no renewals, no small print. | No es una suscripción. Un solo pago, sin renovaciones, sin letra pequeña. |
| `paywall.objectionYours` | One payment — less than one month of a subscription tracker. | Un solo pago — menos de un mes de un rastreador por suscripción. |
| `paywall.objectionPrivacy` | No account. No sync. Your photos never leave your phone. | Sin cuenta. Sin sincronización. Tus fotos nunca salen de tu teléfono. |
| `paywall.objectionNothingLost` | Everything you've tracked stays free and readable — every day, every attempt, forever. This unlocks only the share. | Todo lo que has registrado sigue siendo gratis y legible — cada día, cada intento, para siempre. Esto desbloquea solo compartir. |

## Keys — CTA and price framing

| Key | EN (lift verbatim) | ES (lift verbatim) |
| --- | --- | --- |
| `paywall.cta` | Unlock sharing — [price] | Desbloquear para compartir — [price] |
| `paywall.priceCaption` | One payment. Yours forever. Not a subscription. | Un solo pago. Tuyo para siempre. No es una suscripción. |

## Keys — post-purchase

| Key | EN (lift verbatim) | ES (lift verbatim) |
| --- | --- | --- |
| `paywall.thanksBody` | Your share cards are ready. Go show the work. | Tus tarjetas para compartir están listas. A mostrar el trabajo. |

---

## Complete ES set (for `src/i18n/es.ts`)

Every ES value from the tables, in one place, in key order:

```ts
'paywall.headline': 'Hiciste el trabajo. Enséñalo.',
'paywall.body':
  'Registrar tu progreso en Hardline es gratis, para siempre. Esto compra una sola cosa: compartir — las tarjetas listas para publicar, no el conteo.',
'paywall.freeNote':
  'Cada día, cada intento, todo tu historial: gratis. Esta es la única compra de la app.',
'paywall.sharePhoto': 'Tarjeta de foto de progreso, lista para publicar',
'paywall.shareMilestone': 'Tarjetas de hito — Día 15, Día 30, Día 75',
'paywall.shareGrid': 'Tarjeta de cuadrícula — todo el intento de un vistazo',
'paywall.shareDuo': 'Retos en duo cuando lleguen — incluidos en este desbloqueo',
'paywall.objectionWhyTitle': '¿Por qué pagar por compartir?',
'paywall.objectionWhyBody':
  'Nunca pagas por registrar. Días, rachas, fotos e historial son gratis, siempre. El único pago cubre las tarjetas que publicas — nada más.',
'paywall.objectionOneTime':
  'No es una suscripción. Un solo pago, sin renovaciones, sin letra pequeña.',
'paywall.objectionYours':
  'Un solo pago — menos de un mes de un rastreador por suscripción.',
'paywall.objectionPrivacy':
  'Sin cuenta. Sin sincronización. Tus fotos nunca salen de tu teléfono.',
'paywall.objectionNothingLost':
  'Todo lo que has registrado sigue siendo gratis y legible — cada día, cada intento, para siempre. Esto desbloquea solo compartir.',
'paywall.cta': 'Desbloquear para compartir — [price]',
'paywall.priceCaption': 'Un solo pago. Tuyo para siempre. No es una suscripción.',
'paywall.thanksBody':
  'Tus tarjetas para compartir están listas. A mostrar el trabajo.',
```

(In the app file, `[price]` becomes `{price}` — see "How to lift" above.)

## Changelog

- v1 (2026-12-06) — Initial D13 paywall copy: headline, body, share
  feature bullets, objection lines, CTA and price framing, post-purchase
  line. 16 keys, EN + ES, written for plan 008 unit B to lift into
  `t()`.
