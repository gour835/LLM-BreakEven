# REFLECTION.md — LLM-BreakEven

**Project:** [LLM-BreakEven](https://llm-break-even.vercel.app/)

## 1. The Hardest Bug I Hit (and How I Found It)

* **The bug:** A React hydration mismatch on `/share/[id]` inside `CostReportView` (`+ 100,000` vs. `- 1,00,000`), where the SSR HTML rendered Indian numbering (`en-IN`) and the browser rendered US numbering (`en-US`).
* **What I suspected:** At first, hydration errors usually make you suspect a `typeof window !== 'undefined'` branch, a `Date.now()` / `Math.random()` call, or invalid HTML nesting.
* **What I tried:** Traced the component tree down to the exact `<span>` inside `CostReportView` where token counts were mapped and rendered.
* **What worked:** Looking at the diff (`100,000` vs. `1,00,000`) made it obvious that `.toLocaleString()` without an explicit locale was inheriting Node's server locale (`en-IN`) on the server and the browser's locale (`en-US`) on the client. Passing an explicit `'en-US'` locale to `.toLocaleString('en-US')` locked both environments to the exact same output.

## 3. How I Used AI Coding Tools

* **Which ones & for what:** Used Gemini to debug the error which were new to me or were very messy, used help for recomendationg logic and Ui for validation form.
* **What I didn't trust them with:** Verifying real customer insights, final business/margin assumptions, or inspecting my live repository structure blindly—I kept all real interview notes and final architectural truth anchored to what I actually built and heard.
* **One time it was wrong and I caught it:** while making schema and iterationg throught and prisma object, it showed the mismatch code, but I have already used and visited the docs page of prisma I caught it instantly.

## 4. Self-Rating (1–10)

* **Discipline — [8]/10:** [starteed early, build for more the 2-3 hours in a day, spended the rest of the time learing about the required stuff]
* **Code Quality — [8]/10:** [esling parser confirmed it is following the good practice]
* **Design Sense — [6]/10:** [followed an older design with root, main, validation form page, reports/share page]
* **Problem-Solving — [7]/10:** [the math and recomendations was very tough needed continous help form AI agents]
* **Product Thinking — [6]/10:** [I just love coding and building complicated things, but targeting specific role and audience is very difficult]