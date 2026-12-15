export type Suggestion = {
  id: string;
  tag: string;
  title: string;
  body: string;
  saving: string;
  effort: "Low" | "Medium" | "High";
};

export type Lines = {
  id: string;
  tag: string;
  title: string;
  body: string;
  saving: string;
  effort: "Low" | "Medium" | "High";
};

const has = (t: string, re: RegExp) => re.test(t.toLowerCase());

/**
 * PLACEHOLDER. Swap the body of this function for your AI call later.
 * Keep the signature: string in, Suggestion[] out. The UI and API route won't change.
 */
export async function suggest(input: string): Promise<Suggestion[]> {
  const out: Suggestion[] = [];

  if (has(input, /system prompt|long prompt|instructions/))
    out.push({ id: "cache", tag: "Prompt caching", title: "Cache your long system prompt",
      body: "A long, unchanging system prompt is re-billed on every chat. Provider-side prompt caching charges a fraction of the normal rate for the repeated prefix.",
      saving: "40–80% of input cost", effort: "Low" });

  if (has(input, /nightly|batch|overnight|tickets|\b\d+k\b.*(tag|classif)/))
    out.push({ id: "batch", tag: "Batch API", title: "Move the nightly job to a batch API",
      body: "Work that can wait a few hours qualifies for batch pricing, typically around half the live rate, with no change to the output.",
      saving: "About 50% of that job", effort: "Low" });

  if (has(input, /tag|classif|label|categor|extract/))
    out.push({ id: "small", tag: "Model routing", title: "Use a small model for tagging",
      body: "Tagging and classification rarely need a frontier model. A small model with a tight prompt and a fixed label set usually matches quality at a much lower price.",
      saving: "60–90% of that job", effort: "Medium" });

  if (has(input, /support|chat|bot|customer/))
    out.push({ id: "route", tag: "Model routing", title: "Route easy chats to a cheaper model",
      body: "Most support questions are routine. Send those to a small model and escalate only low-confidence or complex conversations to the large one.",
      saving: "30–60% of chat cost", effort: "Medium" });

  if (has(input, /gpt-?4|opus|frontier|large/))
    out.push({ id: "cap", tag: "Output control", title: "Cap output length and trim history",
      body: "Set max output tokens, ask for concise answers, and summarise old turns instead of resending the full conversation.",
      saving: "10–25% overall", effort: "Low" });

  if (out.length < 3)
    out.push({ id: "audit", tag: "Visibility", title: "Log tokens per request and per feature",
      body: "Tag every call with the feature that made it. Most bills are dominated by one or two workloads, and you can't trim what you can't see.",
      saving: "Finds the biggest cost first", effort: "Low" });

  return out.slice(0, 5);
}
