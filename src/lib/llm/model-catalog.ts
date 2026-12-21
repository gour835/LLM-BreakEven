export type ModelTier = "flagship" | "mid" | "small" | "unknown";

export type SupportedModel =
    | "openai_flagship"
    | "openai_mid"
    | "openai_small"
    | "anthropic_flagship"
    | "anthropic_mid"
    | "anthropic_small"
    | "google_flagship"
    | "google_mid"
    | "google_small"
    | "mistral_flagship"
    | "mistral_mid"
    | "mistral_small"
    | "deepseek_flagship"
    | "deepseek_small"
    | "llama_groq_flagship"
    | "llama_groq_mid"
    | "llama_groq_small"
    | "unknown";

export const TASKS = [
    "chat",
    "classification_extraction",
    "summarisation",
    "code_generation",
    "rag_qa",
    "agentic",
    "unknown",
] as const;

export const QUALITY = [
    "must_stay_frontier",
    "good_enough",
    "cheapest_that_works",
] as const;

export type TaskType = (typeof TASKS)[number];
export type QualityTierReq = (typeof QUALITY)[number];

export type ModelMeta = {
    provider: string;
    tier: ModelTier;
    modelId: string | null;
};

export type ModelRates = {
    inputPerMTok: number;
    outputPerMTok: number;
    cachedInputPerMTok?: number | null;
    batchDiscount?: number; // e.g. 0.5 for 50% off
};

export type PickingTypes = {
    model: string;
    task: string | null;
    quality: string | null
}

export type ModelOption = {
    modelKey: SupportedModel;
    provider: string;
    modelId: string;
    tier: Exclude<ModelTier, "unknown">;
    estimatedCost: number;
    savingsVsBaseline: number;
    tradeOff: string;
};

const TIER_RANK: Record<ModelTier, number> = {
    unknown: 0,
    small: 1,
    mid: 2,
    flagship: 3,
};

export const MODEL_METADATA = {
    openai_flagship: { provider: "OpenAI", tier: "flagship", modelId: "gpt-6.3-astra" },
    openai_mid: { provider: "OpenAI", tier: "mid", modelId: "gpt-6.2-sol" },
    openai_small: { provider: "OpenAI", tier: "small", modelId: "gpt-6-luna" },
    anthropic_flagship: { provider: "Anthropic", tier: "flagship", modelId: "claude-opus-5-5" },
    anthropic_mid: { provider: "Anthropic", tier: "mid", modelId: "claude-sonnet-5-5" },
    anthropic_small: { provider: "Anthropic", tier: "small", modelId: "claude-haiku-5-5" },
    google_flagship: { provider: "Google", tier: "flagship", modelId: "gemini-3.1-pro-preview" },
    google_mid: { provider: "Google", tier: "mid", modelId: "gemini-3-flash-preview" },
    google_small: { provider: "Google", tier: "small", modelId: "gemini-3.1-flash-lite" },
    mistral_flagship: { provider: "Mistral", tier: "flagship", modelId: "mistral-large-4" },
    mistral_mid: { provider: "Mistral", tier: "mid", modelId: "mistral-medium-3-5" },
    mistral_small: { provider: "Mistral", tier: "small", modelId: "mistral-small-4" },
    deepseek_flagship: { provider: "DeepSeek", tier: "flagship", modelId: "deepseek-v4-pro" },
    deepseek_small: { provider: "DeepSeek", tier: "small", modelId: "deepseek-flash" },
    llama_groq_flagship: { provider: "Groq", tier: "flagship", modelId: "llama-3.3-70b-versatile" },
    llama_groq_mid: { provider: "Groq", tier: "mid", modelId: null },
    llama_groq_small: { provider: "Groq", tier: "small", modelId: "llama-3.1-8b-instant" },
    unknown: { provider: "Unknown", tier: "unknown", modelId: null },
} as const satisfies Record<SupportedModel, ModelMeta>;

