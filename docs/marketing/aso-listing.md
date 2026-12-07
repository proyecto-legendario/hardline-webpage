# ASO listing package — App Store (EN + ES)

The App Store listing package for Hardline, field by field, ready to paste
into App Store Connect. EN is the US storefront; ES serves both Spanish
storefronts (Mexico and Spain). Companion docs:
[`search-demand.md`](./search-demand.md) (keyword tiers the fields below
implement), [`strategy-map.md`](./strategy-map.md) (positioning and the D13
money model), and `.agents/product-marketing.md` (brand voice and customer
language). Product facts from the app repo's `docs/screens.md` and
`README.md`.

## Ground rules for every field

- **Positioning line the listing must carry:** the 75 Hard tracker you buy
  once. No subscription, no account, no data leaves the phone. English and
  Spanish.
- **D13 money model:** the app is free to download and free to track. One
  non-consumable unlock enables sharing (photo, milestone and grid cards).
  Suggested unlock price $9.99–$14.99; the owner sets the final number in
  App Store Connect. Copy never names a price and never mentions a trial —
  there is no trial (D13). "Subscription" appears only in negation.
- **Trademark (44Seven Media):** "75 hard" appears only as a factual
  reference to the challenge — in the keyword field, in ASA terms, and in
  body copy. It never appears in the app name or subtitle, and we never
  imply affiliation with Andy Frisella or 44Seven Media.
- **Categories:** Primary Health & Fitness, Secondary Lifestyle.
- **Field limits:** name 30 · subtitle 30 · keyword field 100 · promotional
  text 170 · description 4000 characters.
- **What Apple indexes for search:** name, subtitle and keyword field.
  Promotional text and description are conversion surfaces only, so the
  keyword field must not repeat words already in the name or subtitle.

## Localization mapping

| Locale | Storefront    | Uses                                         |
| ------ | ------------- | -------------------------------------------- |
| en-US  | United States | EN fields below (primary)                    |
| es-MX  | Mexico        | ES fields below (secondary, cheaper traffic) |
| es-ES  | Spain         | ES fields below (same strings as es-MX)      |

The measured demand backs the ES set: Mexico 79 % and Spain 75 % Hard
share, level with the US (79 %) (`search-demand.md`, Geography).

## App name (30 chars, indexed)

| #   | EN                             | Chars | Read                                                |
| --- | ------------------------------ | ----- | --------------------------------------------------- |
| 1   | **Hardline Challenge Tracker** | 26    | brand + the two shelf nouns: "challenge", "tracker" |
| 2   | Hardline: Daily Challenge      | 25    | softer shelf; keeps "challenge"                     |
| 3   | Hardline                       | 8     | pure brand; shortest, weakest on search             |

**Recommended: option 1, `Hardline Challenge Tracker`, in every locale.**
Searchers type "75 hard tracker" and "75 hard app" — since the trademarked
phrase can't sit in the name, "Challenge Tracker" is the closest honest
shelf. Keep the same name on es-MX and es-ES for brand recognition;
localize the subtitle instead.

ES name option (only if the owner prefers a Spanish name): `Hardline: Reto
de Hábitos` (25 chars).

## Subtitle (30 chars, indexed)

| #   | EN (en-US)                    | Chars | ES (es-MX, es-ES)              | Chars |
| --- | ----------------------------- | ----- | ------------------------------ | ----- |
| 1   | **75-day streaks, buy once**  | 24    | **Rachas de 75 días, un pago** | 26    |
| 2   | Track 75-day challenges free  | 28    | Reto diario, un solo pago      | 25    |
| 3   | No subscription, just streaks | 29    | Sin suscripción, solo rachas   | 28    |

**Recommended: option 1 in both languages.** It adds the words the name
doesn't have ("75-day", "streaks", "buy once" — an owned term), states the
D13 model in four words, and "75-day" catches the variant and
`75 day challenge` demand without touching the trademark. Option 3 is the
fallback if review flags the price framing.

## Keyword field (100 chars, comma-separated, indexed)

Rules used: no spaces after commas, no plural when the singular is
present, no repeats of name/subtitle words (hardline, challenge, tracker,
75-day, streaks, buy, once), no "app". Apple combines tokens across terms,
so compound queries such as "75 hard tracker" and "75 hard app free" are
covered by combinations of these tokens plus the name/subtitle words.

**en-US (99/100):**

```
75 hard,75hard,75 soft,75 medium,75day,habit,streak,diet,water,workout,discipline,reto,gratis,photo
```

- Direct tier: `75 hard`, `75hard`. Variants: `75 soft` (~24 % of Hard's
  volume), `75 medium` (~10 %) — both ship as first-class challenges.
- `reto` and `gratis` are deliberate Spanish tokens in the US field:
  Spanish-speaking users in the US search in Spanish, and they cost
  nothing here.
