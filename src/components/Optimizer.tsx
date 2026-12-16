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
  <div className="mx-auto w-full max-w-3xl text-left">
    <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-white/[0.04] p-6 shadow-2xl shadow-black/60 backdrop-blur-xl sm:p-8">
      {/* Subtle top gradient hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-pink-500/50 via-blue-500/50 to-transparent"
      />

      <div className="flex items-center justify-between gap-2">
        <label
          htmlFor="setup"
          className="text-sm font-semibold tracking-wide text-white sm:text-base"
        >
          Your LLM setup
        </label>
        <span className="font-mono text-xs text-neutral-500">
          {input.length} / 2000
        </span>
      </div>

      <textarea
        id="setup"
        rows={5}
        value={input}
        maxLength={2000}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Which models, how many requests a month, how long your prompts are, any batch jobs…"
        className="mt-3 w-full resize-y rounded-2xl border border-white/10 bg-black/50 p-4 text-sm leading-relaxed text-white placeholder-neutral-500 transition-colors focus:border-blue-500/60 focus:bg-black/70 focus:ring-2 focus:ring-blue-500/20 focus:outline-none sm:text-base"
      />

      <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div
          className="flex flex-wrap items-center gap-2"
          role="group"
          aria-label="Example setups"
        >
          <span className="mr-1 text-xs text-neutral-500">Try:</span>
          {examples.map((ex, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setInput(ex)}
              className="cursor-pointer rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs font-medium text-neutral-300 transition-all hover:border-white/25 hover:bg-white/10 hover:text-white active:scale-95"
            >
              Example {i + 1}
            </button>
          ))}
        </div>

        <button
          onClick={getResponse}
          disabled={input.trim().length < 15 || status === "loading"}
          className="inline-flex cursor-pointer items-center justify-center rounded-xl bg-gradient-to-r from-pink-500 via-blue-600 to-orange-500 px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-500/20 transition-all hover:brightness-110 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-40 disabled:shadow-none"
        >
          {status === "loading" ? "Working it out…" : "Find savings"}
        </button>
      </div>

      {status === "error" && (
        <p
          role="alert"
          className="mt-4 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300"
        >
          {error}
        </p>
      )}
    </div>
  </div>

  <div
    ref={results}
    className="mt-14 w-full text-left"
    aria-live="polite"
  >
    {status === "loading" && (
      <div
        className="grid grid-cols-1 gap-5 md:grid-cols-3"
        aria-hidden="true"
      >
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="h-48 animate-pulse rounded-2xl border border-white/10 bg-white/[0.04] p-6"
          />
        ))}
      </div>
    )}

    {status === "done" && (
      <>
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-xl font-bold tracking-tight text-white sm:text-2xl">
            Where to cut first
          </h2>
          <span className="rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300">
            Audit ready
          </span>
        </div>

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

        <ul className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {lines.map((c, idx) => (
            <li
              key={idx}
              className="group flex flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-md transition-all hover:border-white/20 hover:bg-white/[0.06]"
            >
              <div>
                <span className="inline-block rounded-full border border-blue-400/25 bg-blue-500/10 px-2.5 py-0.5 text-xs font-medium text-blue-300">
                  {c.label}
                </span>

                <h3 className="mt-3 text-lg font-bold tracking-tight text-white">
                  {c.model}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-neutral-400">
                  {c.quality}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between gap-3 border-t border-white/10 pt-4 text-xs">
                <span className="font-semibold text-orange-300">
                  {c.task}
                </span>
                <span className="rounded-md bg-white/5 px-2 py-1 font-mono text-neutral-300">
                  {c.requestsPerMonth}
                </span>
              </div>
            </li>
          ))}
        </ul>

        {/* <p className="mt-6 text-center text-xs text-neutral-500">
          Savings are directional estimates, not a quote. Test each change on your own data.
        </p> */}
      </>
    )}
  </div>
</>
  );
}
