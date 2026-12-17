# Model Quality Tiers & Optimization Lever Methodology

> **Last updated:** 2026-12-17  
> **Companion file:** `PRICING_SOURCES.md` (every price referenced by this framework traces to an official provider page listed there).

---

## 1. Quality Tier Definitions

To make downgrade and routing recommendations **defensible**, models are grouped into four quality tiers **per task type** rather than using a single global ranking:

| Tier | Label | Meaning |
|---|---|---|
| **T1** | **Frontier** | Highest capability for ambiguous, multi-step, high-stakes reasoning, or complex software architecture. |
| **T2** | **Strong / Balanced** | Production workhorse tier. Reliable for structured workflows, multi-turn chat, standard coding, and summarization. |
| **T3** | **Fast / Economy** | High-throughput, low-latency tier suitable for extraction, classification, triage, and simple Q&A. |
| **Unranked** | **No public price / unverified** | Excluded from automated cost-saving recommendations until pricing and tier placement are verified. |

---

## 2. Task-Type Tier Matrix

Each placement references the provider's official model documentation or public benchmark/leaderboard family (e.g., [LMSYS Chatbot Arena](https://lmarena.ai/), [SWE-bench](https://www.swebench.com/), [LiveBench](https://livebench.ai/)). *Verify exact benchmark snapshot scores before changing tier thresholds in production.*

