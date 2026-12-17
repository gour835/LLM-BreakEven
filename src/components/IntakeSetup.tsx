'use client';
import { getIntakeLines } from "@/app/actions/action";
import { IntakeResult } from "@/schema";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import IntakeForm from "./IntakeForm";

type Status = "idle" | "loading" | "done" | "error";
export default function IntakeSetup({ id }: { id: string }) {
    console.log(id);

    const [status, setStatus] = useState<Status>("idle");
    const [lines, setLines] = useState<IntakeResult["lines"]>([]);
    console.log(lines)

    const results = useRef<HTMLDivElement>(null);
    const router = useRouter();



    useEffect(() => {
        async function initialize() {
            const storedLines = localStorage.getItem(`intakeId-${id}`);

            if (storedLines) {
                setLines(JSON.parse(storedLines));
                return;
            }

            const response = await getIntakeLines(id);
            if (!response.success) {
                if (response.reason == 'not_found') {
                    // will change with toaster provider
                    alert('not Found, or something went wrong please try again')
                    router.push('/breakeven');
                } else {
                    console.log(response.reason);
                }
            }

            setLines(response.success && response.intakeLines ? response.intakeLines : []);
        }

        initialize();
    }, [id, router]);
    return (
        <main className="mx-auto flex max-w-5xl flex-col items-center px-6 pt-14 pb-20 sm:px-10 sm:pt-20">
            <section className="flex w-full flex-col items-center text-center">


                <h1 className="max-w-3xl bg-linear-to-b from-white via-white to-neutral-400 bg-clip-text text-4xl font-extrabold tracking-tight text-transparent sm:text-5xl md:text-6xl">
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

                            {/* <IntakeForm intakeLines={lines}/> */}

                            <IntakeForm
                                key={lines.length}
                                intakeLines={lines}
                                intakeId={id}
                            />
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
