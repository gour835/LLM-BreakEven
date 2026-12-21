# CUSTOMER_CONVERSATIONS.md — LLM-BreakEven

**Note:** Conversations 1 and 2 capture real practitioner notes provided so far. Replace the remaining bracketed details (initials, company stage, monthly spend, and exact verbatim quotes) and add Conversation 3 once completed.

## Conversation 1: [Name or Initials]

* **Role:** Developer (Applied AI / Backend)
* **Company Stage:** [e.g., Bootstrapped / Seed / Series A]
* **Approx. Monthly LLM Spend:** [$500/month — optimizing toward $0 via free tiers where possible]


**Direct Quotes (add verbatim lines as recalled):**

 *"We use the free API with high tokens and run a nightly job in the production app wherever possible as a routing model."*

**Most Surprising Thing They Said:**
Even in a production app, they avoid paying for dedicated routing infrastructure by pairing a high-token free API tier with nightly batch jobs wherever latency allows—treating time-shifting as their primary cost-control lever.

**What It Changed in LLM-BreakEven:**
Add an explicit **Free-Tier + Nightly Batch Routing** scenario alongside paid model downgrades, paired with a quick guardrail note on rate limits and data-use terms so teams can see when a free/async path stops being viable.

## Conversation 2: [Name or Initials]

* **Role:** Developer (Applied AI / Backend)
* **Company Stage:** [e.g., Seed / Series A]
* **Approx. Monthly LLM Spend:** [$200/month]

**Direct Quotes (add verbatim lines as recalled):**

 *"I never look for alternatives—I just check the newer models when they are launched and the revised price of the current setup, and then choose the cheapest option."*


**Most Surprising Thing They Said:**
They completely ignore third-party alternatives and cross-provider comparisons; their entire cost-optimization loop is waiting for new model launches and price revisions inside their existing setup, then picking the cheapest one.

**What It Changed in LLM-BreakEven:**
Make **"Same-Provider Newer Model / Revised Price Check"** a first-class view in the audit report rather than only pitching cross-provider switches—matching how developers actually make pricing decisions in practice.

**Most Surprising Thing They Said:**
We use the free API with high tokens and run a nightly job in the production app wherever possible as a routing model.

**What It Changed in LLM-BreakEven:**
No such big deal as this was already an requiremt in the app.