// Fill USD per 1M tokens from your pricing snapshot/JSON
export const MODEL_RATES: Record<SupportedModel, ModelRates | null> = {
    openai_flagship: { inputPerMTok: 8.0, outputPerMTok: 40.0, cachedInputPerMTok: 0.4, batchDiscount: 0.5 },
    openai_mid: { inputPerMTok: 2.0, outputPerMTok: 10.0, cachedInputPerMTok: 0.1, batchDiscount: 0.5 },
    openai_small: { inputPerMTok: 0.1, outputPerMTok: 0.5, cachedInputPerMTok: 0.01, batchDiscount: 0.5 },
    anthropic_flagship: { inputPerMTok: 4.0, outputPerMTok: 20.0, cachedInputPerMTok: 0.2, batchDiscount: 0.5 },
    anthropic_mid: { inputPerMTok: 2.0, outputPerMTok: 10.0, cachedInputPerMTok: 0.1, batchDiscount: 0.5 },
    anthropic_small: { inputPerMTok: 0.1, outputPerMTok: 0.5, cachedInputPerMTok: 0.01, batchDiscount: 0.5 },
    google_flagship: { inputPerMTok: 3.6, outputPerMTok: 21.6, cachedInputPerMTok: 0.2, batchDiscount: 0 },
    google_mid: { inputPerMTok: 0.9, outputPerMTok: 5.4, cachedInputPerMTok: null, batchDiscount: 0 },
    google_small: { inputPerMTok: 0.45, outputPerMTok: 2.7, cachedInputPerMTok: null, batchDiscount: 0 },
    mistral_flagship: { inputPerMTok: 0.7, outputPerMTok: 2.1, cachedInputPerMTok: 0.07, batchDiscount: 0.5 },
    mistral_mid: { inputPerMTok: 1.5, outputPerMTok: 7.5, cachedInputPerMTok: null, batchDiscount: 0.5 },
    mistral_small: { inputPerMTok: 0.15, outputPerMTok: 0.6, cachedInputPerMTok: null, batchDiscount: 0.5 },
    deepseek_flagship: { inputPerMTok: 0.66, outputPerMTok: 1.98, cachedInputPerMTok: 0.022, batchDiscount: 0 },
    deepseek_small: { inputPerMTok: 0.15, outputPerMTok: 0.6, cachedInputPerMTok: 0.003, batchDiscount: 0 },
    llama_groq_flagship: null,
    llama_groq_mid: null,
    llama_groq_small: null,
    unknown: null,
};

function isSupportedModel(key: string): key is SupportedModel {
    return key in MODEL_METADATA;
}

const PROVIDER_TIER_INDEX = (
    Object.entries(MODEL_METADATA) as [SupportedModel, ModelMeta][]
).reduce((acc, [key, meta]) => {
    if (key === "unknown" || meta.modelId === null || MODEL_RATES[key] == null) {
        return acc;
    }
    acc[meta.provider] ??= {};
    acc[meta.provider][meta.tier] = key;
    return acc;
}, {} as Record<string, Partial<Record<ModelTier, SupportedModel>>>);

export function getRatesFromCatalog(modelKey: string): ModelRates | null {
    if (!isSupportedModel(modelKey)) return null;
    const meta = MODEL_METADATA[modelKey];
    if (modelKey === "unknown" || meta.modelId === null) return null;
    return MODEL_RATES[modelKey];
}

export function pickDowngradeModelDynamic(line: PickingTypes): string | null {
    if (!isSupportedModel(line.model) || line.model === "unknown") return null;

    const quality = (line.quality ?? "").toLowerCase();
    if (quality === "must_stay_frontier") {
        return null;
    }
    
    const meta = MODEL_METADATA[line.model];
    const sameProvider = PROVIDER_TIER_INDEX[meta.provider] ?? {};

    if (quality === "good_enough") {
        return meta.tier === "flagship" ? (sameProvider.mid ?? null) : null;
    }

    if (meta.tier === "flagship") {
        return sameProvider.mid ?? sameProvider.small ?? null;
    }
    if (meta.tier === "mid") {
        return sameProvider.small ?? null;
    }
    return null;
}

const EASY_TASK_SHARES: Record<string, number> = {
    chat: 0.65,
    classification_extraction: 0.80,
    summarisation: 0.60,
    code_generation: 0.25,
    rag_qa: 0.45,
    agentic: 0.15,
};

