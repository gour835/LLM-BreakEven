# TESTS.md

**Last Verified:** December 21, 2026 (Vitest v5.1.2)

## Cost Engine Tests (Vitest)

| File | What It Covers | How to Run | Status (2026-12-21) |
| --- | --- | --- | --- |
| `tests/cost-engine/baseline-report.test.ts` | Computes baseline workload costs for multi-line inputs (support bot + nightly ticket tagger) and verifies headline spend, monthly savings, and annual savings aggregation. | `pnpm vitest run tests/cost-engine/baseline-report.test.ts` | Passed (1/1) |
| `tests/cost-engine/no-double-counting.test.ts` | Proves optimization levers are not double-counted: per-line deltas (`downgrade`, `routing`, `caching`, `batch`, `committed`) sum to `baselineCost - finalCost`, stay bounded in `[0, baselineCost]`, and match `headlines.monthlySavings`. | `pnpm vitest run tests/cost-engine/no-double-counting.test.ts` | Passed (1/1) |
| `tests/cost-engine/batch-lever.test.ts` | Confirms batch discounts apply only when `batchableShare > 0` and remain bounded by remaining post-prior-lever spend. | `pnpm vitest run tests/cost-engine/batch-lever.test.ts` | Passed (1/1) |
| `tests/cost-engine/committed-discount.test.ts` | Verifies `committedDiscountRate` overrides (including `0%` commitment giving `0` committed delta and higher rates reducing optimised spend). | `pnpm vitest run tests/cost-engine/committed-discount.test.ts` | Passed (1/1) |
| `tests/cost-engine/unknown-model.test.ts` | Checks unmapped/unknown models safely return `null` line costs without `NaN` or breaking multi-line report aggregation. | `pnpm vitest run tests/cost-engine/unknown-model.test.ts` | Passed (1/1) |
| `tests/cost-engine/clamping-and-nulls.test.ts` | Verifies out-of-range share values clamp safely and `null` request/token counts default to `0` with the missing-data assumption note. | `pnpm vitest run tests/cost-engine/clamping-and-nulls.test.ts` | Not yet run |

## LLM Output & Extraction Scripts (Live DB + Model)

| File | What It Covers | How to Run | Status (2026-12-21) |
| --- | --- | --- | --- |
| `src/app/scripts/eval-extract-workload.ts` | Runs `extractWorkload` against real prompts (support bot + nightly tagger, daily RAG + weekly eval, ambiguous input, empty/guard case), persists runs, prints full responses, and reports success rate. | `pnpm tsx src/app/scripts/eval-extract-workload.ts` | 3/4 (75.0% — `empty-input-guard` returned expected `too_long` rejection) |
| `src/app/scripts/eval-llm-output.ts` | Validates LLM output guardrails on live runs: prompt-injection resistance, `[0, 1]` bounds on `repeatedPrefixShare` and `batchableShare`, weekly-to-monthly conversion, and multi-workload splitting. | `pnpm tsx src/app/scripts/eval-llm-output.ts` | 2/2 (100.0%) |

## Running the Full Cost Engine Test Suite

Run all Vitest tests under the cost-engine directory:

```bash
pnpm vitest run tests/cost-engine