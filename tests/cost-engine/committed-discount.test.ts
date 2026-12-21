import { buildCostReport, IntakeLineInput } from "@/app/actions/action";
import { describe, expect, it } from "vitest";

const LINE: IntakeLineInput = {
  id: "line-support",
  label: "Support bot",
  model: "google_mid",
  requestsPerMonth: 40_000,
  avgInputTokens: 2_500,
  avgOutputTokens: 400,
  task: "chat",
  quality: "standard",
  repeatedPrefixShare: 0.7,
  batchableShare: 0,
};

describe("cost engine — committed discount", () => {
  it("respects committedDiscountRate overrides including 0% commitment", async () => {
    const zeroCommit = await buildCostReport([LINE], 0);
    const highCommit = await buildCostReport([LINE], 0.35);

    expect(zeroCommit.leverTotals.committed).toBe(0);
    expect(highCommit.leverTotals.committed).toBeGreaterThan(0);
    expect(highCommit.headlines.optimisedMonthlySpend).toBeLessThan(
      zeroCommit.headlines.optimisedMonthlySpend
    );
  });
});