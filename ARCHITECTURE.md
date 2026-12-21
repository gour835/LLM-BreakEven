# ARCHITECTURE.md — LLM-BreakEven

**Product:** [LLM-BreakEven](https://llm-break-even.vercel.app/)
**Repository:** [github.com/gour835/LLM-BreakEven](https://github.com/gour835/LLM-BreakEven)

## 1. System Diagram

```mermaid
flowchart LR
    U[User: EM / AI Dev / Founder] -->|1. Enters prompt & submits| HOME[Landing / Prompt Page]
    HOME -->|2. POST prompt| API1[Prompt Handler]
    API1 -->|3. Always save raw prompt| DB[(Database)]
    API1 -->|4. Single AI call\nextract setup fields| LLM[Gemini API\nLocal: Free Tier\nProd: Paid Basic/Reasoning]

    LLM -->|Success: parsed lines| DB
    LLM -.->|Failure: fallback empty| VALIDATE[Setup Validation Form Page]
    DB -->|Pre-filled if AI succeeded\nEmpty if AI failed| VALIDATE

    VALIDATE -->|5. User verifies & submits setup| API2[Report Generator\nDeterministic Code — No AI]
    API2 -->|6. Calculate current cost,\nrecommendations & save report| DB
    API2 -->|7. Redirect| REPORT[Reports Page]

    REPORT -->|8. Click 'Create Share URL'\n+ required email & optional company| API3[Share URL Endpoint]
    API3 -->|9. Save lead + generate\n& save share URL| DB
    API3 -->|10. Return shareable link| REPORT
    REPORT -->|User copies URL| SHARE[Shareable Report View]
```

## 2. Data Flow: Plain-English Prompt to Final Shareable Report

1. **Prompt Submission:** The user lands on the home page, enters a plain-English description of their LLM setup, and clicks Submit.
2. **DB Persistence & Single AI Call:** The backend attempts to process the prompt with the Gemini API and saves the extracted information to the database. **If the AI call fails or times out, the raw prompt is still saved in the database** so nothing is lost. *(This is the only place in the entire app where AI is used.)*
3. **Validation Page (Pre-filled or Empty Fallback):** The user is routed to a dedicated validation page.
   * **If AI succeeded:** The extracted response lines pre-populate the form so the user can review and tweak them.
   * **If AI failed:** An empty form is rendered so the user can manually enter/validate their setup without hitting a dead end.
4. **Deterministic Calculation & Report Storage:** Once the user submits the validated form, deterministic application code (no AI) calculates the current setup cost, break-even thresholds, recommendations, and savings levers—then saves the complete report to the database.
5. **Reports Page & Gated Share URL:** The user is redirected to the Reports page to inspect their breakdown. To generate and copy a shareable URL, the user submits their **required email** (plus optional company details). The backend records the lead, generates and persists the share URL in the database, and returns it for copying.

## 3. Why This Stack

* **Single-Touch AI Design:** Using Gemini only once—at initial prompt parsing—keeps inference cost, latency, and hallucination risk tightly contained. All pricing math and recommendations stay deterministic in code.
* **Resilient Prompt-First Database Flow:** Saving the raw prompt even when the AI fails guarantees graceful degradation (empty validation form) and preserves real user workload descriptions for future analysis and preset building.
* **Email-Gated Share Links:** Tying share-URL creation in the DB to a required email (with optional company details) turns the report into a clean, high-intent lead-capture mechanism aligned with Meterline's GTM motion.
* **Gemini API (Free Tier locally $\rightarrow$ Paid Basic/Reasoning in prod):** $0 local development spend while preserving an easy upgrade path for reliable, structured production extraction.

## 4. Keeping LLM Cost and Latency Bounded

* **One AI call per audit:** Subsequent form edits, recalculations, report views, and share-link generations make **zero** LLM calls.
* **Hard input/output bounds:** Restrict prompt length and constrain Gemini's output to the specific setup lines needed for the validation form.
* **Graceful failure without retry storms:** If Gemini returns an error, rate-limits (429), or times out, immediately persist the prompt and fall back to the empty validation form rather than looping retries.
* **Cheap model tier:** A fast basic/reasoning Gemini model keeps per-prompt parsing cost to a fraction of a cent—critical under Meterline's **0.2% margin per conversion** unit economics.

## 5. What Changes to Handle 10,000 Reports/Day

At **10,000 reports/day** (~300,000/month), raw AI parsing cost remains low because AI only runs once per submission. The real bottlenecks are **DB write throughput, AI rate limits, and abuse prevention**:

1. **Paid Gemini tier + QPS headroom / failover:** Move off the free tier to a paid endpoint with higher rate limits and a secondary fast-model fallback to minimize empty-form fallbacks during traffic spikes.
3. **Edge rate limiting & bot protection:** Add per-IP rate limits and lightweight bot checks (e.g., Turnstile) on the prompt submission and share-URL endpoints to prevent spam writes and wasted Gemini tokens.
4. **Async fallback processing:** Queue failed raw prompts in a background worker so they can be monitored, re-parsed later if needed, or used to improve default presets.
5. **Email verification & CRM sync:** Async-dispatch captured leads (email + optional company details + report summary) to Meterline's CRM/alert pipeline without slowing down the share-URL copy response.