# Read-only reports and key setup — Apple APIs

Export discovery and acquisition data for the free release. See the [Apple Ads draft](./asa-plan.md) for the optional test and [launch metrics](./strategy-map.md) for the organic launch.

## Report files

Export scripts write into `docs/marketing/data/apple/` — same convention
as the trend exports in `data/`. Files are append-only history; a re-run
overwrites its own date, nothing else.

| File                        | Produced by              | Contents                                            |
| --------------------------- | ------------------------ | --------------------------------------------------- |
| `asa-YYYY-MM-DD.json`       | `npm run apple:asa-export` | Apple Ads report for one day, including ad group and search-term activity |
| `asc-sales-YYYY-MM.json`    | `npm run apple:asc-export` | App Store Connect sales report for one month: downloads and IAP units/proceeds |

Run `npm run apple:gate` for the latest available Apple Ads export's spend,
installs and CPI. It is a read-only report without budget recommendations.
For archived results, use
`npm run apple:gate -- --historical --asa-report path/to/asa.json --asc-report path/to/asc.json`.
Verify the app, reporting window and USD spend before comparing those exports.
The free build has zero direct purchase proceeds.

For any future approved test, evaluate first-time tap-through downloads and
cost per first-time download in Apple Ads. Keep redownloads and view-through
metrics separate. Aggregate App Store Connect results have a different
attribution basis. See [test evaluation](./asa-plan.md#evaluation-after-separate-spend-approval).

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
  updates and analysis).
- Denied, verbatim: **no ASA/ASC writes, no publishing, no key creation,
  never read or print `*.env*` or secrets, no subagents.**

Every write action — budgets, bids, keyword adds, listing changes — is an
owner action in the ASA dashboard and App Store Connect (`asa-plan.md`).

## Missing data and credentials

When keys or reports are absent, use the owner setup above where authorized.
Treat absent or suppressed report rows as missing evidence.
