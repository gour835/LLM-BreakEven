import { buildCostReport, IntakeLineInput } from "@/app/actions/action";
import { calculateLineCost } from "@/app/actions/ai-math";
import { describe, expect, it } from "vitest";


const UNKNOWN_LINE: IntakeLineInput = {
  id: "line-unknown",
  label: "Mystery model",
  model: "unknown",
  requestsPerMonth: 10_000,
  avgInputTokens: 1_000,
  avgOutputTokens: 200,
  task: "chat",
  quality: null,
  repeatedPrefixShare: null,
  batchableShare: null,
};

const KNOWN_LINE: IntakeLineInput = {
  id: "line-support",
  label: "Support bot",
  model: "google_small",
  requestsPerMonth: 40_000,
  avgInputTokens: 2_500,
  avgOutputTokens: 400,
  task: "chat",
  quality: "standard",
  repeatedPrefixShare: 0.7,
  batchableShare: 0,
};

describe("cost engine — unknown model fallback", () => {
  it("handles unmapped/unknown models safely without NaN or crashing aggregation", async () => {
    const single = calculateLineCost(UNKNOWN_LINE);
    expect(single.baselineCost).toBeNull();
    expect(single.finalCost).toBeNull();
    expect(single.totalSavings).toBeNull();
    expect(single.deltaCommitted).toBe(0);

    const report = await buildCostReport([UNKNOWN_LINE, KNOWN_LINE], 0.2);
    expect(Number.isNaN(report.headlines.currentMonthlySpend)).toBe(false);
    expect(Number.isNaN(report.headlines.optimisedMonthlySpend)).toBe(false);
    expect(report.headlines.currentMonthlySpend).toBe(
      report.lines[1].baselineCost
    );
  });
});