- `frisella` (creator tier) is reserved for ASA exact-match, not organic
  keywords — one conquesting term in the field is not worth the relevance
  dilution. (The ASA plan leaves it out too, pending owner approval.)

**es-MX / es-ES (98/100):**

```
reto 75,75 duro,75 suave,75 medio,hábito,racha,gratis,desafío,dieta,agua,ejercicio,disciplina,foto
```

- `75 duro` is the literal Spanish rendering searchers type alongside
  `75 hard español`; `reto 75` and `desafío` match the measured Spanish
  tier (`reto 75`, `desafío 75 días`).
- `75 suave` covers 75 Soft demand in Spanish — an almost empty shelf.
- The Spanish segment is the cheaper, open one: bid it second in ASA, but
  ship the listing first.

## Promotional text (170 chars, not indexed, updatable without a release)

**en-US (126/170):**

```
Free to track every day. One purchase to share your progress. No subscription, no account — your data never leaves your phone.
```

**es-MX / es-ES (134/170):**

```
Gratis para registrar cada día. Un pago para compartir tu progreso. Sin suscripción, sin cuenta: tus datos nunca salen de tu teléfono.
```

Sits at the top of the listing where every visitor reads it; it sells the
D13 model and the privacy fact in one breath. Never edit it into a price
or a trial promise.

## Description (4000 chars, not indexed, plain text)

**en-US:**

```
Hardline is the 75-day challenge tracker you buy once.

Track the 75 Hard challenge and its community variants — 75 Soft and 75 Medium — plus challenges of your own design. Every daily task on one checklist: strict diet, two 45-minute workouts (one outdoors), a gallon of water, ten pages of nonfiction, and your daily progress photo.

FREE TO TRACK
Checking off days, streaks, attempt history, progress photos, widgets and export/import are free. No subscription. No account. No data leaves your phone — there is no server to send it to.

ONE-TIME UNLOCK, ONLY FOR SHARING
The app is free. One single purchase unlocks the share cards: progress-photo cards, milestone cards, and your full progress grid. That's the whole price. Every run after the first costs nothing — restarting is part of this challenge, and you should never pay twice for the same 75 days.

DIFFICULTY IS DATA
- Hard: the strict rule — any miss restarts at Day 1.
- Medium: 3 grace misses, then a 7-day rollback.
- Soft: 80% of tasks still counts the day.
Custom challenges set their own pass ratio, grace misses and what a miss does.

YOUR DAY ENDS WHEN YOU SAY
Work nights or odd hours? Set your day end anywhere from 21:00 to 06:00. Streaks, resets and reminders follow your schedule, not a server's midnight.

RESTARTS KEEP THEIR HISTORY
A miss on Hard restarts at Day 1 — that's the rule of the challenge. But every attempt is archived, never deleted. Attempt three can look back at attempt one without shame.

ALSO INCLUDED
- Before/after photo comparison, side by side
- Shareable milestone and progress-grid cards
- Home-screen and lock-screen widgets
- Apple Health workout sync
- End-of-day and per-task reminders
- Three themes in light and dark
- English and Spanish, out of the box

Hardline is an independent tracker for the 75 Hard challenge. It is not affiliated with or endorsed by Andy Frisella or 44Seven Media.
```

**es-MX / es-ES:**

```
Hardline es el seguimiento del reto de 75 días que compras una sola vez.

Lleva el reto 75 Hard y sus variantes de la comunidad — 75 Soft y 75 Medium — además de retos diseñados por ti. Cada tarea del día en una sola lista: dieta estricta, dos entrenamientos de 45 minutos (uno al aire libre), un galón de agua, diez páginas de lectura y tu foto diaria de progreso.

GRATIS PARA REGISTRAR
Marcar los días, las rachas, el historial de intentos, las fotos de progreso, los widgets y el respaldo de datos son gratis. Sin suscripción. Sin cuenta. Tus datos nunca salen de tu teléfono: no hay servidor al que enviarlos.

UN SOLO PAGO, SOLO PARA COMPARTIR
La app es gratis. Una sola compra desbloquea las tarjetas para compartir: tarjetas de foto de progreso, tarjetas de hitos y tu cuadrícula completa de progreso. Ese es todo el precio. Cada intento después del primero cuesta cero — reiniciar es parte del reto, y no deberías pagar dos veces por los mismos 75 días.

LA DIFICULTAD SON DATOS
- Hard: la regla estricta — cualquier fallo reinicia en el día 1.
- Medium: 3 fallos perdonados y luego retrocedes 7 días.
- Soft: el 80 % de las tareas ya cuenta el día.
Los retos propios definen su proporción de éxito, sus fallos perdonados y qué pasa tras un fallo.

TU DÍA TERMINA CUANDO TÚ DIGAS
¿Trabajas de noche o con horarios raros? Pon el fin de tu día entre las 21:00 y las 06:00. Rachas, reinicios y recordatorios siguen tu horario, no la medianoche de un servidor.

REINICIAR NO BORRA TU HISTORIA
Un fallo en Hard reinicia en el día 1 — esa es la regla del reto. Pero cada intento queda archivado, nunca borrado. El intento tres puede mirar al intento uno sin vergüenza.

INCLUIDO TAMBIÉN
- Comparación de fotos antes/después, lado a lado
- Tarjetas de hitos y de cuadrícula para compartir
- Widgets en la pantalla de inicio y de bloqueo
- Sincronización de entrenamientos con Apple Health
- Recordatorios de fin de día y por tarea
- Tres temas en claro y oscuro
- Inglés y español, desde el primer día

Hardline es un rastreador independiente para el reto 75 Hard. No está afiliado ni respaldado por Andy Frisella ni 44Seven Media.
```

