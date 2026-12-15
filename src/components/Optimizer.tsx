"use client";
import { useRef, useState } from "react";
import type { Suggestion } from "@/lib/suggest";
import { submitIntake } from "@/app/actions/intake";
import { IntakeResult } from "@/schema";

const examples = [
  "We run a support bot on GPT-4-class models, about 40k chats a month, long system prompt, and a nightly job that tags 200k tickets.",
  "Our RAG assistant sends 8k tokens of context per question, around 100k questions a month on a large model.",
  "We summarise 50k call transcripts a week with a frontier model and post-process the output.",
];

type Status = "idle" | "loading" | "done" | "error";

export default function Optimizer() {
  const [input, setInput] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [cards, setCards] = useState<Suggestion[]>([]);
  const [lines, setLines] = useState<IntakeResult["lines"]>([]);
  const [error, setError] = useState("");
  const results = useRef<HTMLDivElement>(null);

  async function run() {
    setStatus("loading");
    setError("");
    try {
      const res = await fetch("/api/suggest", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ input }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Something went wrong.");
      setCards(data.suggestions);
      setStatus("done");
      requestAnimationFrame(() => results.current?.scrollIntoView({ behavior: "smooth", block: "start" }));
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong. Try again.");
      setStatus("error");
    }
  }

  async function getResponse() {
    setStatus("loading");
    setError("");
    try {
      const res = await submitIntake(input);
      if (!res.success) throw new Error(res.reason ?? "Something went wrong.");
      const data = res.data ?? [];
      console.log(data)
      setLines(data.lines);
      setStatus("done");
      requestAnimationFrame(() => results.current?.scrollIntoView({ behavior: "smooth", block: "start" }));
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong. Try again.");
      setStatus("error");
    }
  }

  return (
    <>
      <div className="receipt-wrap">
        <div className="receipt">
          <label htmlFor="setup" className="receipt-title">Your LLM setup</label>
          <textarea
            id="setup"
            rows={5}
            value={input}
            maxLength={2000}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Which models, how many requests a month, how long your prompts are, any batch jobs…"
          />
          <div className="chips" role="group" aria-label="Example setups">
            {examples.map((ex, i) => (
              <button key={i} type="button" className="chip" onClick={() => setInput(ex)}>
                Example {i + 1}
              </button>
            ))}
          </div>
          <button className="btn" onClick={getResponse} disabled={input.trim().length < 15 || status === "loading"}>
            {status === "loading" ? "Working it out…" : "Find savings"}
          </button>
          {status === "error" && <p className="error" role="alert">{error}</p>}
        </div>
      </div>

      <div ref={results} className="results" aria-live="polite">
        {status === "loading" && (
          <div className="grid" aria-hidden="true">
            {[0, 1, 2].map((i) => <div key={i} className="card skeleton" />)}
          </div>
        )}
        {status === "done" && (
          <>
            <h2 className="results-title">Where to cut first</h2>
            {/* <ul className="grid">
              {cards.map((c) => (
                <li key={c.id} className="card">
                  <span className="tag">{c.tag}</span>
                  <h3>{c.title}</h3>
                  <p>{c.body}</p>
                  <div className="card-foot">
                    <span className="saving">{c.saving}</span>
                    <span className="effort">{c.effort} effort</span>
                  </div>
                </li>
              ))}
            </ul> */}

            <ul className="grid">
              {lines.map((c, idx) => (
                <li key={idx} className="card">
                  <span className="tag">{c.label}</span>
                  <h3>{c.model}</h3>
                  <p>{c.quality}</p>
                  <div className="card-foot">
                    <span className="saving">{c.task}</span>
                    <span className="effort">{c.requestsPerMonth} </span>
                  </div>
                </li>
              ))}
            </ul> 
            <p className="note">Savings are directional estimates, not a quote. Test each change on your own data.</p>
          </>
        )}
      </div>
    </>
  );
}
