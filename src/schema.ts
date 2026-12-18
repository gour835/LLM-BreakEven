import { z } from "zod";

// PRICING_SOURCES.md.
export const SUPPORTED_MODELS = [
    "openai_flagship",
    "openai_mid",
    "openai_small",
    "anthropic_flagship",
    "anthropic_mid",
    "anthropic_small",
    "google_flagship",
    "google_mid",
    "google_small",
    "mistral_flagship",
    "mistral_mid",
    "mistral_small",
    "deepseek_flagship",
    "deepseek_small",
    "llama_groq_flagship",
    "llama_groq_mid",
    "llama_groq_small",
    "unknown"
]as const

const PROVIDERS=[
    "openai",
    "anthropic",
    "google",
    "deepseek",
    "llama_groq",
    "unknown"
] as const;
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
    "cheapest_that_works"
] as const;

const FIELDS = [
    "model",
    "requestsPerMonth",
    "provider",
    "avgInputTokens",
    "avgOutputTokens",
    "task",
    "quality",
    "repeatedPrefixShare",
    "batchableShare",
] as const;

export const workloadLineSchema = z.object({
    label: z.string().max(80).describe("Short name, e.g. 'Support bot'"),
    provider: z.enum(PROVIDERS).describe("Name of provider, e.g. 'openai', 'google', 'anthropic'"),
    model: z
        .enum(SUPPORTED_MODELS)
        .describe("Closest supported model. Use 'unknown' if not stated or unclear."),
    requestsPerMonth: z
        .number().int().min(0).max(10_000_000_000).nullable()
        .describe("Requests per MONTH as a whole number. '40k' = 40000. Nightly 200k = about 6000000. Null if not stated."),
    avgInputTokens: z
        .number().int().min(0).max(2_000_000).nullable()
        .describe("Average input tokens per request. Null if not stated."),
    avgOutputTokens: z
        .number().int().min(0).max(200_000).nullable()
        .describe("Average output tokens per request. Null if not stated."),
    task: z.enum(TASKS).nullable().describe("Primary task type. Null if unclear."),
    quality: z.enum(QUALITY).nullable().describe("Quality requirement. Null if not stated."),
    repeatedPrefixShare: z
        .number().min(0).max(1).nullable()
        .describe("Fraction 0 to 1 of input that is a repeated prefix (system prompt, shared context). 0.6 means 60%. Null if not stated."),
    batchableShare: z
        .number().min(0).max(1).nullable()
        .describe("Fraction 0 to 1 of requests that can wait 24 hours. Nightly jobs are usually 1. Null if not stated."),
    inferredFields: z
        .array(z.enum(FIELDS))
        .describe("Fields you estimated or guessed rather than read directly from the text."),
});

export const intakeSchema = z.object({
    lines: z.array(workloadLineSchema).min(1).max(8),
});

export type IntakeResult = z.infer<typeof intakeSchema>;
export type WorkloadLine = z.infer<typeof workloadLineSchema>;

export type SupportedModel = (typeof SUPPORTED_MODELS)[number];
export const SupportedModelSchema = z.enum(SUPPORTED_MODELS);