# UNIT_ECONOMICS.md — LLM-BreakEven

**Product:** [LLM-BreakEven](https://llm-break-even.vercel.app/)  
---

## 1. What a Converted Customer Is Worth to Meterline

There are two ways to read the **0.2% margin**—we model the conservative **per-conversion** figure alongside the resulting **annual contract value (ACV)** for a Series A–B SaaS customer:

* **Assumed customer spend/GMV processed (or annualized contract basis):** $\$500\text{/conversion}$ on the low end (single seat/tier upgrade) up to $\$500{,}000\text{/year}$ in monitored AI/billing volume per B2B account.
* **Margin rate:** $0.2\%$ ($0.002$) net margin per conversion.
* **Unit value per single $\$500$ conversion:**
  $$\$500 \times 0.002 = \$1.00$$
* **Annualized value per B2B customer (assuming $100$ qualifying conversions/month, or $\$600\text{k/yr}$ volume):**
  $$\$600{,}000 \times 0.002 = \$1{,}200\text{/yr gross margin (ACV equivalent)}$$
* **At 2-year average retention (LTV):**
  $$\$1{,}200 \times 2 = \$2{,}400\text{ LTV}$$

*Sanity check:* If your pricing is a flat SaaS subscription instead (e.g., $\$1{,}000\text{/mo}$ = $\$12{,}000\text{ ACV}$ at $80\%$ gross margin), LTV jumps to $\sim\$19{,}200$ over 24 months. The rest of this doc uses the **strict $0.2\%$ margin model** ($\mathbf{\$1{,}200\text{/yr}}$ / $\mathbf{\$2{,}400\text{ LTV}}$) so the math stays honest.

---

## 2. Customer Acquisition Cost (CAC) by GTM Channel

Even with **$\$0$ paid ad spend**, founder/EM time and inference costs are real CAC. Assumed blended founder/engineer time = $\$75\text{/hr}$; paid reasoning inference = $\$0.0045\text{/audit}$ (Gemini 3.8 Flash intro, 2k in / 800 out tokens).

| GTM Channel (Days 1–30) | Effort & Direct Cost | Est. Audits | Est. Paying Customers | Blended CAC |
| :--- | :--- | :---: | :---: | :---: |
| **Audit teardown posts (X / HN)** | 8 hrs ($\$$600) + $0.20$ API | 45 | 2 | **$\$300$** |
| **Tool-swap replies (Reddit / Discord)** | 10 hrs ($\$750$) + $0.25$ API | 55 | 2 | **$\$375$** |
| **Founder / EM DMs (60 outreach)** | 6 hrs ($\$450$) + $0.18$ API | 40 | 3 | **$\$150$** |
| **OSS / boilerplate README embeds** | 4 hrs ($\$300$) + $0.14$ API | 30 | 1 | **$\$300$** |
| **Meterline-exclusive margin alerts** | Automated (negligible incremental) | 200+ | 10+ | **$<\$50$** |

*Note:* On the **local Gemini free tier**, direct API cost is $\$0.00$, leaving only labor/distribution cost.

---

## 3. Funnel Conversion Rates Needed to Break Even

From **Audit Report $\rightarrow$ Call Booked $\rightarrow$ Paying Customer**:

* **Break-even constraint:** $\text{CAC} \le \text{LTV}$ (and ideally $\text{LTV:CAC} \ge 3\text{x}$, meaning **$\text{CAC} \le \$800$**).
* **Blended organic cost per completed audit:**
  $$\frac{\$2{,}100\text{ (28 hrs labor)} + \$0.77\text{ (API)}}{170\text{ audits}} \approx \mathbf{\$12.36\text{ / audit}}$$
* **Required overall Audit $\rightarrow$ Paying Customer rate:**
  * To **break even** ($\text{CAC} = \$2{,}400$): $\frac{\$12.36}{\$2{,}400} \approx \mathbf{0.52\%}$
  * For **healthy $3\text{x}$ LTV:CAC** ($\text{CAC} = \$800$): $\frac{\$12.36}{\$800} \approx \mathbf{1.55\%}$

**Funnel split that hits $\mathbf{1.55\%}$ overall:**
* **Report $\rightarrow$ Call Booked:** $\mathbf{6\%\text{–}8\%}$ (roughly 10–14 calls per 170 audits)
* **Call Booked $\rightarrow$ Paying Customer:** $\mathbf{20\%\text{–}25\%}$ (roughly 2–3 customers per 10–12 calls)
* **Net Audit $\rightarrow$ Paying Customer:** $0.07 \times 0.22 = \mathbf{1.54\%}$

---

## 4. What Must Be True to Drive $1M ARR in 18 Months

Under the **$0.2\%$ margin model**, getting to $\mathbf{\$1{,}000{,}000\text{ ARR}}$ requires:

* **Customers needed (at $\$1{,}200\text{ ARR/customer}$):**
  $$\frac{\$1{,}000{,}000}{\$1{,}200} = \mathbf{834\text{ active paying customers}}$$
* **Monthly pace over 18 months:** $\sim\mathbf{46\text{ net-new customers/month}}$ (ignoring churn; $\sim55\text{/mo}$ assuming $1.5\%$ monthly logo churn).
* **Audits needed per month (at $2\%$ Audit $\rightarrow$ Paying rate):**
  $$\frac{55}{0.02} = \mathbf{2{,}750\text{ completed audits/month}}$$

**The 3 things that must be true:**
1. **Meterline’s in-product trigger does the heavy lifting:** Manual DMs and Reddit replies won’t scale to $2{,}750$ audits/month. The automated **Margin-at-Risk share link** inside Meterline must generate $\ge 60\%$ of total audits at $<\$50$ CAC.
2. **Higher ACV or higher take-rate:** Pure $0.2\%$ on $\$500$ one-off conversions will never reach $\$1\text{M ARR}$ in 18 months—it would take $1{,}000{,}000$ conversions. Either customers must process **$\$500\text{k+/yr}$** in volume, **or** Meterline must capture a higher SaaS fee/tier ($5\times\text{–}10\times$ higher ACV cuts required customer count from $834$ down to $83\text{–}167$).
3. **Zero runaway inference spend:** Caching repeated workload presets and capping unauthenticated audit runs keeps free-user API burn under $\$25\text{/mo}$ at $2{,}750$ audits (at $\$0.0045\text{/run}$, uncached cost is only $\sim\$12.38\text{/mo}$).