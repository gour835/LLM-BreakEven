# GTM.md — LLM-BreakEven

**Product:** [LLM-BreakEven](https://llm-break-even.vercel.app/)

## Target User

**Engineering Managers, Applied AI Engineers, and Technical Founders** at **Series A–B B2B SaaS companies (20–150 employees)** that ship AI-native features (copilots, agents, extraction pipelines) on flat or seat-based pricing. At this stage, LLM bills stop being "round-off error" and start pressuring gross margins—forcing a single owner to defend model spend to finance without adding gateway infrastructure.

## Trigger Moment & Search Queries

* **What just happened:** A monthly provider invoice (OpenAI, Anthropic, Google, or multi-provider) jumped 2–4x after a prompt/agent rollout, or finance asked whether heavy accounts are losing money on AI. The team has logs or token estimates, not a quick break-even answer across caching, routing, batching, and committed capacity.

* **What they search for:**

  * `LLM API cost calculator break even`

  * `prompt caching vs batch API savings`

  * `model routing LLM bill reduction`

  * `AI feature unit economics SaaS`

## Where They Spend Time Online

* **Communities:** `r/LocalLLaMA`, `r/ExperiencedDevs`, Hacker News (`Ask HN` / `Show HN` threads on LLM pricing), AI Engineer / MLOps Slack & Discord servers (e.g., Latent Space, Vercel/AI SDK community channels).

* **Newsletters:** *TLDR AI*, *Latent Space*, *ByteByteGo*, *Pragmatic Engineer* (reader comment sections and shared benchmarks).

* **X Lists:** Curated lists of AI infra leads, LLM FinOps practitioners, and Vercel AI SDK / TypeScript builders.

## Unit Economics: 0.2% Margin per Conversion

With a **0.2% margin per conversion**, the break-even rule is:

$$\text{Min conversion value} = \frac{\text{AI cost per conversion}}{0.002} = 500 \times \text{AI cost per conversion}$$

On the **Gemini API free tier** locally, per-conversion API spend is **$0**, so every conversion is net positive—but free-tier rate limits and data-use terms won't carry production reasoning traffic. Once moving to a paid basic/reasoning model, **0.2% works for B2B/high-ticket conversions**, not micro-transactions.

### Per-Conversion Math (Assumed: 2,000 Input + 800 Output Tokens)

| Model / Tier | Pricing (per 1M in / out) | Cost / Conversion | Min Conversion Value ($500\times$) | Net Margin @ $100 Conv | Net Margin @ $500 Conv |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Gemini Free Tier (local)** | $0 / $0 (rate-limited) | $0.00000 | $0.00 | +$0.2000 | +$1.0000 |
| **Gemini 3.5 Flash-Lite** | $0.30 / $2.50 | $0.00260 | $1.30 | +$0.1974 | +$0.9974 |
| **Gemini 3.8 Flash (intro)** | $0.75 / $3.75 (through Dec 31, 2026) | $0.00450 | $2.25 | +$0.1955 | +$0.9955 |
| **Gemini 4 Hydrogen** | $1.50 / $7.50 | $0.00900 | $4.50 | +$0.1910 | +$0.9910 |

### GTM & Production Guardrails

* **Target customer filter:** At $0.0045–$0.0090 per reasoning call, **free audits/non-converting runs are the real cost risk**. Prioritize teams whose conversions are **$50–$500+** (e.g., annual/seat SaaS upgrades, enterprise deals) rather than low-dollar checkouts.
* **No paid acquisition:** At ~165 Week-1 audits (midpoint of 400–700 visitors $\times$ 30% completion), a 1–5% conversion rate yields **~2–8 conversions**. At $500/conversion, 0.2% margin is **$1.00 each** (~$2–$8 gross margin in Week 1)—making the $0-budget organic and Meterline loop mandatory.
* **Pre-production guardrails:** Cache repeated workload presets (so repeat audit runs don't re-pay reasoning tokens), cap unauthenticated runs per IP/session, and keep thinking/output tokens tight on initial drafts before escalating to full reasoning.

## First 100 Users in 30 Days (\$0 Paid Budget)

1. **Days 1–7 (Audit teardown posts — \~25 users):** Publish 3 concrete cost-teardown threads on X and Hacker News using real workload presets (e.g., RAG support bot, agentic coding loop) showing exact break-even deltas for downgrade, caching, and batching, linking to pre-filled shareable audit URLs.

2. **Days 8–16 (Tool-swap replies — \~30 users):** Monitor Reddit and Discord threads where engineers ask "should we switch models or buy PTUs/committed capacity?" Reply with a calculated break-even link rather than a generic opinion.

3. **Days 17–23 (Founder/EM DM & peer loops — \~25 users):** Send short 3-line notes to 60 EMs/founders whose products visibly shipped new AI workflows this quarter, offering a 2-minute shareable audit snapshot.

4. **Days 24–30 (OSS/boilerplate embeds — \~20 users):** Add a "Check break-even cost" link in AI starter READMEs and PR discussions around token-heavy pipelines, turning one-time report views into repeat team shares.

## Meterline-Exclusive Channel

**Post-invoice "Margin-at-Risk" share links inside SaaS billing & FinOps workflows** (e.g., Stripe/billing-adjacent customer-margin alerts and Meterline's unit-economics reports). Only Meterline sits at the intersection of *per-customer revenue* and *LLM call cost*—so it can trigger an LLM-BreakEven audit right when a cohort flips from green margin to red, pre-populated with that customer's actual token mix rather than manual guesses.

## Good Week-1 Numbers

* **Unique visitors:** 400–700 (from 2–3 high-signal posts/threads)

* **Completed audits (workload modeled):** 25–35% of visitors (100–245 audits)

* **Public/shareable report links generated:** 12–20% of completed audits

* **Return/7-day revisit rate:** 10–15% (re-checking after a prompt or model tweak)

* **Qualified lead captures (work email/session):** 20–40 (with at least 5–10 from EMs, Applied AI devs, or founders)

* **Estimated Week-1 conversions (1–5%):** ~2–8 conversions (~$2–$8 gross margin at 0.2% on $500 conversions)