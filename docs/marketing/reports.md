# Reports, gate math and key setup — Apple APIs

Where the Apple data lives, how the gate is computed, and how the owner
creates the credentials. Companion docs: [`strategy-map.md`](./strategy-map.md)
(money model, KPIs) and [`asa-plan.md`](./asa-plan.md) (campaign structure).
The `market` subagent pulls spend and revenue through local export scripts
defined here; every write action on the accounts stays with the owner.

## Report files

Export scripts write into `docs/marketing/data/apple/` — same convention
as the trend exports in `data/`. Files are append-only history; a re-run
overwrites its own date, nothing else.

| File                        | Produced by              | Contents                                            |
| --------------------------- | ------------------------ | --------------------------------------------------- |
| `asa-YYYY-MM-DD.json`       | `npm run apple:asa-export` | ASA campaigns report for one day: spend, taps, impressions per ad group, plus the search-term report (per-keyword CPI) |
| `asc-sales-YYYY-MM.json`    | `npm run apple:asc-export` | App Store Connect sales report for one month: downloads and IAP units/proceeds |

`npm run apple:gate` reads both directories, computes the breakeven CPI
and the gate status below, and prints a kill/scale draft in plain numbers.

## Gate math

The rule, verbatim from [`strategy-map.md`](./strategy-map.md) — this is
the decision rule, not a suggestion:

> **Gate:** if unlock revenue < ASA spend across a full January–February
> cohort (~500 installs), cut spend and lean on ASO + organic + AI
> surfaces. Do not scale a losing number into the March decay.

- **Breakeven CPI** = `net × u`, where net = unlock price × 0.7 (× 0.85
  under the Small Business Program) and u = install → unlock conversion
  of the full cohort. Example: $12.99 unlock at 15 % → CPI ≤ $1.36.
- Judge full cohorts, never weekly reads: the paywall fires at the first
  share attempt, often days after install.

## Owner key-creation steps (one-time, owner-only)

The export scripts print these exact steps when the keys are missing.
Agents never create keys and never see the values.

### Apple Search Ads API client

1. Sign in at `https://searchads.apple.com`.
2. Account settings → API (or "API access") → create an **API client**
   (read-capable).
3. Save the **client id** and **client secret** it shows — the secret is
   shown once.
4. Note the **organization id** of the ASA account.

### App Store Connect API key

1. App Store Connect → **Users and Access** → **Integrations**.
2. Create an **API key** — you get a `.p8` file, a **key ID** and an
   **issuer ID**.
3. Start with a read-capable role. Only if the Sales Reports endpoint
   rejects it, add the **Finance** role to the key.
4. Store the `.p8` outside both repos, at `~/.private_keys/` (the
   conventional location for Apple signing keys).

## Where values live

Ids and secrets go in `.env.local` at the repo root (git-ignored); the
`.p8` lives outside the repos. **Agents never read either** — the agent
config denies `*.env` and `*.env.*` reads, and no prompt or script may
print secret values.

| Variable           | Value                             | Home                |
| ------------------ | --------------------------------- | ------------------- |
| `ASA_CLIENT_ID`    | ASA API client id                 | `.env.local`        |
| `ASA_CLIENT_SECRET`| ASA API client secret             | `.env.local`        |
| `ASA_ORG_ID`       | ASA organization id               | `.env.local`        |
| `ASC_KEY_ID`       | ASC key id                        | `.env.local`        |
| `ASC_ISSUER_ID`    | ASC issuer id                     | `.env.local`        |
| `ASC_VENDOR_NUMBER`| ASC vendor number (sales reports) | `.env.local`        |
| `ASC_KEY_PATH`     | path to the `.p8` key file        | `~/.private_keys/`  |

## Subagent scope

The `market` subagent (`.opencode/prompts/market.md`, permissions in
`.opencode/opencode.jsonc`) is read-only in both directions:

- Runs `npm run apple:asa-export`, `npm run apple:asc-export` and
  `npm run apple:gate` — the only shell it is allowed.
- Reads `docs/marketing/**` and edits only `docs/marketing/**` (KPI
  updates, kill/scale drafts).
- Denied, verbatim: **no ASA/ASC writes, no publishing, no key creation,
  never read or print `*.env*` or secrets, no subagents.**

Every write action — budgets, bids, keyword adds, listing changes — is an
owner action in the ASA dashboard and App Store Connect (`asa-plan.md`).

## No keys yet

The ASA account and the App Store Connect app record do not exist until
the app ships (plan 008). Until then the scripts find no keys, print the
owner setup steps above and **exit 0** — no error, no retry loop. Keys
are created once the accounts exist, after launch.