### A. Complex Reasoning & Agentic Planning (`reasoning`)
| Tier | Models | Evidence / Documentation Basis |
|---|---|---|
| **T1** | `openai_flagship` (`gpt-6.3-astra`), `anthropic_flagship` (`claude-opus-5-5`), `google_flagship` (`gemini-3.1-pro-preview`) | Positioned as flagship reasoning/frontier models in [OpenAI](https://developers.openai.com/api/docs/pricing), [Anthropic](https://platform.claude.com/docs/en/models/overview), and [Google Cloud Model Garden](https://cloud.google.com/model-garden/pricing) docs; top-tier on multi-step reasoning benchmarks ([LiveBench](https://livebench.ai/) / [LMSYS Arena](https://lmarena.ai/)). |
| **T2** | `openai_mid` (`gpt-6.2-sol`), `anthropic_mid` (`claude-sonnet-5-5`), `deepseek_flagship` (`deepseek-v4-pro`), `mistral_flagship` (`mistral-large-4`) | Balanced capability/cost tier in provider model overviews; strong reasoning at lower per-token cost than T1. |
| **T3** | `google_mid` (`gemini-3-flash-preview`), `mistral_mid` (`mistral-medium-3-5`), `openai_small` (`gpt-6-luna`), `anthropic_small` (`claude-haiku-5-5`), `google_small` (`gemini-3.1-flash-lite`), `mistral_small` (`mistral-small-4`), `deepseek_small` (`deepseek-flash`) | Optimized for latency and cost rather than deep multi-step planning. |

### B. Code Generation & Debugging (`coding`)
| Tier | Models | Evidence / Documentation Basis |
|---|---|---|
| **T1** | `anthropic_flagship` (`claude-opus-5-5`), `openai_flagship` (`gpt-6.3-astra`), `google_flagship` (`gemini-3.1-pro-preview`) | Flagship coding capability per provider docs and [SWE-bench](https://www.swebench.com/) / coding arena leaderboards. |
| **T2** | `anthropic_mid` (`claude-sonnet-5-5`), `openai_mid` (`gpt-6.2-sol`), `deepseek_flagship` (`deepseek-v4-pro`), `mistral_flagship` (`mistral-large-4`) | High-efficiency coding workhorses suited for PR generation, unit tests, and refactors. |
| **T3** | `google_mid` (`gemini-3-flash-preview`), `deepseek_small` (`deepseek-flash`), `openai_small` (`gpt-6-luna`), `anthropic_small` (`claude-haiku-5-5`), `google_small` (`gemini-3.1-flash-lite`), `mistral_small` (`mistral-small-4`) | Best reserved for autocomplete, boilerplate, regex, or simple snippet generation. |

### C. Extraction, Classification & Triage (`extraction` / `classification`)
| Tier | Models | Evidence / Documentation Basis |
|---|---|---|
| **T1** | `openai_mid` (`gpt-6.2-sol`), `anthropic_mid` (`claude-sonnet-5-5`), `google_flagship` (`gemini-3.1-pro-preview`), `deepseek_flagship` (`deepseek-v4-pro`) | More than sufficient accuracy ceiling for structured JSON/schema extraction. |
| **T2** | `mistral_flagship` (`mistral-large-4`), `google_mid` (`gemini-3-flash-preview`), `anthropic_small` (`claude-haiku-5-5`), `openai_small` (`gpt-6-luna`), `deepseek_small` (`deepseek-flash`) | High throughput and low error rates on deterministic extraction tasks per provider model overviews. |
| **T3** | `google_small` (`gemini-3.1-flash-lite`), `mistral_small` (`mistral-small-4`) | Lowest-cost high-volume tier for simple labeling, routing, and keyword/entity extraction. |

### D. Summarization & General Chat (`summarization` / `chat`)
| Tier | Models | Evidence / Documentation Basis |
|---|---|---|
| **T1** | `openai_flagship` (`gpt-6.3-astra`), `anthropic_flagship` (`claude-opus-5-5`), `google_flagship` (`gemini-3.1-pro-preview`) | Highest nuance and instruction-following fidelity ([LMSYS Arena](https://lmarena.ai/)). |
| **T2** | `openai_mid` (`gpt-6.2-sol`), `anthropic_mid` (`claude-sonnet-5-5`), `mistral_flagship` (`mistral-large-4`), `deepseek_flagship` (`deepseek-v4-pro`), `google_mid` (`gemini-3-flash-preview`) | Balanced quality/cost for user-facing assistants and document summaries. |
| **T3** | `openai_small` (`gpt-6-luna`), `anthropic_small` (`claude-haiku-5-5`), `google_small` (`gemini-3.1-flash-lite`), `mistral_small` (`mistral-small-4`), `deepseek_small` (`deepseek-flash`) | Fast, low-cost tier for short summaries, FAQ responses, and simple chat turns. |

### E. Unranked / Excluded from Automated Recommendations
- `llama_groq_flagship` (`llama-3.3-70b-versatile`) — Groq Enterprise model, Contact Sales (no public per-token rate).
- `llama_groq_small` (`llama-3.1-8b-instant`) — Groq Enterprise model, Contact Sales (no public per-token rate).
- `llama_groq_mid` — No verified public mid-tier Llama model on Groq.

---

## 3. Optimization Lever Order (Anti-Double-Counting Pipeline)

Levers **interact**. Applying caching savings to a model you just recommended replacing—or applying a 20% committed discount to the unoptimized baseline—creates fake savings. The Meterline engine evaluates levers **sequentially**, updating the running monthly spend after each step:

1. **Baseline — Current Monthly Cost**  
   Compute spend from the workload's current model, monthly input tokens, and monthly output tokens using published list prices in `PRICING_SOURCES.md`.

2. **Lever 1: Model Downgrade**  
   *Why first:* It changes the **unit price** (and the provider's cache/batch rules) for all subsequent levers.  
   Find the cheapest model whose quality tier in the matrix above meets or exceeds the workload's `requiredTier` for its `taskType`.  
   $$\Delta_{\text{downgrade}} = C_{\text{baseline}} - C_{\text{after\_downgrade}}$$

3. **Lever 2: Routing (Easy-Traffic Split)**  
   *Why second:* Routing shifts a share of easy requests from the **already-selected post-downgrade model** to a qualified `T3` / small model.  
   - **Default assumed split:** **60% easy → small model / 40% complex → current (post-downgrade) model**.  
   - *Rationale:* In typical production chat, support, triage, and RAG workloads, a majority of requests are straightforward lookups, formatting, or simple follow-ups that do not require the primary model. Workloads should override this split if they have measured complexity distributions.  
   - **No double-counting rule:** If Lever 1 already moved the workload to a small model, routing savings are `$0.00`.

4. **Lever 3: Prompt Caching**  
   *Why third:* Cache pricing depends on the **actual model(s) handling the traffic** after downgrade and routing.  
   Apply each active model's real cache-read (hit) and cache-write rates from `PRICING_SOURCES.md` to the repeated prefix share (`prefixShare * cacheHitRate`). Output tokens are unaffected.

5. **Lever 4: Batch Pricing (Can-Wait Traffic)**  
   *Why fourth:* Batch discounts apply only to the **remaining post-downgrade, post-routing, post-caching spend** for the share of traffic marked `batchableShare`.  
   - OpenAI, Anthropic, Google (Standard), Mistral: **50% off** applicable input/output tokens.  
   - DeepSeek: **off-peak scheduling** (`50%` off peak rates) instead of a separate Batch API.

6. **Lever 5: Committed Capacity (Meterline Discount)**  
   *Why last:* Contractual volume discounts stack on top of the **residual net bill** after all technical/architectural optimizations.  
   - **Assumed rate:** Flat **20% off list price** (`0.20 * C_after_batch`).  
   - Calculating this on the residual bill ensures the engine never double-counts discounts against savings already captured in Levers 1–4.

---

## 4. Summary Formula

For any workload line:

$$C_{\text{final}} = C_{\text{baseline}} - \Delta_{\text{downgrade}} - \Delta_{\text{routing}} - \Delta_{\text{caching}} - \Delta_{\text{batch}} - \Delta_{\text{committed}}$$

Every dollar saved is attributed to **exactly one** lever, and $C_{\text{final}}$ is the projected monthly bill.