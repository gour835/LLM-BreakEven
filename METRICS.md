# METRICS.md — LLM-BreakEven

**Product:** [LLM-BreakEven](https://llm-break-even.vercel.app/)  
**Model:** High-intent, low-frequency lead-generation tool (most teams run an audit a few times a year—after an invoice spike, pricing change, or new feature launch).

## North Star Metric

**Why this (and not DAU):** Nobody checks an LLM break-even calculator every day. A completed audit that gets shared and opened internally proves two things at once: the numbers were credible enough to put in front of a teammate, and the tool is doing its real job as a buying/decision artifact for Meterline.

## 3 Input Metrics That Drive It
1. **Audit Completion Rate** (`audits_completed / unique_visitors`, target: **25–35%**)  
   Measures whether the landing page and presets get engineers from curiosity to an actual modeled result in under two minutes without friction.
2. **Share-Link Generation Rate** (`share_links_created / audits_completed`, target: **12–20%**)  
   Tracks whether the output feels actionable enough to justify pasting into Slack, a finance doc, or a PR review.
3. **Report → Next-Step Conversion Rate** (`(calls_booked + qualified_emails) / audits_completed`, target: **6–8%**)  
   Connects top-of-funnel audit utility directly to Meterline's revenue math (see `UNIT_ECONOMICS.md`), ensuring shared audits turn into real pipeline rather than idle pageviews.

## What to Instrument First
Keep tracking minimal and privacy-friendly (no raw prompts, no API keys—matching our FAQ promise):
- `audit_started` (property: `preset_used` or `custom`)
- `audit_completed` (properties: `lever_selected` — e.g., caching, batch/free-tier, same-provider upgrade; `estimated_savings_pct`)
- `share_link_created` (property: `scenario_hash`)
- `share_link_opened_external` (boolean: new visitor session != creator session)
- `cta_clicked` (property: `cta_location` — e.g., report footer, FAQ, header)

## What Number Would Make Us Change Direction
- **Audit Completion Rate < 10%** after **200+ targeted visitors:** Users are bouncing on inputs or distrusting the model—simplify to one-click presets or remove fields before driving more traffic.
- **Share-Link Generation Rate < 5%** across **100+ completed audits:** The output isn't compelling enough to send to a manager or finance—rework the report summary into a clearer "before vs. after margin" snapshot.
- **Report → Qualified Lead/Call < 1.5%** over **150–200 audits:** At our 0.2% margin economics, the funnel can't pay back founder/EM distribution time—either tighten the audience filter (Series A–B only), raise Meterline's ACV/packaging, or lean solely on automated in-product Meterline triggers.