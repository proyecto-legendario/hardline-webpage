import * as fs from "node:fs";
import * as path from "node:path";

// The retired D13 unlock-revenue model is retained for historical analysis:
//
//   net revenue        = unlock price × 0.7 (30% Apple cut)
//                        or × 0.85 (15% under the Small Business Program)
//   breakeven CPI      = net × u          (u = install → unlock conversion)
//   coverage           = unlock revenue vs ASA spend for the same cohort

export type AppleCut = 0.7 | 0.85;

export function round2(n: number): number {
  return Math.round(n * 100) / 100;
}

export function netRevenue(price: number, cut: AppleCut): number {
  return round2(price * cut);
}

export function breakevenCpi(net: number, unlockRate: number): number {
  return round2(net * unlockRate);
}

/** Measured u for a cohort: IAP units / installs. Null when installs are 0. */
export function observedUnlockRate(
  iapUnits: number,
  installs: number,
): number | null {
  return installs > 0 ? iapUnits / installs : null;
}

export type GateStatus = "covered" | "shortfall";

/** Historical comparison of unlock proceeds and spend for a matching cohort. */
export function gateStatus(
  unlockRevenue: number,
  asaSpend: number,
): GateStatus {
  return unlockRevenue >= asaSpend ? "covered" : "shortfall";
}

export interface DraftInput {
  /** Owner-set unlock price in USD (App Store Connect). */
  price: number;
  /** true = App Store Small Business Program (15% cut). */
  smallBusiness: boolean;
  /** u: owner estimate (CLI --u) or measured (IAP units / installs). */
  unlockRate: number | null;
  /** Cohort installs from the ASA export. */
  installs: number | null;
  /** ASA spend from the asa-*.json export. */
  asaSpend: number | null;
  /** IAP units from the asc-sales-*.json export. */
  iapUnits: number | null;
  /** Unlock proceeds in USD; null when the sales report has no USD rows. */
  unlockRevenue: number | null;
}

export function buildDraft(input: DraftInput): string {
  const cut: AppleCut = input.smallBusiness ? 0.85 : 0.7;
  const cutLabel = input.smallBusiness
    ? "Small Business Program 15%"
    : "Apple cut 30%";
  const lines: string[] = [];
  lines.push("Historical unlock model — breakeven CPI = net × u");
  lines.push(`unlock price: $${round2(input.price)} → net $${netRevenue(input.price, cut)} (${cutLabel})`);
  if (input.unlockRate === null) {
    lines.push("breakeven CPI: unknown — no u (pass --u or provide both historical report paths)");
  } else {
    lines.push(`breakeven CPI at u = ${(input.unlockRate * 100).toFixed(1)}%: $${breakevenCpi(netRevenue(input.price, cut), input.unlockRate)}`);
  }
  if (input.asaSpend === null || input.installs === null || input.installs === 0) {
    lines.push("ASA cohort: no spend/install data (run npm run apple:asa-export)");
  } else {
    lines.push(
      `ASA cohort: $${round2(input.asaSpend)} spend over ${input.installs} installs → actual CPI $${round2(input.asaSpend / input.installs)}`,
    );
  }
  if (input.iapUnits === null) {
    lines.push("IAP units: no data (run npm run apple:asc-export)");
  } else {
    lines.push(`IAP units: ${input.iapUnits}`);
  }
  const measured =
    input.unlockRate === null && input.iapUnits !== null && input.installs !== null
      ? observedUnlockRate(input.iapUnits, input.installs)
      : null;
  if (measured !== null) {
    lines.push(`measured u: ${(measured * 100).toFixed(1)}%`);
  }
  if (input.unlockRevenue === null) {
    lines.push("unlock revenue: no USD proceeds in the ASC export");
  }
  if (input.unlockRevenue !== null && input.asaSpend !== null) {
    lines.push(
      `historical coverage: unlock revenue $${round2(input.unlockRevenue)} vs ASA spend $${round2(input.asaSpend)} → ${gateStatus(input.unlockRevenue, input.asaSpend)}`,
    );
  } else if (input.unlockRevenue !== null) {
    lines.push(`unlock revenue: $${round2(input.unlockRevenue)} — missing ASA spend for the comparison`);
  }
  return lines.join("\n");
}

export function buildFreeReleaseReport(
  asa: { spend: number; installs: number } | null,
): string {
  const heading = "Hardline free release. Apple Ads reporting only.";
  if (asa === null) {
    return `${heading}\nNo Apple Ads export found. Run npm run apple:asa-export if reporting access is available.`;
  }
  const lines = [
    heading,
    "Totals cover all campaigns in the export.",
    `Reported spend: ${round2(asa.spend)} (account currency)`,
    `Reported installs: ${asa.installs}`,
    asa.installs > 0
      ? `Reported cost per install: ${round2(asa.spend / asa.installs)} (account currency)`
      : "Reported cost per install: unavailable with zero installs",
  ];
  return lines.join("\n");
}

