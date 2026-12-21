import { buildCostReport, IntakeLineInput } from "@/app/actions/action";
import { describe, expect, it } from "vitest";


const LINES: IntakeLineInput[] = [
  {
    id: "line-support",
    label: "Support bot",
    model: "openai_flagship",
    requestsPerMonth: 40_000,
    avgInputTokens: 2_500,
    avgOutputTokens: 400,
    task: "chat",
    quality: "standard",
    repeatedPrefixShare: 0.7,
    batchableShare: 0,
  },
  {
    id: "line-tagger",
    label: "Nightly ticket tagger",
    model: "openai_flagship",
    requestsPerMonth: 200_000,
    avgInputTokens: 600,
    avgOutputTokens: 50,
    task: "classification",
    quality: "cheapest_that_works",
    repeatedPrefixShare: 0.2,
    batchableShare: 1,
  },
];

describe("cost engine — non-double-counting invariant", () => {
  it("proves levers are not double-counted (deltas sum to baseline - finalCost and stay bounded)", async () => {
    const report = await buildCostReport(LINES, 0.2);

    for (const line of report.lines) {
      expect(line.baselineCost).not.toBeNull();
      expect(line.finalCost).not.toBeNull();

      const baseline = line.baselineCost!;
      const finalCost = line.finalCost!;
      const sumDeltas =
        line.deltaDowngrade +
        line.deltaRouting +
        line.deltaCaching +
        line.deltaBatch +
        line.deltaCommitted;

      expect(sumDeltas).toBeCloseTo(baseline - finalCost, 6);
      expect(line.totalSavings).toBeCloseTo(sumDeltas, 6);
      expect(finalCost).toBeGreaterThanOrEqual(0);
      expect(finalCost).toBeLessThanOrEqual(baseline);
    }

    const reportSumDeltas =
      report.leverTotals.downgrade +
      report.leverTotals.routing +
      report.leverTotals.caching +
      report.leverTotals.batch +
      report.leverTotals.committed;

    expect(reportSumDeltas).toBeCloseTo(report.headlines.monthlySavings, 6);
  });
});