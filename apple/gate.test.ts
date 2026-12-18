import {
  breakevenCpi,
  buildDraft,
  gateStatus,
  netRevenue,
  observedUnlockRate,
} from "./gate";

describe("netRevenue", () => {
  it("applies the 30% Apple cut", () => {
    expect(netRevenue(12.99, 0.7)).toBe(9.09);
  });
  it("applies the 15% Small Business Program cut", () => {
    expect(netRevenue(12.99, 0.85)).toBe(11.04);
  });
});

describe("breakevenCpi", () => {
  it("matches the worked example: $12.99, u = 15% → CPI ≤ $1.36", () => {
    expect(breakevenCpi(netRevenue(12.99, 0.7), 0.15)).toBe(1.36);
  });
  it("scales linearly with the unlock rate", () => {
    expect(breakevenCpi(9.09, 0.3)).toBe(2.73);
  });
});

describe("observedUnlockRate", () => {
  it("divides IAP units by cohort installs", () => {
    expect(observedUnlockRate(15, 100)).toBe(0.15);
  });
  it("returns null when there are no installs", () => {
    expect(observedUnlockRate(15, 0)).toBeNull();
  });
});

describe("gateStatus", () => {
  it("kills a losing cohort (unlock revenue < ASA spend)", () => {
    expect(gateStatus(5, 30)).toBe("kill");
  });
  it("scales when unlock revenue covers ASA spend", () => {
    expect(gateStatus(30, 30)).toBe("scale");
  });
  it("scales when unlock revenue exceeds ASA spend", () => {
    expect(gateStatus(31, 30)).toBe("scale");
  });
});

describe("buildDraft", () => {
  it("states the breakeven line and the gate in plain numbers", () => {
    const draft = buildDraft({
      price: 12.99,
      smallBusiness: false,
      unlockRate: 0.15,
      installs: 120,
      asaSpend: 34.1,
      iapUnits: 9,
      unlockRevenue: 18.2,
    });
    expect(draft).toContain("breakeven CPI at u = 15.0%: $1.36");
    expect(draft).toContain("actual CPI $0.28");
    expect(draft).toContain("unlock revenue $18.2 vs ASA spend $34.1 → kill");
  });

  it("kills the cohort when spend outpaces unlock revenue", () => {
    const draft = buildDraft({
      price: 12.99,
      smallBusiness: false,
      unlockRate: 0.05,
      installs: 500,
      asaSpend: 100,
      iapUnits: 4,
      unlockRevenue: 8.7,
    });
    expect(draft).toContain("→ kill");
    expect(draft).toContain("cut spend");
  });

  it("degrades gracefully when reports are missing", () => {
    const draft = buildDraft({
      price: 12.99,
      smallBusiness: true,
      unlockRate: null,
      installs: null,
      asaSpend: null,
      iapUnits: null,
      unlockRevenue: null,
    });
    expect(draft).toContain("no u (pass --u or export both reports)");
    expect(draft).not.toContain("gate:");
  });
});