// ---------------------------------------------------------------------------
// CLI

function argValue(flag: string): string | undefined {
  const index = process.argv.indexOf(flag);
  if (index === -1) return undefined;
  const value = process.argv[index + 1];
  if (value === undefined || value.startsWith("--")) {
    throw new Error(`Missing value for ${flag}`);
  }
  return value;
}

function hasFlag(flag: string): boolean {
  return process.argv.includes(flag);
}

interface GateFiles {
  asa: { spend: number; installs: number } | null;
  asc: { units: number; usdProceeds: number | null; currencies: string[] } | null;
}

function readGateFiles(asaFile: string | undefined, ascFile: string | undefined): GateFiles {
  return { asa: asaFile ? readAsa(asaFile) : null, asc: ascFile ? readAsc(ascFile) : null };
}

function latestMatch(dir: string, pattern: RegExp): string | null {
  if (!fs.existsSync(dir)) return null;
  const names = fs.readdirSync(dir).filter((name) => pattern.test(name)).sort().reverse();
  return names[0] !== undefined ? `${dir}/${names[0]}` : null;
}

interface JsonRecord {
  [key: string]: JsonValue;
}
type JsonValue = string | number | boolean | null | JsonValue[] | JsonRecord;

function isRecord(value: unknown): value is JsonRecord {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function num(value: JsonValue | undefined): number {
  const n = typeof value === "string" ? Number(value) : value;
  return typeof n === "number" && Number.isFinite(n) ? n : 0;
}

function readAsa(path: string): { spend: number; installs: number } {
  const parsed: unknown = JSON.parse(fs.readFileSync(path, "utf8"));
  let spend = 0;
  let installs = 0;
  if (isRecord(parsed) && Array.isArray(parsed["dailyCampaignReport"])) {
    for (const row of parsed["dailyCampaignReport"]) {
      if (isRecord(row)) {
        spend += num(row["spend"]);
        installs += num(row["installs"]);
      }
    }
  }
  return { spend, installs };
}

function readAsc(path: string): { units: number; usdProceeds: number | null; currencies: string[] } {
  const parsed: unknown = JSON.parse(fs.readFileSync(path, "utf8"));
  const currencies: string[] = [];
  let units = 0;
  let usdProceeds: number | null = null;
  if (isRecord(parsed) && isRecord(parsed["iap"]) && Array.isArray(parsed["iap"]["proceeds"])) {
    for (const row of parsed["iap"]["proceeds"]) {
      if (isRecord(row) && typeof row["currency"] === "string") {
        currencies.push(row["currency"]);
        units += num(row["units"]);
        if (row["currency"] === "USD") usdProceeds = num(row["amount"]);
      }
    }
  }
  return { units, usdProceeds, currencies };
}

async function cli(): Promise<void> {
  const dataDir = path.resolve(process.cwd(), "docs/marketing/data/apple");
  if (!hasFlag("--historical")) {
    const asaFile = latestMatch(dataDir, /^asa-\d{4}-\d{2}-\d{2}\.json$/);
    console.log(buildFreeReleaseReport(asaFile === null ? null : readAsa(asaFile)));
    if (asaFile !== null) console.log(`Source: ${path.relative(process.cwd(), asaFile)}`);
    return;
  }

  // The retired offer was proposed at $9.99.
  const price = Number(argValue("--price") ?? 9.99);
  const smallBusiness = hasFlag("--small-business");
  const flagU = argValue("--u");

  const asaFile = argValue("--asa-report");
  const ascFile = argValue("--asc-report");
  const files = readGateFiles(asaFile, ascFile);
  if (files.asa !== null && files.asc !== null) {
    console.log("Historical comparison assumes matching app, reporting windows, and USD spend. Verify those inputs before interpreting the totals.");
  }

  const installs = files.asa?.installs ?? null;
  const iapUnits = files.asc?.units ?? null;
  const unlockRate =
    flagU !== undefined && Number.isFinite(Number(flagU))
      ? Number(flagU)
      : installs !== null && iapUnits !== null
        ? observedUnlockRate(iapUnits, installs)
        : null;

  console.log(
    buildDraft({
      price: Number.isFinite(price) ? price : 9.99,
      smallBusiness,
      unlockRate,
      installs,
      asaSpend: files.asa?.spend ?? null,
      iapUnits,
      unlockRevenue: files.asc?.usdProceeds ?? null,
    }),
  );
  if (files.asc !== null && files.asc.usdProceeds === null) {
    console.log(`note: ASC proceeds are in ${files.asc.currencies.join(", ") || "no currency rows"} — no USD proceeds available for comparison`);
  }
}

if (require.main === module) {
  cli().catch((error: unknown) => {
    console.error("apple:gate failed:", error instanceof Error ? error.message : error);
    process.exit(1);
  });
}
