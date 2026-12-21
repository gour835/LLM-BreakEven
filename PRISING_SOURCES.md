# AI Model Pricing Sources

> **Last checked:** 2026-12-21  
> **Currency:** USD  
> **Unit:** USD per 1 million tokens (MTok), unless stated otherwise.  
> **Purpose:** Authoritative reference pricing for `SUPPORTED_MODELS`, covering base input/output, **prompt caching**, **batch pricing**, and **committed capacity** assumptions used by the Meterline optimization engine.

---

## Changelog (2026-12-21 Check)

- **Updated:** OpenAI `gpt-6-luna` cache read (hit) price is now listed at **$0.01 / MTok** (previously marked as not separately published).
- **Verified unchanged:** OpenAI `gpt-6.3-astra` ($8.00 / $40.00, 272K long-context threshold), `gpt-6.2-sol` ($2.00 / $10.00), Anthropic Claude 5.5 series (`opus`, `sonnet`, `haiku`), and DeepSeek V4/V4.1 peak/off-peak schedules.

---

## Important pricing notes

- `flagship`, `mid`, and `small` are application tiers, not standardized provider tiers.
- Prices are provider list prices from the linked official pages. They may vary by API product, region, context length, service tier, modality, and promotional period.
- All prices below are for **text tokens**. Image, audio, video, tool, search, fine-tuning, and storage charges are excluded unless noted.
- `Not publicly listed` (`null`) means the provider does not publish a generally applicable per-token rate—**never** treat it as free (`$0.00`).
- **Committed capacity assumption:** Unless a provider publishes a specific custom enterprise discount for an account, Meterline models committed capacity as a flat **20% discount off list price**, applied **last** in the lever pipeline so it does not double-count savings already achieved by model downgrades, caching, batching, or routing.

---

## 1. Base Input / Output Pricing

| Application key | Provider model | Provider model ID | Input / MTok | Output / MTok | Notes |
|---|---|---|---:|---:|---|
| `openai_flagship` | GPT-6.3 Astra | `gpt-6.3-astra` | $8.00 | $40.00 | Standard, short-context rate (≤272K input). Above 272K: $16.00 / $60.00. |
| `openai_mid` | GPT-6.2 Sol | `gpt-6.2-sol` | $2.00 | $10.00 | Standard, short-context rate. |
| `openai_small` | GPT-6 Luna | `gpt-6-luna` | $0.10 | $0.50 | Standard rate. |
| `anthropic_flagship` | Claude Opus 5.5 | `claude-opus-5-5` | $4.00 | $20.00 | Global standard API list price. |
| `anthropic_mid` | Claude Sonnet 5.5 | `claude-sonnet-5-5` | $2.00 | $10.00 | Global standard API list price. |
| `anthropic_small` | Claude Haiku 5.5 | `claude-haiku-5-5` | $0.10 (≤100K) / $0.50 (>100K) | $0.50 (≤100K) / $2.50 (>100K) | Tiered global standard API list price by prompt length. |
| `google_flagship` | Gemini 3.1 Pro Preview | `gemini-3.1-pro-preview` | $3.60 | $21.60 | Model Garden **Priority** pricing (Global Standard: $2.00 / $12.00 for ≤200K; $4.00 / $18.00 for >200K). |
| `google_mid` | Gemini 3 Flash Preview | `gemini-3-flash-preview` | $0.90 | $5.40 | Model Garden **Priority** pricing. |
| `google_small` | Gemini 3.1 Flash-Lite | `gemini-3.1-flash-lite` | $0.45 | $2.70 | Model Garden **Priority** pricing. |
| `mistral_flagship` | Mistral Large 4 | `mistral-large-4` | $0.70 | $2.10 | Generalist model pricing. |
| `mistral_mid` | Mistral Medium 3.5 | `mistral-medium-3-5` | $1.50 | $7.50 | 128B dense model; intentionally higher than Large 4's list price. |
| `mistral_small` | Mistral Small 4 | `mistral-small-4` | $0.15 | $0.60 | Generalist model pricing. |
| `deepseek_flagship` | DeepSeek V4 Pro | `deepseek-v4-pro` | $0.66–$1.32 | $1.98–$3.96 | Cache-miss input (off-peak → peak). |
| `deepseek_small` | DeepSeek V4.1 Flash | `deepseek-flash` | $0.15–$0.30 | $0.60–$1.20 | Cache-miss input (off-peak → peak). |
| `llama_groq_flagship` | Llama 3.3 70B Versatile | `llama-3.3-70b-versatile` | Not publicly listed | Not publicly listed | Enterprise model (Contact Sales). |
| `llama_groq_mid` | — | — | — | — | No public mid-tier Llama model verified on Groq. |
| `llama_groq_small` | Llama 3.1 8B Instant | `llama-3.1-8b-instant` | Not publicly listed | Not publicly listed | Enterprise model (Contact Sales). |
| `unknown` | Unmapped / unsupported | — | — | — | No provider call or price lookup assumed. |

