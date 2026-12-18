import { getRatesFromCatalog, getTopModelOptions, ModelOption, pickDowngradeModelDynamic, pickRoutingSmallModelDynamic } from "@/lib/llm/model-catalog";


export type LineCostBreakdown = {
  intakeLineId?: string;
  label: string;
  baselineCost: number | null;
  deltaDowngrade: number;
  deltaRouting: number;
  deltaCaching: number;
  deltaBatch: number;
  deltaCommitted: number;
  downgradeModel?: string;
  smallRoutingModel?: string;
  topOptions: ModelOption[];
  finalCost: number | null;
  totalSavings: number | null;
  assumptions: string[];
};

export function calculateLineCost(
  line: {
    id?: string;
    label: string;
    model: string;
    requestsPerMonth: number | null;
    avgInputTokens: number | null;
    avgOutputTokens: number | null;
    task: string | null;
    quality: string | null;
    repeatedPrefixShare: number | null;
    batchableShare: number | null;
  },
  ctx?: {
    committedDiscountRate?: number; // default 0.20
  }
): LineCostBreakdown {
  const assumptions: string[] = [];
  const reqs = line.requestsPerMonth ?? 0;
  const inTok = line.avgInputTokens ?? 0;
  const outTok = line.avgOutputTokens ?? 0;

  if (line.requestsPerMonth == null || line.avgInputTokens == null || line.avgOutputTokens == null) {
    assumptions.push("Missing token or request count; defaulted null fields to 0.");
  }

  const baseRates = getRatesFromCatalog(line.model);
  if (!baseRates) {
    return {
      intakeLineId: line.id,
      label: line.label,
      baselineCost: null,
      deltaDowngrade: 0,
      deltaRouting: 0,
      deltaCaching: 0,
      deltaBatch: 0,
      deltaCommitted: 0,
      topOptions: [],
      finalCost: null,
      totalSavings: null,
      assumptions: ["Model pricing unavailable or unmapped ('unknown')."],
    };
  }


  const inputMTok = (reqs * inTok) / 1_000_000;
  const outputMTok = (reqs * outTok) / 1_000_000;

  const calcCost = (
    inM: number,
    outM: number,
    rates: { inputPerMTok: number; outputPerMTok: number }
  ) => inM * rates.inputPerMTok + outM * rates.outputPerMTok;

  const baselineCost = calcCost(inputMTok, outputMTok, baseRates);

  const topOptions = getTopModelOptions(
    {
      model: line.model,
      quality: line.quality,
      requestsPerMonth: reqs,
      avgInputTokens: inTok,
      avgOutputTokens: outTok,
    },
    baselineCost,
    3,
  );
  //  Downgrade
  let activeModel = line.model;
  let activeRates = baseRates;
  let deltaDowngrade = 0;
  let downgradeModel = '';


  const downgradeTarget = pickDowngradeModelDynamic(line);
  if (downgradeTarget && downgradeTarget !== line.model) {
    const downRates = getRatesFromCatalog(downgradeTarget);
    if (downRates) {
      const afterDown = calcCost(inputMTok, outputMTok, downRates);
      if (afterDown < baselineCost) {
        deltaDowngrade = baselineCost - afterDown;
        activeModel = downgradeTarget;
        activeRates = downRates;
        assumptions.push(`Downgraded from ${line.model} to ${downgradeTarget}.`);
        downgradeModel = downgradeTarget;
      }
    }
  }

  let currentCost = Math.max(0, baselineCost - deltaDowngrade);
  let activeInputMTok = inputMTok;
  const activeOutputMTok = outputMTok;

  // Routing 
  let deltaRouting = 0;
  let smallRoutingModel = '';
  const routePlan = pickRoutingSmallModelDynamic({ ...line, model: activeModel });
  if (routePlan && routePlan.easyShare > 0) {
    const smallRates = getRatesFromCatalog(routePlan.smallModel);
    if (smallRates) {
      const share = Math.min(1, Math.max(0, routePlan.easyShare));
      const routedIn = activeInputMTok * share;
      const routedOut = activeOutputMTok * share;
      const beforeRoutePart = calcCost(routedIn, routedOut, activeRates);
      const afterRoutePart = calcCost(routedIn, routedOut, smallRates);
      deltaRouting = Math.max(0, beforeRoutePart - afterRoutePart);
      currentCost = Math.max(0, currentCost - deltaRouting);
      activeInputMTok = activeInputMTok * (1 - share);
      assumptions.push(`Routed ${(share * 100).toFixed(0)}% easy share to ${routePlan.smallModel}.`);
      smallRoutingModel = routePlan.smallModel
    }
  }

  // 3. Prompt Caching (on remaining input tokens using active model's cache price)
  let deltaCaching = 0;
  const prefixShare = Math.min(1, Math.max(0, line.repeatedPrefixShare ?? 0));
  if (prefixShare > 0 && activeRates.cachedInputPerMTok != null) {
    const cachedMTok = activeInputMTok * prefixShare;
    const perTokenSavings = Math.max(0, activeRates.inputPerMTok - activeRates.cachedInputPerMTok);
    deltaCaching = cachedMTok * perTokenSavings;
    currentCost = Math.max(0, currentCost - deltaCaching);
  }

  // 4. Batch Pricing (on remaining cost)
  let deltaBatch = 0;
  const batchShare = Math.min(1, Math.max(0, line.batchableShare ?? 0));
  const batchDiscount = activeRates.batchDiscount ?? 0;
  if (batchShare > 0 && batchDiscount > 0) {
    deltaBatch = currentCost * batchShare * batchDiscount;
    currentCost = Math.max(0, currentCost - deltaBatch);
  }

  // 5. Committed Capacity (flat 20% off remaining cost by default)
  const commitRate = ctx?.committedDiscountRate ?? 0.2;
  const deltaCommitted = currentCost * commitRate;
  const finalCost = Math.max(0, currentCost - deltaCommitted);

  return {
    intakeLineId: line.id,
    label: line.label,
    baselineCost,
    deltaDowngrade,
    deltaRouting,
    deltaCaching,
    deltaBatch,
    deltaCommitted,
    downgradeModel,
    smallRoutingModel,
    topOptions,
    finalCost,
    totalSavings: Math.max(0, baselineCost - finalCost),
    assumptions,
  };
}