Both descriptions follow the brand voice: numbers over adjectives, "no
subscription / no account / no data leaves your phone" as facts, restart
respect ("archived, never deleted"), and the affiliation disclaimer as the
closing line. No hype words, no trial promise, no fake urgency.

## Screenshot shot-list (portrait, order = display order)

One set per locale, strings localized. Required device set: **iPhone 6.9"
(1320×2868)**; optional 6.5" (1284×2778) if the owner wants wider reach.
Up to 10 slots; this list uses 9. The first three are the money slots —
visible without scrolling in search results and at the top of the product
page — so the before/after proof shot holds slot 2.

Capture everything from a seeded demo attempt (dev tools: seed demo
history) with realistic sample content. Every screen is a real route in
the app repo's `docs/screens.md`.

| #   | Route (`src/app`)                       | Show                                                                     | Caption EN                      | Caption ES                            |
| --- | --------------------------------------- | ------------------------------------------------------------------------ | ------------------------------- | ------------------------------------- |
| 1   | `(tabs)/today` — active day             | Progress ring with day number, full day checklist, streak stats          | Your day, one checklist         | Tu día, una sola lista                |
| 2   | `photos/compare`                        | Before/after side by side, day labels visible — the before/after proof   | Before and after, side by side  | Antes y después, lado a lado          |
| 3   | `(tabs)/progress`                       | Attempt overview with heatmap timeline, streak and days-done stats       | Every streak, on one screen     | Cada racha, en una pantalla           |
| 4   | `challenges/index` + `challenges/start` | Template cards (75 Hard, 75 Medium, 75 Soft) and difficulty choice cards | Hard, Medium, Soft — your rules | Hard, Medium, Soft — tus reglas       |
| 5   | `challenges/edit`                       | Custom rules editor: pass ratio, grace misses, on-miss choice            | Build your own challenge        | Crea tu propio reto                   |
| 6   | `restart`                               | The restart screen with the archive message                              | A miss restarts. History stays. | Un fallo reinicia. La historia queda. |
| 7   | `share` (`kind: grid`)                  | Finished grid card with days done and best streak                        | Cards worth posting             | Tarjetas que dan ganas de publicar    |
| 8   | `settings/day-end`                      | Day-end picker highlighting an hour inside 21:00–06:00                   | Your day ends when you say      | Tu día termina cuando tú digas        |
| 9   | Home-screen widget (device frame)       | Streak and today's tasks on the home/lock screen                         | Your streak, always in sight    | Tu racha, siempre a la vista          |

Why this order: 1 proves the daily loop works, 2 is the emotional hook and
the before/after proof, 3 proves the engine (heatmap, streaks). 4–6 carry
the differentiation (variants, custom rules, archived restarts), 7 the
unlock moment, 8–9 the quality-of-life facts.

**Screenshot hygiene:**

- No trial UI and no paywall in any shot. The shipped app still gates
  check-ins behind a 10-day trial (app `README.md`), while D13 moved the
  gate to sharing — plan 008 (free-core-paid-sharing) lifts the D13
  strings in. Shoot after 008 lands, or crop out any trial banner; never
  show the `/paywall` screen.
- Don't show real faces in the compare shot; use the seeded demo photos.
- Keep captions inside the safe margins; Apple scales shots per device.
- Re-shoot if the UI changes: shots must stay true to the shipped app
  (brand voice: factual beats adjectives).

## What's New (release notes, first version)

**en-US:**

```
First release. Free to track every day; one purchase to share your progress. English and Spanish.
```

**es-MX / es-ES:**

```
Primera versión. Gratis para registrar cada día; un pago para compartir tu progreso. Inglés y español.
```

## Open owner decisions

1. Unlock price (already open in `strategy-map.md`) — the listing copy
   above is written price-agnostic and needs no change whatever number
   ships.
2. Name/subtitle final pick (recommendation: name option 1, subtitle
   option 1 in both languages).
3. Optional 6.5" screenshot set — skip unless a reason appears.
