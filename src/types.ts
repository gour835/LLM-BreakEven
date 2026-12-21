import { SupportedModel } from "./schema";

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
} as const satisfies Record<SupportedModel, {
  provider: string;
  tier: "flagship" | "mid" | "small" | "unknown";
  modelId: string | null;
}>;

export interface MailProps {
    rec: string,
    subject: string,
    message: string
}