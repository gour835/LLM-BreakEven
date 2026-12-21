"use client";

import { useActionState, useState } from "react";
import { SUPPORTED_MODELS, type IntakeResult } from "@/schema";
import { submitIntake } from "@/app/actions/action";

type LineItem = IntakeResult["lines"][number];

type ActionState = {
    error?: string;
    data?: unknown;
    lines?: IntakeResult["lines"];
};

const TASKS = [
    "chat",
    "classification_extraction",
    "summarisation",
    "code_generation",
    "rag_qa",
    "agentic",
    "unknown",
] as const;

const QUALITIES = [
    "must_stay_frontier",
    "good_enough",
    "cheapest_that_works",
] as const;

const PROVIDERS = [
    "openai",
    "anthropic",
    "google",
    "deepseek",
    "llama_groq",
    "unknown"
] as const;

export default function IntakeForm({
    intakeLines,
    intakeId
}: {
    intakeLines: IntakeResult["lines"];
    intakeId: string;

}) {

    const [lines, setLines] = useState<IntakeResult["lines"]>(() => intakeLines);

    const [state, formAction, isPending] = useActionState<ActionState, FormData>(
        submitIntake,
        {}
    );

    function updateLine<K extends keyof LineItem>(
        index: number,
        field: K,
        value: LineItem[K]
    ) {
        setLines((prev) =>
            prev.map((item, i) => (i === index ? { ...item, [field]: value } : item))
        );
    }

    const [expandedIdx, setExpandedIdx] = useState<number | null>(0);

    const toggleLine = (idx: number) => {
        setExpandedIdx((prev) => (prev === idx ? null : idx));
    };

    const removeLine = (idx: number) => {
        setLines((prev) => prev.filter((_, i) => i !== idx));
        setExpandedIdx((prev) => {
            if (prev === idx) return null;
            if (prev !== null && prev > idx) return prev - 1;
            return prev;
        });
    };

    const addLine = () => {
        const emptyLine: LineItem = {
            label: "",
            provider: "unknown",
            model: "unknown",
            requestsPerMonth: 0,
            avgInputTokens: 0,
            avgOutputTokens: 0,
            task: null,
            quality: "cheapest_that_works",
            repeatedPrefixShare: 0,
            batchableShare: 0,
            inferredFields: [],
        };
        setLines((prev) => {
            const next = [...prev, emptyLine];
            setExpandedIdx(next.length - 1);
            return next;
        });
    };


    return (
        <form action={formAction} className="space-y-6">
            <h4 className="bg-linear-to-b from-amber-50 via-amber-500 to-neutral-400 bg-clip-text text-2xl font-extrabold tracking-tight text-transparent sm:text-4xl">
                Your LLM setup
            </h4>
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-amber-500 bg-amber-500/10 px-4 py-2.5 text-xs text-white">
                <div className="flex items-center gap-2">

                    <span>
                        <strong>Inferred fields</strong> are marked with a dashed amber
                        <span className=" bg-amber-500/25 border border-dashed border-amber-500 rounded m-1 py-0.5 px-2">
                            border.

                        </span>
                    </span>
                </div>
            </div>

            {/* Sends all 3-4 lines as JSON to the action */}
            <input type="hidden" name="lines" value={JSON.stringify(lines)} />
            <input type="hidden" name="intakeId" value={intakeId} />

            <div className="space-y-3">

                {lines.map((line, idx) => {
                    const isOpen = expandedIdx === idx;
                    const inputClass = `mt-1.5 w-full rounded-xl border border-white/10 bg-black/50 px-3.5 py-2.5 text-sm text-white placeholder-neutral-500 transition-colors focus:border-blue-500/60 focus:bg-black/70 focus:outline-none focus:ring-2 focus:ring-blue-500/20`;
                    const inferredClass = `mt-1.5 w-full rounded-xl border border-dashed border-amber-500 bg-black/50 px-3.5 py-2.5 text-sm text-white placeholder-neutral-500 transition-colors focus:border-blue-500/60 focus:bg-black/70 focus:outline-none focus:ring-2 focus:ring-blue-500/20`;
                    const labelClass =
                        "block text-xs font-medium uppercase tracking-wider text-neutral-400";

                    return (
                        <div
                            key={idx}
                            className={`overflow-hidden rounded-2xl border transition-colors ${isOpen
                                ? "border-blue-500/40 bg-white/3 shadow-lg shadow-blue-950/20"
                                : "border-white/10 bg-white/1.5 hover:border-white/20"
                                }`}
                        >
                            {/* Compact Summary Header (Always visible) */}
                            <div
                                role="button"
                                tabIndex={0}
                                onClick={() => toggleLine(idx)}
                                onKeyDown={(e) => {
                                    if (e.key === "Enter" || e.key === " ") {
                                        e.preventDefault();
                                        toggleLine(idx);
                                    }
                                }}
                                className="flex cursor-pointer items-center justify-between gap-3 px-4 py-3.5 select-none"
                            >
                                <div className="flex min-w-0 flex-wrap items-center gap-2.5">
                                    {/* Number badge */}
                                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-amber-500/15 text-xs font-bold text-amber-400">
                                        {idx + 1}
                                    </span>

                                    {/* Line label */}
                                    <span className="truncate text-sm font-semibold text-white">
                                        {line.label?.trim() || "Untitled setup"}
                                    </span>

                                    {/* Scannable metadata pills */}
                                    <div className="hidden flex-wrap items-center gap-1.5 sm:flex">
                                        {line.model && (
                                            <span className="rounded-md border border-white/10 bg-black/40 px-2 py-0.5 text-[11px] font-medium text-neutral-300">
                                                {line.model}
                                            </span>
                                        )}
                                        {line.requestsPerMonth ? (
                                            <span className="rounded-md border border-white/10 bg-black/40 px-2 py-0.5 text-[11px] text-neutral-400">
                                                {Number(line.requestsPerMonth).toLocaleString('en-US')} req/mo
                                            </span>
                                        ) : null}
                                        {line.task && line.task !== "unknown" && (
                                            <span className="rounded-md border border-blue-500/20 bg-blue-500/10 px-2 py-0.5 text-[11px] text-blue-300">
                                                {line.task.replaceAll("_", " ")}
                                            </span>
                                        )}
                                    </div>
                                </div>

                                <div className="flex shrink-0 items-center gap-2">


                                    {lines.length && idx < 3 &&
                                        <button
                                            type="button"
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                addLine();
                                            }}
                                            aria-label={`Remove line ${idx + 1}`}
                                            className="rounded-lg px-2 py-1 text-xs font-medium text-neutral-500 transition-colors hover:bg-blue-500/15 hover:text-blue-400"
                                        >
                                            Add
                                        </button>
                                    }

                                    {lines.length > 0 && idx != 0 && (
                                        <button
                                            type="button"
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                removeLine(idx);
                                            }}
                                            aria-label={`Remove line ${idx + 1}`}
                                            className="rounded-lg px-2 py-1 text-xs font-medium text-neutral-500 transition-colors hover:bg-red-500/15 hover:text-red-400"
                                        >
                                            Remove
                                        </button>
                                    )}

                                    {/* Chevron indicator */}
                                    <svg
                                        className={`h-4 w-4 text-neutral-400 transition-transform duration-200 ${isOpen ? "rotate-180 text-white" : ""
                                            }`}
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        stroke="currentColor"
                                        strokeWidth={2}
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            d="M19 9l-7 7-7-7"
                                        />
                                    </svg>
                                </div>
                            </div>

                            {/* Expandable Form Fields */}
                            {isOpen && (
                                <div className="space-y-4 border-t border-white/10 px-4 pb-5 pt-4">
                                    {/* Row 1: Identity */}
                                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                                        <div>
                                            <label htmlFor={`label-${idx}`} className={labelClass}>
                                                Label
                                            </label>
                                            <input
                                                id={`label-${idx}`}
                                                value={line.label ?? ""}
                                                maxLength={100}
                                                onChange={(e) => updateLine(idx, "label", e.target.value)}
                                                placeholder="eg. support bot"
                                                className={inputClass}
                                            />
                                        </div>

                                        <div>
                                            <label htmlFor={`model-${idx}`} className={labelClass}>
                                                Model
                                            </label>
                                            <select
                                                id={`model-${idx}`}
                                                value={line.model ?? ""}
                                                onChange={(e) =>
                                                    updateLine(
                                                        idx,
                                                        "model",
                                                        (e.target.value || undefined) as LineItem["model"]
                                                    )
                                                }
                                                className={line.inferredFields.includes('model') ? inferredClass : inputClass}
                                            >
                                                <option value="">Select Model</option>
                                                {SUPPORTED_MODELS.map((model, modelIdx) => (
                                                    <option key={modelIdx} value={model}>
                                                        {model}
                                                    </option>
                                                ))}
                                            </select>
                                        </div>

                                        <div>
                                            <label htmlFor={`provider-${idx}`} className={labelClass}>
                                                Provider
                                            </label>

                                            <select
                                                id={`model-${idx}`}
                                                value={line.provider ?? ""}
                                                onChange={(e) =>
                                                    updateLine(
                                                        idx,
                                                        "provider",
                                                        (e.target.value || undefined) as LineItem["provider"]
                                                    )
                                                }
                                                className={line.inferredFields.includes('provider') ? inferredClass : inputClass}
                                            >
                                                <option value="">Select Model</option>
                                                {PROVIDERS.map((model, modelIdx) => (
                                                    <option key={modelIdx} value={model}>
                                                        {model}
                                                    </option>
                                                ))}
                                            </select>
                                        </div>
                                    </div>

                                    {/* Row 2: Volume & Tokens */}
                                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                                        <div>
                                            <label
                                                htmlFor={`requests-per-month-${idx}`}
                                                className={labelClass}
                                            >
                                                Requests / Month
                                            </label>
                                            <input
                                                id={`requests-per-month-${idx}`}
                                                type="number"
                                                min={1}
                                                value={line.requestsPerMonth ?? 1}
                                                onChange={(e) =>
                                                    updateLine(
                                                        idx,
                                                        "requestsPerMonth",
                                                        Number(e.target.value) || 0
                                                    )
                                                }
                                                placeholder="eg. 500000"
                                                className={line.inferredFields.includes('requestsPerMonth') ? inferredClass : inputClass}
                                            />
                                        </div>

                                        <div>
                                            <label
                                                htmlFor={`avg-input-tokens-${idx}`}
                                                className={labelClass}
                                            >
                                                Avg Input Tokens
                                            </label>
                                            <input
                                                id={`avg-input-tokens-${idx}`}
                                                type="number"
                                                min={1}
                                                value={line.avgInputTokens ?? 1}
                                                onChange={(e) =>
                                                    updateLine(
                                                        idx,
                                                        "avgInputTokens",
                                                        Number(e.target.value) || 0
                                                    )
                                                }
                                                placeholder="eg. 1200"
                                                className={line.inferredFields.includes('avgInputTokens') ? inferredClass : inputClass}
                                            />
                                        </div>

                                        <div>
                                            <label
                                                htmlFor={`avg-output-tokens-${idx}`}
                                                className={labelClass}
                                            >
                                                Avg Output Tokens
                                            </label>
                                            <input
                                                id={`avg-output-tokens-${idx}`}
                                                type="number"
                                                min={1}
                                                value={line.avgOutputTokens ?? 1}
                                                onChange={(e) =>
                                                    updateLine(
                                                        idx,
                                                        "avgOutputTokens",
                                                        Number(e.target.value) || 0
                                                    )
                                                }
                                                placeholder="eg. 3000"
                                                className={line.inferredFields.includes('avgOutputTokens') ? inferredClass : inputClass}
                                            />
                                        </div>
                                    </div>

                                    {/* Row 3: Classification & Optimization */}
                                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                                        <div>
                                            <label htmlFor={`task-${idx}`} className={labelClass}>
                                                Task
                                            </label>
                                            <select
                                                id={`task-${idx}`}
                                                value={line.task ?? "unknown"}
                                                onChange={(e) =>
                                                    updateLine(idx, "task", e.target.value as LineItem["task"])
                                                }
                                                className={line.inferredFields.includes('task') ? inferredClass : inputClass}
                                            >
                                                {TASKS.map((t) => (
                                                    <option value={t} key={t}>
                                                        {t.replaceAll("_", " ")}
                                                    </option>
                                                ))}
                                            </select>
                                        </div>

                                        <div>
                                            <label htmlFor={`quality-${idx}`} className={labelClass}>
                                                Quality
                                            </label>
                                            <select
                                                id={`quality-${idx}`}
                                                value={line.quality ?? ""}
                                                onChange={(e) =>
                                                    updateLine(
                                                        idx,
                                                        "quality",
                                                        (e.target.value || undefined) as LineItem["quality"]
                                                    )
                                                }
                                                className={line.inferredFields.includes('quality') ? inferredClass : inputClass}
                                            >
                                                <option value="">Select Quality</option>
                                                {QUALITIES.map((q) => (
                                                    <option value={q} key={q}>
                                                        {q.replaceAll("_", " ")}
                                                    </option>
                                                ))}
                                            </select>
                                        </div>

                                        <div>
                                            <label
                                                htmlFor={`repeated-prefix-share-${idx}`}
                                                className={labelClass}
                                            >
                                                Repeated Prefix Share
                                            </label>
                                            <input
                                                id={`repeated-prefix-share-${idx}`}
                                                type="number"
                                                min={0}
                                                max={1}
                                                step='0.1'
                                                value={line.repeatedPrefixShare ?? 0}
                                                onChange={(e) =>
                                                    updateLine(
                                                        idx,
                                                        "repeatedPrefixShare",
                                                        Number(e.target.value) || 0
                                                    )
                                                }
                                                className={line.inferredFields.includes('repeatedPrefixShare') ? inferredClass : inputClass}
                                            />
                                        </div>

                                        <div>
                                            <label
                                                htmlFor={`batchable-share-${idx}`}
                                                className={labelClass}
                                            >
                                                Batchable Share
                                            </label>
                                            <input
                                                id={`batchable-share-${idx}`}
                                                type="number"
                                                min={0}
                                                max={1}
                                                step='0.1'
                                                value={line.batchableShare ?? 0}
                                                onChange={(e) =>
                                                    updateLine(
                                                        idx,
                                                        "batchableShare",
                                                        Number(e.target.value) || 0
                                                    )
                                                }
                                                className={line.inferredFields.includes('batchableShare') ? inferredClass : inputClass}
                                            />
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>

            <div className="mt-4 flex justify-end">
                <button
                    type="submit"
                    disabled={isPending || lines.length === 0}
                    className="inline-flex cursor-pointer items-center justify-center rounded-xl bg-linear-to-r from-blue-800 via-blue-600 to-blue-800 px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-500/20 transition-all hover:brightness-110 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-40"
                >
                    {isPending ? "Working it out…" : "Find savings"}
                </button>
            </div>

            {state.error && (
                <p
                    role="alert"
                    className="mt-4 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300"
                >
                    {state.error}
                </p>
            )}
        </form>
    );
}