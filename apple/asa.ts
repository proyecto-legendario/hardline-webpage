// Apple Search Ads (ASA) API v5 export — read-only.
//
// Endpoints (v5, https://developer.apple.com/documentation/apple_search_ads):
//   token          POST https://appleid.apple.com/auth/oauth2/token
//                  body: grant_type=client_credentials, client_id,
//                  client_secret, scope=uid:email.searchapi
//                  → { access_token } (Bearer, ~1 h TTL)
//   campaigns      GET  https://api.searchads.apple.com/api/v5/campaigns?orgId=<ORG_ID>
//   daily report   POST https://api.searchads.apple.com/api/v5/reports/campaigns
//                  (granularity DAILY → spend, taps, impressions, installs
//                  per day per campaign)
//   search terms   POST https://api.searchads.apple.com/api/v5/reports/searchterms
//                  (spend, taps, impressions, installs per search term)
//
// Built before the owner's ASA account exists (plan 013): with keys
// missing the script prints the owner setup steps and exits 0. The
// request bodies follow the v5 camelCase convention; if Apple rejects a
// column or groupBy name on the first live run, fix it here — the
// response parsing is deliberately tolerant.
//
// Output: docs/marketing/data/apple/asa-YYYY-MM-DD.json (one file per run).
// Secrets come only from env, are never printed, and are redacted from
// every error message.

import * as fs from "node:fs";
import * as path from "node:path";

const API_ROOT = "https://api.searchads.apple.com/api/v5";
const TOKEN_URL = "https://appleid.apple.com/auth/oauth2/token";

// env names are the fixed contract (plan 013)
const CLIENT_ID = process.env["ASA_CLIENT_ID"];
const CLIENT_SECRET = process.env["ASA_CLIENT_SECRET"];
const ORG_ID = process.env["ASA_ORG_ID"];

interface JsonRecord {
  [key: string]: JsonValue;
}
type JsonValue = string | number | boolean | null | JsonValue[] | JsonRecord;

function isRecord(value: unknown): value is JsonRecord {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function asArray(value: JsonValue | undefined): JsonValue[] {
  return Array.isArray(value) ? value : [];
}

function num(value: JsonValue | undefined): number {
  const n = typeof value === "string" ? Number(value) : value;
  return typeof n === "number" && Number.isFinite(n) ? n : 0;
}

function str(value: JsonValue | undefined): string | null {
  return typeof value === "string" ? value : null;
}

/** Replace every secret occurrence with *** in logs and error messages. */
function redact(text: string): string {
  let out = text;
  for (const secret of [CLIENT_SECRET, CLIENT_ID, tokenCache]) {
    if (secret !== undefined && secret !== null && secret !== "") {
      out = out.split(secret).join("***");
    }
  }
  return out;
}

function localDate(now = new Date()): string {
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function dateShift(base: string, days: number): string {
  const shifted = new Date(`${base}T12:00:00`);
  shifted.setDate(shifted.getDate() + days);
  return localDate(shifted);
}

// ---------------------------------------------------------------------------
// Owner setup steps (the canonical copy lives in docs/marketing/reports.md)

function printSetupSteps(missing: string[]): void {
  console.log(
    [
      "ASA API credentials not set — export skipped (nothing fetched).",
      `Missing: ${missing.join(", ")}`,
      "",
      "Owner setup (one-time, ~5 minutes; full details in",
      "docs/marketing/reports.md):",
      "",
      "  1. Sign in at https://app.searchads.apple.com with the owner",
      "     Apple ID (the account that runs the ASA campaigns).",
      "  2. Account settings → API → create an API token with a",
      "     read-capable role.",
      "  3. Copy the Client ID, Client Secret and Org ID shown there.",
      "  4. Put them in .env.local at this repo's root (git-ignored):",
      "",
      "     ASA_CLIENT_ID=<client id>",
      "     ASA_CLIENT_SECRET=<client secret>",
      "     ASA_ORG_ID=<org id>",
      "",
      "  5. Re-run: npm run apple:asa-export",
      "",
      "Never commit .env.local and never paste the secret into chat,",
      "issues or docs — agents never read or print credentials.",
    ].join("\n"),
  );
}

// ---------------------------------------------------------------------------
// API calls

let tokenCache: string | null = null;

async function fetchToken(): Promise<string> {
  if (tokenCache !== null) return tokenCache;
  const response = await fetch(TOKEN_URL, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "client_credentials",
      client_id: CLIENT_ID ?? "",
      client_secret: CLIENT_SECRET ?? "",
      scope: "uid:email.searchapi",
    }),
  });
  if (!response.ok) {
    throw new Error(`token request failed: HTTP ${response.status} — ${redact(await response.text())}`);
  }
  const parsed: unknown = await response.json();
  if (!isRecord(parsed) || typeof parsed["access_token"] !== "string") {
    throw new Error(`token response missing access_token: ${JSON.stringify(parsed)}`);
  }
  tokenCache = parsed["access_token"];
  return tokenCache;
}