---

## 2. Prompt Caching Pricing (per MTok)

Only input tokens belonging to the repeated prefix qualify for cache pricing. Output tokens are always billed at the standard (or batch) output rate.

| Provider / Model ID | Cache Read (Hit) / MTok | Cache Write / MTok | Notes |
|---|---:|---:|---|
| OpenAI `gpt-6.3-astra` | $0.40 | $10.00 (30m) / $20.00 (12h) | 95% discount vs. $8.00 base input on cache hits (≤272K). |
| OpenAI `gpt-6.2-sol` | $0.10 | Standard rate / TTL-based | 95% discount vs. $2.00 base input on cache hits. |
| OpenAI `gpt-6-luna` | $0.01 | Standard rate / TTL-based | 90% discount vs. $0.10 base input on cache hits (updated 2026-12-21). |
| Anthropic `claude-opus-5-5` | $0.20 | 1.25× (5m) / 2× (1h) | Global standard cache hit rate (5% of base input). |
| Anthropic `claude-sonnet-5-5` | $0.10 | 1.25× (5m) / 2× (1h) | Global standard cache hit rate (5% of base input). |
| Anthropic `claude-haiku-5-5` (≤100K) | $0.01 | $0.125 (5m) / $0.20 (1h) | 90% discount vs. $0.10 base input on cache hits. |
| Anthropic `claude-haiku-5-5` (>100K) | $0.05 | $0.625 (5m) / $1.00 (1h) | 90% discount vs. $0.50 base input on cache hits. |
| Google `gemini-3.1-pro-preview` (Std ≤200K) | $0.20 | Storage billed separately | 90% discount vs. $2.00 Global Standard input. |
| Google `gemini-3.1-pro-preview` (Std >200K) | $0.40 | Storage billed separately | 90% discount vs. $4.00 Global Standard input. |
| Mistral `mistral-large-4` | $0.07 | — | 90% discount vs. $0.70 base input on cache hits. |
| DeepSeek `deepseek-v4-pro` | $0.022 (off-peak) / $0.044 (peak) | None (automatic prefix cache) | Served by `DeepSeek-V4-Pro-0813`. |
| DeepSeek `deepseek-flash` | $0.003 (off-peak) / $0.006 (peak) | None (automatic prefix cache) | Served by `DeepSeek-V4.1-Flash-1214`. |

---

## 3. Batch Pricing (Asynchronous / Can-Wait Traffic)

Applies **only** to the fraction of traffic marked as `batchableShare` (e.g., async jobs, overnight evaluations, bulk enrichment).

| Provider | Published Batch Discount | Applies To | Notes |
|---|---:|---|---|
| **OpenAI** | **50% off** | Standard input & output | Batch/Flex API (24-hour completion window). |
| **Anthropic** | **50% off** | Global standard input & output | Batch API (up to 24-hour turnaround). US-only inference adds `1.1×`. |
| **Google** | **50% off** (where supported) | Standard Vertex/Gemini API | Verify per-model availability; Priority tier rates are not batch-eligible. |
| **Mistral** | **50% off** | Batch inference API | Verify per-model availability on `docs.mistral.ai`. |
| **DeepSeek** | No separate Batch API | — | Use **off-peak scheduling** (`50%` cheaper than peak) for can-wait traffic. Peak hours: `01:00–04:00` and `06:00–10:00 UTC`, Mon–Fri (excl. Chinese public holidays). |
| **Groq (Llama Enterprise)** | Contact Sales | — | No public batch discount listed. |

---

## 4. Official Source URLs

- **OpenAI:** https://developers.openai.com/api/docs/pricing
- **Anthropic (Models Overview):** https://platform.claude.com/docs/en/models/overview
- **Anthropic (Pricing):** https://platform.claude.com/docs/en/about-claude/pricing
- **Google Cloud Model Garden:** https://cloud.google.com/model-garden/pricing
- **Gemini Developer API:** https://ai.google.dev/gemini-api/docs/pricing
- **Gemini 3.1 Flash-Lite:** https://docs.cloud.google.com/gemini/platform/models/gemini/3-1-flash-lite
- **Mistral Pricing:** https://docs.mistral.ai/inference/pricing
- **Mistral Cloud Inference:** https://mistral.ai/cloud/inference/
- **DeepSeek Pricing:** https://api-docs.deepseek.com/quick_start/pricing/
- **Groq Models:** https://console.groq.com/docs/models
- **Groq Llama 3.1 8B Instant:** https://console.groq.com/docs/model/llama-3.1-8b-instant