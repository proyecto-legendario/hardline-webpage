// App Store Connect (ASC) Sales Reports export — read-only.
//
// Auth: ES256-signed JWT created from the owner's .p8 API key
// (path in env, key lives outside both repos at ~/.private_keys/):
//   header  { alg: "ES256", kid: <ASC_KEY_ID>, typ: "JWT" }
//   payload { iss: <ASC_ISSUER_ID>, iat, exp (≤ 20 min), aud: "appstoreconnect-v1" }
//
// Endpoint (App Store Connect API v1,
// https://developer.apple.com/documentation/appstoreconnectapi):
//   GET https://api.appstoreconnect.apple.com/v1/salesReports
//       ?filter[frequency]=MONTHLY
//       &filter[reportType]=SALES
//       &filter[reportSubType]=SUMMARY
//       &filter[platform]=IOS
//       &filter[version]=1_0
//       &filter[vendorNumber]=<ASC_VENDOR_NUMBER>
//       &filter[reportDate]=<YYYY-MM>
//   → monthly SALES summary TSV (one row per product per country).
//
// Default month = the previous calendar month (Apple publishes the
// monthly report ~6 days after month end); override with --month YYYY-MM.
//
// Output: docs/marketing/data/apple/asc-sales-<YYYY-MM>.json with IAP
// units and developer proceeds aggregated by currency.
//
// Secrets come only from env; the .p8 file is read from disk only by
// this script; keys are never printed and are redacted from errors.
//
// Built before the owner's ASC API key exists (plan 013): with keys
// missing the script prints the owner setup steps and exits 0.

import { createSign } from "node:crypto";
import * as fs from "node:fs";
import * as path from "node:path";

const SALES_REPORTS_URL = "https://api.appstoreconnect.apple.com/v1/salesReports";

// env names are the fixed contract (plan 013)
const KEY_ID = process.env["ASC_KEY_ID"];
const ISSUER_ID = process.env["ASC_ISSUER_ID"];
const KEY_PATH = process.env["ASC_KEY_PATH"];
const VENDOR_NUMBER = process.env["ASC_VENDOR_NUMBER"];

function base64url(input: string | Buffer): string {
  return Buffer.from(input).toString("base64url");
}

/** node signs ECDSA as DER (SEQUENCE of two INTEGERs); JOSE wants raw r‖s. */
function derToJose(der: Buffer): Buffer {
  if (der[0] !== 0x30) throw new Error("unexpected signature encoding (not DER SEQUENCE)");
  // P-256 signatures are ~68–72 bytes, so DER lengths stay single-byte.
  let offset = 2;
  const readInt = (): Buffer => {
    const tag = der[offset];
    const len = der[offset + 1];
    if (tag !== 0x02 || len === undefined) {
      throw new Error("unexpected signature encoding (not two DER INTEGERs)");
    }
    const value = der.subarray(offset + 2, offset + 2 + len);
    offset += 2 + len;
    const pad = Buffer.alloc(32 - Math.min(value.length, 32));
    return Buffer.concat([pad, value.subarray(Math.max(0, value.length - 32))]);
  };
  const r = readInt();
  const s = readInt();
  return Buffer.concat([r, s]);
}

function signJwt(pem: string): string {
  const iat = Math.floor(Date.now() / 1000);
  const exp = iat + 20 * 60; // ASC accepts ≤ 20 min
  const header = base64url(JSON.stringify({ alg: "ES256", kid: KEY_ID, typ: "JWT" }));
  const payload = base64url(
    JSON.stringify({ iss: ISSUER_ID, iat, exp, aud: "appstoreconnect-v1" }),
  );
  const signingInput = `${header}.${payload}`;
  const der = createSign("SHA256").update(signingInput).sign(pem);
  return `${signingInput}.${derToJose(der).toString("base64url")}`;
}

function previousMonth(now = new Date()): string {
  const d = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - 1, 1));
  return `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, "0")}`;
}

function monthArg(): string {
  const index = process.argv.indexOf("--month");
  const value = index !== -1 ? process.argv[index + 1] : undefined;
  if (value !== undefined && /^\d{4}-\d{2}$/.test(value)) return value;
  return previousMonth();
}

// ---------------------------------------------------------------------------
// Owner setup steps (the canonical copy lives in docs/marketing/reports.md)

function printSetupSteps(missing: string[]): void {
  console.log(
    [
      "ASC API credentials not set — export skipped (nothing fetched).",
      `Missing: ${missing.join(", ")}`,
      "",
      "Owner setup (one-time, ~10 minutes; full details in",
      "docs/marketing/reports.md):",
      "",
      "  1. Sign in to App Store Connect → Users and Access →",
      "     Integrations → App Store Connect API → generate a key with",
      "     a read-capable role (start least-privileged; add the",
      "     Finance role only if the Sales Reports endpoint rejects it).",
      "  2. Download the .p8 ONCE and store it at ~/.private_keys/",
      "     (outside both repos), e.g.",
      "     ~/.private_keys/AuthKey_<KEYID>.p8",
      "  3. Copy the Key ID and Issuer ID from the same page, and the",
      "     vendor number from Agreements, Tax, and Banking →",
      "     Payments and Financial Reports.",
      "  4. Put them in .env.local at this repo's root (git-ignored):",
      "",
      "     ASC_KEY_ID=<key id>",
      "     ASC_ISSUER_ID=<issuer id>",
      "     ASC_KEY_PATH=<absolute path to the .p8>",
      "     ASC_VENDOR_NUMBER=<vendor number>",
      "",
      "  5. Re-run: npm run apple:asc-export",
      "",
      "Never commit .env.local and never copy the .p8 into either repo",
      "or paste it into chat — agents never read or print credentials.",
    ].join("\n"),
  );
}

