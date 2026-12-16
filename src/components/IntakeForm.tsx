'use client';
import { IntakeResult } from "@/schema";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";

type Status = "idle" | "loading" | "done" | "error";
export default function IntakeForm({ id }: { id: string }) {
    console.log(id);
    const [input, setInput] = useState("");
    const [status, setStatus] = useState<Status>("idle");
    const [lines, setLines] = useState<IntakeResult["lines"]>([]);
    const [error, setError] = useState("");
    const results = useRef<HTMLDivElement>(null);
    const router = useRouter();
    const task = ['chat', 'classification_extraction', 'summarisation', 'code_generation', 'rag_qa', 'agentic', 'unknown',]
    const quality = ['must_stay_frontier', 'good_enough', 'cheapest_that_works',]


useEffect(() => {
    const IntakeId = sessionStorage.getItem('intakeId');
    if (IntakeId !== id) {
        router.replace("/breakeven");
        return;
    }
}, [id, router]);
return (
    <main className="mx-auto flex max-w-5xl flex-col items-center px-6 pt-14 pb-20 sm:px-10 sm:pt-20">
        <section className="flex w-full flex-col items-center text-center">


            <h1 className="max-w-3xl bg-gradient-to-b from-white via-white to-neutral-400 bg-clip-text text-4xl font-extrabold tracking-tight text-transparent sm:text-5xl md:text-6xl">
                Find out what your LLM bill is made of.
            </h1>

            <p className="mt-4 max-w-2xl text-base leading-relaxed text-neutral-400 sm:text-lg">
                Describe your setup in a sentence. Get a cost breakdown and the changes that shrink it.
            </p>

            <div className="mt-10 w-full">
                <div className="mx-auto w-full max-w-3xl">
                    <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-white/[0.04] p-6 shadow-2xl shadow-black/60 backdrop-blur-xl sm:p-8">
                        {/* Subtle top gradient hairline */}
                        <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-pink-500/50 via-blue-500/50 to-transparent"
                        />

                        <h4 className="bg-linear-to-b from-amber-50 via-amber-500 to-neutral-400 bg-clip-text text-2xl font-extrabold tracking-tight text-transparent sm:text-5xl md:text-4xl"> Your LLM setup</h4>

                        <section>
                            <div className="text-left">
                                <label
                                    htmlFor="lable"
                                    className="text-sm font-semibold tracking-wide text-white sm:text-base"
                                >
                                    Your LLM lable
                                </label>
                            </div>

                            <input
                                id="lable"
                                value={input}
                                maxLength={2000}
                                onChange={(e) => setInput(e.target.value)}
                                placeholder="eg. support bot"
                                className="mt-3 w-full resize-y rounded-2xl border border-white/10 bg-black/50 p-4 text-sm leading-relaxed text-white placeholder-neutral-500 transition-colors focus:border-blue-500/60 focus:bg-black/70 focus:ring-2 focus:ring-blue-500/20 focus:outline-none sm:text-base"
                            />

                        </section>

                        <section>
                            <div className="text-left">
                                <label
                                    htmlFor="model"
                                    className="text-sm font-semibold tracking-wide text-white sm:text-base"
                                >
                                    Model
                                </label>
                            </div>

                            <input
                                id="model"
                                value={input}
                                maxLength={2000}
                                onChange={(e) => setInput(e.target.value)}
                                placeholder="eg. gemini-3.5-pro"
                                className="mt-3 w-full resize-y rounded-2xl border border-white/10 bg-black/50 p-4 text-sm leading-relaxed text-white placeholder-neutral-500 transition-colors focus:border-blue-500/60 focus:bg-black/70 focus:ring-2 focus:ring-blue-500/20 focus:outline-none sm:text-base"
                            />

                        </section>

                        <section>
                            <div className="text-left">
                                <label
                                    htmlFor="provider"
                                    className="text-sm font-semibold tracking-wide text-white sm:text-base"
                                >
                                    Provider
                                </label>
                            </div>

                            <input
                                id="provider"
                                value={input}
                                maxLength={2000}
                                onChange={(e) => setInput(e.target.value)}
                                placeholder="eg. gemini-3.5-pro"
                                className="mt-3 w-full resize-y rounded-2xl border border-white/10 bg-black/50 p-4 text-sm leading-relaxed text-white placeholder-neutral-500 transition-colors focus:border-blue-500/60 focus:bg-black/70 focus:ring-2 focus:ring-blue-500/20 focus:outline-none sm:text-base"
                            />

                        </section>

                        <section>
                            <div className="text-left">
                                <label
                                    htmlFor="requests-per-month"
                                    className="text-sm font-semibold tracking-wide text-white sm:text-base"
                                >
                                    Requests Per Month
                                </label>
                            </div>

                            <input
                                id="requests-per-month"
                                type="number"
                                min={1}
                                value={input}
                                maxLength={2000}
                                onChange={(e) => setInput(e.target.value)}
                                placeholder="eg. 500000"
                                className="mt-3 w-full resize-y rounded-2xl border border-white/10 bg-black/50 p-4 text-sm leading-relaxed text-white placeholder-neutral-500 transition-colors focus:border-blue-500/60 focus:bg-black/70 focus:ring-2 focus:ring-blue-500/20 focus:outline-none sm:text-base"
                            />

                        </section>
                        <section>
                            <div className="text-left">
                                <label
                                    htmlFor="average-input-tokens"
                                    className="text-sm font-semibold tracking-wide text-white sm:text-base"
                                >
                                    Average Input Tokens
                                </label>
                            </div>

                            <input
                                id="average-input-tokens"
                                type="number"
                                value={input}
                                maxLength={2000}
                                onChange={(e) => setInput(e.target.value)}
                                placeholder="eg. 1200"
                                className="mt-3 w-full resize-y rounded-2xl border border-white/10 bg-black/50 p-4 text-sm leading-relaxed text-white placeholder-neutral-500 transition-colors focus:border-blue-500/60 focus:bg-black/70 focus:ring-2 focus:ring-blue-500/20 focus:outline-none sm:text-base"
                            />

                        </section>
                        <section>
                            <div className="text-left">
                                <label
                                    htmlFor="average-output-tokens"
                                    className="text-sm font-semibold tracking-wide text-white sm:text-base"
                                >
                                    Average Output Tokens
                                </label>
                            </div>

                            <input
                                id="average-output-tokens"
                                type="number"
                                value={input}
                                maxLength={2000}
                                onChange={(e) => setInput(e.target.value)}
                                placeholder="eg. 3000"
                                className="mt-3 w-full resize-y rounded-2xl border border-white/10 bg-black/50 p-4 text-sm leading-relaxed text-white placeholder-neutral-500 transition-colors focus:border-blue-500/60 focus:bg-black/70 focus:ring-2 focus:ring-blue-500/20 focus:outline-none sm:text-base"
                            />

                        </section>
                        <section>
                            <div className="text-left">
                                <label
                                    htmlFor="task"
                                    className="text-sm font-semibold tracking-wide text-white sm:text-base"
                                >
                                    Task
                                </label>
                            </div>

                            <select
                                name="task"
                                className="mt-3 w-full resize-y rounded-2xl border border-white/10 bg-black/50 p-4 text-sm leading-relaxed text-white placeholder-neutral-500 transition-colors focus:border-blue-500/60 focus:bg-black/70 focus:ring-2 focus:ring-blue-500/20 focus:outline-none sm:text-base"
                            >
                                {task.map((t, idx) => {
                                    return (
                                        <option value={t} key={idx}>{t}</option>

                                    )
                                })}
                            </select>

                        </section>
                        <section>
                            <div className="text-left">
                                <label
                                    htmlFor="quality"
                                    className="text-sm font-semibold tracking-wide text-white sm:text-base"
                                >
                                    Quality
                                </label>
                            </div>

                            <select
                                name="quality"
                                className="mt-3 w-full resize-y rounded-2xl border border-white/10 bg-black/50 p-4 text-sm leading-relaxed text-white placeholder-neutral-500 transition-colors focus:border-blue-500/60 focus:bg-black/70 focus:ring-2 focus:ring-blue-500/20 focus:outline-none sm:text-base"
                            >
                                {quality.map((t, idx) => {
                                    return (
                                        <option value={t} key={idx}>{t}</option>

                                    )
                                })}
                            </select>

                        </section>

                        <section>
                            <div className="text-left">
                                <label
                                    htmlFor="repeated-prefix-share"
                                    className="text-sm font-semibold tracking-wide text-white sm:text-base"
                                >
                                    Repeated Prifix Share
                                </label>
                            </div>

                            <input
                                id="repeated-prefix-share"
                                type="number"
                                value={input}
                                maxLength={2000}
                                onChange={(e) => setInput(e.target.value)}
                                placeholder="eg. 1000"
                                className="mt-3 w-full resize-y rounded-2xl border border-white/10 bg-black/50 p-4 text-sm leading-relaxed text-white placeholder-neutral-500 transition-colors focus:border-blue-500/60 focus:bg-black/70 focus:ring-2 focus:ring-blue-500/20 focus:outline-none sm:text-base"
                            />

                        </section>
                        <section>
                            <div className="text-left">
                                <label
                                    htmlFor="batchable-share"
                                    className="text-sm font-semibold tracking-wide text-white sm:text-base"
                                >
                                    Batchable Share
                                </label>
                            </div>

                            <input
                                id="batchable-share"
                                type="number"
                                value={input}
                                maxLength={2000}
                                onChange={(e) => setInput(e.target.value)}
                                placeholder="eg. 1000"
                                className="mt-3 w-full resize-y rounded-2xl border border-white/10 bg-black/50 p-4 text-sm leading-relaxed text-white placeholder-neutral-500 transition-colors focus:border-blue-500/60 focus:bg-black/70 focus:ring-2 focus:ring-blue-500/20 focus:outline-none sm:text-base"
                            />

                        </section>

                        <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                            <div
                                className="flex flex-wrap items-center gap-2"
                                role="group"
                                aria-label="Example setups"
                            >

                            </div>

                            <button
                                // onClick={getResponse}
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



                            {/* <ul className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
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
                                </ul> */}


                        </>
                    )}
                </div>
            </div>
        </section>
    </main>
)
}