export function pickRoutingSmallModelDynamic(line: PickingTypes): { smallModel: string; easyShare: number } | null {
    if (!isSupportedModel(line.model) || line.model === "unknown") return null;

    const quality = (line.quality ?? "").toLowerCase();
    if (quality === "must_stay_frontier") {
        return null;
    }


    const meta = MODEL_METADATA[line.model];
    if (meta.tier === "small") return null;

    const taskKey = (line.task ?? "").trim().toLowerCase();
    const easyShare = EASY_TASK_SHARES[taskKey] ?? 0.35;
    if (easyShare <= 0) return null;

    const sameProviderSmall = PROVIDER_TIER_INDEX[meta.provider]?.small;
    const fallbackOrder: SupportedModel[] = [
        "google_small",
        "deepseek_small",
        "openai_small",
        "anthropic_small",
        "mistral_small",
        "llama_groq_small",
    ];
    const smallModel =
        sameProviderSmall ??
        fallbackOrder.find((key) => MODEL_METADATA[key].modelId !== null && MODEL_RATES[key] != null);

    if (!smallModel || smallModel === line.model) return null;
    return { smallModel, easyShare };
}

function getRequiredTierRank(quality: string | null): number {
    switch ((quality ?? "").toLowerCase()) {
        case "must_stay_frontier":
            return 3; // flagship only
        case "good_enough":
            return 2; // mid or flagship
        case "cheapest_that_works":
        default:
            return 1; // small, mid, or flagship
    }
}

function describeTradeOff(
    candidate: ModelMeta,
    current: ModelMeta,
    savings: number,
): string {
    const parts: string[] = [];

    if (candidate.provider !== current.provider) {
        parts.push(`Switches provider (${current.provider} -> ${candidate.provider})`);
    }

    if (TIER_RANK[candidate.tier] < TIER_RANK[current.tier]) {
        parts.push(`Steps down tier (${current.tier} -> ${candidate.tier}); verify quality on edge cases`);
    } else if (TIER_RANK[candidate.tier] > TIER_RANK[current.tier]) {
        parts.push(`Higher tier (${current.tier} -> ${candidate.tier})`);
    } else {
        parts.push(`Same ${candidate.tier} tier`);
    }

    if (savings > 0) {
        parts.push(`saves $${savings.toFixed(2)}/mo vs baseline`);
    } else if (savings < 0) {
        parts.push(`costs $${Math.abs(savings).toFixed(2)}/mo more`);
    }

    return `${parts.join("; ")}.`;
}
export function getTopModelOptions(
    line: {
        model: string;
        quality: string | null;
        requestsPerMonth: number;
        avgInputTokens: number;
        avgOutputTokens: number;
    },
    baselineCost: number,
    limit = 3,
): ModelOption[] {
    const inputMTok = (line.requestsPerMonth * line.avgInputTokens) / 1_000_000;
    const outputMTok = (line.requestsPerMonth * line.avgOutputTokens) / 1_000_000;
    const minRank = getRequiredTierRank(line.quality);

    const currentMeta: ModelMeta = isSupportedModel(line.model)
        ? MODEL_METADATA[line.model]
        : MODEL_METADATA.unknown;

    return (Object.entries(MODEL_METADATA) as [SupportedModel, ModelMeta][])
        .filter(([key, meta]) => {
            if (key === "unknown" || meta.modelId === null || meta.tier === "unknown") return false;
            const rates = MODEL_RATES[key];
            if (!rates) return false;
            return TIER_RANK[meta.tier] >= minRank;
        })
        .map(([key, meta]): ModelOption => {
            const rates = MODEL_RATES[key]!;
            const estimatedCost =
                inputMTok * rates.inputPerMTok + outputMTok * rates.outputPerMTok;
            const savingsVsBaseline = baselineCost - estimatedCost;

            return {
                modelKey: key,
                provider: meta.provider,
                modelId: meta.modelId!,
                tier: meta.tier as Exclude<ModelTier, "unknown">,
                estimatedCost,
                savingsVsBaseline,
                tradeOff: describeTradeOff(meta, currentMeta, savingsVsBaseline),
            };
        })
        .sort((a, b) => a.estimatedCost - b.estimatedCost)
        .slice(0, limit);
}