function missingKeys(): string[] {
  const missing: string[] = [];
  if (!KEY_ID) missing.push("ASC_KEY_ID");
  if (!ISSUER_ID) missing.push("ASC_ISSUER_ID");
  if (!KEY_PATH) missing.push("ASC_KEY_PATH");
  if (!VENDOR_NUMBER) missing.push("ASC_VENDOR_NUMBER");
  return missing;
}

// ---------------------------------------------------------------------------
// TSV parsing

const MONTHLY_SALES_HEADER = [
  "Apple Identifier",
  "SKU",
  "Title",
  "Genre (All)",
  "Genre (Games)",
  "Product Type Identifier",
  "License Type",
  "Apple Country or Region",
  "Vendor Offer Code",
  "Units",
  "Developer Proceeds",
  "Customer Price",
  "Customer Currency",
];

interface ProceedRow {
  currency: string;
  amount: number;
  units: number;
}

/** The unlock is a non-consumable IAP: product types like 1T/2T/7T (one-time
 * IAP), 1F (free subscriptions), 1U (paid subscriptions). Pure app rows are
 * 1/2/7 (iPhone/iPad/universal); 3/9 updates carry no proceeds. */
function isIapRow(type: string): boolean {
  return /[TFU]$/.test(type);
}

function parseSalesTsv(tsv: string): { appUnits: number; iap: ProceedRow[] } {
  const lines = tsv.split(/\r?\n/).filter((line) => line.trim().length > 0);
  const header = lines[0]?.split("\t") ?? [];
  const column = (name: string): number => header.indexOf(name);
  const idxType = column("Product Type Identifier");
  const idxUnits = column("Units");
  const idxProceeds = column("Developer Proceeds");
  const idxCurrency = column("Customer Currency");
  if (idxType === -1 || idxUnits === -1 || idxProceeds === -1 || idxCurrency === -1) {
    throw new Error(
      `unexpected SALES report header: ${JSON.stringify(header)} — expected columns of ${JSON.stringify(MONTHLY_SALES_HEADER)}`,
    );
  }

  let appUnits = 0;
  const byCurrency = new Map<string, ProceedRow>();
  for (const line of lines.slice(1)) {
    const cells = line.split("\t");
    const type = cells[idxType]?.trim() ?? "";
    const units = Number(cells[idxUnits] ?? 0) || 0;
    const proceeds = Number(cells[idxProceeds] ?? 0) || 0;
    const currency = cells[idxCurrency]?.trim() ?? "";
    if (isIapRow(type)) {
      const row = byCurrency.get(currency) ?? { currency, amount: 0, units: 0 };
      row.amount += proceeds;
      row.units += units;
      byCurrency.set(currency, row);
    } else {
      appUnits += units;
    }
  }
  return { appUnits, iap: [...byCurrency.values()] };
}

// ---------------------------------------------------------------------------
// Main

async function main(): Promise<void> {
  const missing = missingKeys();
  if (missing.length > 0) {
    printSetupSteps(missing);
    return; // exit 0, not an error
  }

  const month = monthArg();
  const keyPath = KEY_PATH ?? "";
  if (!fs.existsSync(keyPath)) {
    throw new Error(`.p8 key not found at ${keyPath} — fix ASC_KEY_PATH or re-run setup (docs/marketing/reports.md)`);
  }
  const pem = fs.readFileSync(keyPath, "utf8");
  const token = signJwt(pem);

  const params = new URLSearchParams({
    "filter[frequency]": "MONTHLY",
    "filter[reportType]": "SALES",
    "filter[reportSubType]": "SUMMARY",
    "filter[platform]": "IOS",
    "filter[version]": "1_0",
    "filter[vendorNumber]": VENDOR_NUMBER ?? "",
    "filter[reportDate]": month,
  });
  const response = await fetch(`${SALES_REPORTS_URL}?${params}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (response.status === 404) {
    console.error(`The monthly SALES report for ${month} is not published yet — Apple posts it ~6 days after month end. Try --month or wait a few days.`);
    process.exit(1);
  }
  if (!response.ok) {
    throw new Error(`salesReports request failed: HTTP ${response.status} — ${(await response.text()).replace(token, "***")}`);
  }
  const tsv = await response.text();

  const { appUnits, iap } = parseSalesTsv(tsv);
  const outDir = path.resolve(process.cwd(), "docs/marketing/data/apple");
  fs.mkdirSync(outDir, { recursive: true });
  const outFile = path.join(outDir, `asc-sales-${month}.json`);
  const payload = {
    generatedAt: new Date().toISOString(),
    source: "App Store Connect API v1 /salesReports (MONTHLY SALES SUMMARY, IOS) — read-only export",
    month,
    appUnits,
    iap: {
      // the one-time unlock is the only IAP; every row here is unlock revenue
      units: iap.reduce((sum, row) => sum + row.units, 0),
      proceeds: iap.map((row) => ({ currency: row.currency, amount: Math.round(row.amount * 100) / 100, units: row.units })),
    },
  };
  fs.writeFileSync(outFile, `${JSON.stringify(payload, null, 2)}\n`, "utf8");
  console.log(`Wrote ${outFile}`);
  console.log(`month ${month}: app units ${appUnits}; IAP units ${payload.iap.units}; proceeds ${JSON.stringify(payload.iap.proceeds)}`);
}

main().catch((error: unknown) => {
  console.error("apple:asc-export failed:", error instanceof Error ? error.message : error);
  process.exit(1);
});
