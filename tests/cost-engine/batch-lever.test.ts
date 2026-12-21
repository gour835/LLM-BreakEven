import { IntakeLineInput } from "@/app/actions/action";
import { calculateLineCost } from "@/app/actions/ai-math";
import { describe, expect, it } from "vitest";


const BASE_LINE: IntakeLineInput = {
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
};

describe("cost engine — batching lever", () => {
  it("applies batch discounts only to batchable share on post-prior-lever spend", () => {
    const nonBatchable = calculateLineCost(
      { ...BASE_LINE, batchableShare: 0 },
      { committedDiscountRate: 0 }
    );
    const fullBatchable = calculateLineCost(
      { ...BASE_LINE, batchableShare: 1 },
      { committedDiscountRate: 0 }
    );

    expect(nonBatchable.deltaBatch).toBe(0);
    expect(fullBatchable.deltaBatch).toBeGreaterThanOrEqual(0);

    const remainingBeforeBatch =
      (fullBatchable.baselineCost ?? 0) -
      fullBatchable.deltaDowngrade -
      fullBatchable.deltaRouting -
      fullBatchable.deltaCaching;

    expect(fullBatchable.deltaBatch).toBeLessThanOrEqual(remainingBeforeBatch);
  });
});