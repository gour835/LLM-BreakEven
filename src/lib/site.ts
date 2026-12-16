export const site = {
  name: "LLM-BreakEven",
  title: "LLM-BreakEven : LLM cost optimiser for Applied AI apps",
  description:
    "Describe your LLM setup in a sentence. LLM-BreakEven  breaks down where the money goes and suggests the changes that cut your bill: caching, model routing, batching and prompt trimming.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  keywords: [
    "LLM cost optimization", "reduce OpenAI costs", "GPT-4 cost calculator", "prompt caching",
    "LLM model routing", "batch API savings", "AI cost breakdown", "token cost reduction",
  ],
};

export const faqs = [
  { q: "How does LLM-BreakEven  estimate my LLM costs?", a: "You describe your workload in plain language: model class, volume, prompt size, batch jobs. LLM-BreakEven  turns that into a per-workload cost breakdown and ranks the changes by how much they are likely to save." },
  { q: "Which optimisations does it suggest?", a: "Prompt caching, routing easy requests to smaller models, moving non-urgent jobs to batch APIs, trimming long system prompts, and capping output length." },
  { q: "Do I need to connect my API keys?", a: "No. LLM-BreakEven  works from your description alone, so nothing about your production traffic leaves your systems." },
  { q: "Will cheaper models hurt quality?", a: "Each suggestion lists the quality risk and how to test it, so you can validate on your own data before switching anything." },
];
