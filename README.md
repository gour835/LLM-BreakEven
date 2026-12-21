# LLM-BreakEven

**Live App:** [https://llm-break-even.vercel.app/](https://llm-break-even.vercel.app/)  
**Repository:** [https://github.com/gour835/LLM-BreakEven](https://github.com/gour835/LLM-BreakEven)

LLM-BreakEven is an AI cost-optimization and break-even reporting tool built for Applied AI developers, engineering leads, and founders at B2B SaaS companies (primarily Series A–B). It turns a plain-English description of an LLM workload into a validated setup, deterministic cost/break-even calculations, and a shareable report comparing caching, batching, free-tier routing, and same-provider price revisions. Teams use it to catch margin erosion early and align with finance or leadership before making infrastructure changes.

## Demo & Screenshots

* **Demo Video:** `[Add Loom / YouTube demo video link here]`

| Prompt & Intake | Setup Validation | Shareable Break-Even Report |
| :---: | :---: | :---: |
| ![Prompt Intake Screen](docs/screenshots/prompt-intake.png) | ![Validation Form Screen](docs/screenshots/validation-form.png) | ![Break-Even Report Screen](docs/screenshots/report-view.png) |

*(Replace the image paths under `docs/screenshots/` with your actual captures before publishing.)*

## Quick Start

### 1. Install

```bash
git clone https://github.com/gour835/LLM-BreakEven.git
cd LLM-BreakEven
pnpm install
```

### 2. Environment Variables

Create a `.env` file in the project root with all the necessary key in .env.example


### 3. Run Locally


```bash
pnpm exec prisma generate
pnpm exec prisma migrate dev
pnpm dev
```

Open `http://localhost:3000` (and `/breakeven` for the calculator entry flow).


## Decisions

1. **Single AI call for parsing, deterministic code for math:** Gemini is used once to extract structured fields from the user's plain-English prompt, while all cost totals, break-even thresholds, and recommendations are computed deterministically—keeping latency predictable and preventing hallucinated pricing math.
2. **Persist raw prompts even on AI failure:** Every submission saves the raw prompt to the database before/regardless of AI errors, falling back to an empty validation form instead of dropping user input or blocking the flow.
3. **Prioritize same-provider re-pricing and free-tier nightly batching:** Practitioner feedback showed engineers rarely switch vendors on a whim, preferring newer/cheaper tiers from their existing setup or high-token free APIs paired with nightly batch jobs—so those levers are first-class in the model.
4. **Email-gated share URL creation:** Reports can be inspected immediately, while generating and persisting a shareable URL requires an email (with optional company details) to capture high-intent leads without adding upfront login friction.




https://github.com/user-attachments/assets/36b13d94-9cdb-4cd3-8913-b7bedc991d14




<img width="1918" height="966" alt="Screenshot 2026-12-21 143115" src="https://github.com/user-attachments/assets/7d1cf7a6-9d9e-403c-bf2d-32af82d8c8af" />

<img width="1918" height="961" alt="Screenshot 2026-12-21 143127" src="https://github.com/user-attachments/assets/04727d2a-2b89-47c9-b68e-21f2ac927a7f" />

<img width="1917" height="915" alt="Screenshot 2026-12-21 143152" src="https://github.com/user-attachments/assets/52c6136e-bd98-4c13-923f-200d9bcf2e2f" />

<img width="1918" height="915" alt="Screenshot 2026-12-21 143232" src="https://github.com/user-attachments/assets/dec2b8ae-c2ea-435c-9cfb-64200fa48ab4" />