async function apiGet(apiPath: string): Promise<unknown> {
  const token = await fetchToken();
  const response = await fetch(`${API_ROOT}${apiPath}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!response.ok) {
    throw new Error(`GET ${apiPath} failed: HTTP ${response.status} — ${redact(await response.text())}`);
  }
  return (await response.json()) as unknown;
}

async function apiPostReport(apiPath: string, body: JsonRecord): Promise<unknown> {
  const token = await fetchToken();
  const response = await fetch(`${API_ROOT}${apiPath}`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  });
  if (!response.ok) {
    throw new Error(`POST ${apiPath} failed: HTTP ${response.status} — ${redact(await response.text())}`);
  }
  return (await response.json()) as unknown;
}

// ---------------------------------------------------------------------------
// Report shaping

interface CampaignRow {
  id: string | null;
  name: string | null;
  status: string | null;
  dailyBudget: number | null;
}

function toCampaignRows(parsed: unknown): CampaignRow[] {
  // v5 wraps lists in { data: [...] } on some endpoints, returns bare
  // arrays on others — accept both.
  const list = Array.isArray(parsed)
    ? parsed
    : isRecord(parsed) && Array.isArray(parsed["data"])
      ? parsed["data"]
      : [];
  return list.map((entry) => {
    if (!isRecord(entry)) return { id: null, name: null, status: null, dailyBudget: null };
    const budget = entry["dailyBudgetAmount"] ?? entry["dailyBudget"];
    return {
      id: str(entry["id"]) ?? (typeof entry["id"] === "number" ? String(entry["id"]) : null),
      name: str(entry["name"]),
      status: str(entry["status"]),
      // v5 may return the budget flat or as { amount, currency } — accept both.
      dailyBudget: isRecord(budget) ? num(budget["amount"]) : budget !== undefined ? num(budget) : null,
    };
  });
}

export interface ReportRow {
  date: string | null;
  campaignId: string | null;
  spend: number;
  taps: number;
  impressions: number;
  installs: number;
}

function toReportRows(parsed: unknown): ReportRow[] {
  const list = Array.isArray(parsed)
    ? parsed
    : isRecord(parsed) && Array.isArray(parsed["data"])
      ? parsed["data"]
      : [];
  return list.map((entry) => {
    if (!isRecord(entry)) {
      return { date: null, campaignId: null, spend: 0, taps: 0, impressions: 0, installs: 0 };
    }
    return {
      date: str(entry["date"]),
      campaignId: str(entry["campaignId"]),
      spend: num(entry["spend"]),
      taps: num(entry["taps"]),
      impressions: num(entry["impressions"]),
      installs: num(entry["installs"]),
    };
  });
}

function reportBody(startTime: string, endTime: string, groupBy: string[], columns: string[]): JsonRecord {
  return {
    startTime,
    endTime,
    granularity: ["DAILY"],
    timeZone: "UTC",
    groupBy,
    columns,
  };
}

// ---------------------------------------------------------------------------
// Main

function missingKeys(): string[] {
  const missing: string[] = [];
  if (!CLIENT_ID) missing.push("ASA_CLIENT_ID");
  if (!CLIENT_SECRET) missing.push("ASA_CLIENT_SECRET");
  if (!ORG_ID) missing.push("ASA_ORG_ID");
  return missing;
}

async function main(): Promise<void> {
  const missing = missingKeys();
  if (missing.length > 0) {
    printSetupSteps(missing);
    return; // exit 0, not an error
  }

  const today = localDate();
  const startTime = dateShift(today, -30);
  const endTime = today;

  const campaignsParsed = await apiGet(`/campaigns?orgId=${encodeURIComponent(ORG_ID ?? "")}`);
  const campaigns = toCampaignRows(campaignsParsed);

  const dailyParsed = await apiPostReport(
    "/reports/campaigns",
    reportBody(startTime, endTime, ["campaignId"], ["spend", "taps", "impressions", "installs"]),
  );
  const dailyCampaignReport = toReportRows(dailyParsed);

  const termsParsed = await apiPostReport(
    "/reports/searchterms",
    reportBody(startTime, endTime, ["searchTerm"], ["searchTerm", "spend", "taps", "impressions", "installs"]),
  );
  const searchTerms = toReportRows(termsParsed);

  const outDir = path.resolve(process.cwd(), "docs/marketing/data/apple");
  fs.mkdirSync(outDir, { recursive: true });
  const outFile = path.join(outDir, `asa-${today}.json`);
  const payload = {
    generatedAt: new Date().toISOString(),
    source: "Apple Search Ads API v5 (read-only export)",
    range: { startTime, endTime },
    orgId: ORG_ID,
    campaigns,
    dailyCampaignReport,
    searchTerms,
  };
  fs.writeFileSync(outFile, `${JSON.stringify(payload, null, 2)}\n`, "utf8");
  console.log(`Wrote ${outFile}`);
  console.log(
    `campaigns: ${campaigns.length}; report rows: ${dailyCampaignReport.length}; search terms: ${searchTerms.length}`,
  );
}

main().catch((error: unknown) => {
  console.error("apple:asa-export failed:", redact(error instanceof Error ? error.message : String(error)));
  process.exit(1);
});
