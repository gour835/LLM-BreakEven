import { buildCostReport, IntakeLineInput } from "@/app/actions/action";
import { describe, expect, it } from "vitest";


const WORKLOAD_LINES: IntakeLineInput[] = [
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

describe("cost engine — baseline & aggregation", () => {
  it("computes baseline workload costs and aggregates multi-line report headlines", async () => {
    const report = await buildCostReport(WORKLOAD_LINES, 0.2);

    expect(report.lines).toHaveLength(2);
    expect(report.headlines.currentMonthlySpend).toBeGreaterThan(0);
    expect(report.headlines.optimisedMonthlySpend).toBeLessThan(
      report.headlines.currentMonthlySpend
    );
    expect(report.headlines.monthlySavings).toBeCloseTo(
      report.headlines.currentMonthlySpend - report.headlines.optimisedMonthlySpend,
      6
    );
    expect(report.headlines.annualSavings).toBeCloseTo(
      report.headlines.monthlySavings * 12,
      6
    );
  });
});