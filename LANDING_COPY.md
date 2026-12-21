# LANDING_COPY.md — LLM-BreakEven

**Target Page:** [LLM-BreakEven](https://llm-break-even.vercel.app/breakeven)

## Hero Section

* **Headline (8 words):**
  Know when your LLM bill breaks even.

* **Subheadline (21 words):**
  Compare model downgrades, prompt caching, nightly batch jobs, and same-provider price revisions—before another surprise invoice hits your SaaS margins.

* **Primary CTA Copy:**
  `Run Free Break-Even Audit`

## FAQ (5 Questions)

### 1. Is my data stored?
No. Your token estimates, pricing inputs, and workload assumptions are processed for the audit calculation and aren't stored as persistent logs or used to train models. If you generate a shareable link, only the URL parameters needed to recreate the scenario are shared with whoever has that link.

### 2. How accurate is this?
The calculator uses current published token pricing (including cached input, batch discounts, and same-provider model tiers) against the traffic mix you enter. It gives a directional break-even answer for planning and finance reviews—not a penny-exact invoice forecast—because real-world spend still fluctuates with retry loops, prompt drift, and tool-call variance.

### 3. Do I need to switch LLM providers to see savings?
No. Many teams prefer staying on their current vendor and simply adopting newer model releases or revised pricing tiers. LLM-BreakEven explicitly models same-provider upgrades/downgrades, prompt caching, and async batch jobs alongside cross-provider alternatives.

### 4. Can I model free-tier APIs or nightly batch jobs?
Yes. If part of your production workload isn't latency-sensitive, you can model shifting non-urgent traffic into nightly batch jobs or high-token free tiers—while keeping an eye on rate limits, reliability, and data-use terms before relying on free tiers in production.

### 5. Do I need to connect API keys or install a proxy/gateway?
No. You don't need to route live traffic, install an SDK, or share provider API keys. Just plug in your rough monthly token estimates (or pick a workload preset) to get a shareable break-even snapshot in under two minutes.