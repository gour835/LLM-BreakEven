"use client";

import { FullCostReportData } from "@/app/actions/action";
import { useEffect } from "react";


const usd = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 2,
});

function formatMoney(value: number | null) {
    if (value == null) return "N/A";
    return usd.format(value);
}

const TIER_BADGE: Record<string, string> = {
    flagship: "bg-purple-500/15 text-purple-300 border-purple-500/30",
    mid: "bg-sky-500/15 text-sky-300 border-sky-500/30",
    small: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30",
};

export function CostReportView({ id, report }: { id: string, report: FullCostReportData }) {
    useEffect(() => {
        async function clearLocalStorage() {
            localStorage.removeItem(`intakeLines-${id}`);
        }
        clearLocalStorage();
    }, [id])
    const { headlines, leverTotals, lines, committedDiscountRate } = report;

    const savingsPct =
        headlines.currentMonthlySpend > 0
            ? Math.round((headlines.monthlySavings / headlines.currentMonthlySpend) * 100)
            : 0;

    const levers = [
        { label: "Model Downgrade", value: leverTotals.downgrade, color: "bg-sky-500" },
        { label: "Small-Model Routing", value: leverTotals.routing, color: "bg-emerald-500" },
        { label: "Prompt Caching", value: leverTotals.caching, color: "bg-amber-500" },
        { label: "Batch Pricing", value: leverTotals.batch, color: "bg-violet-500" },
        {
            label: `Committed (${Math.round(committedDiscountRate * 100)}%)`,
            value: leverTotals.committed,
            color: "bg-rose-500",
        },
    ];
    const maxLever = Math.max(...levers.map((l) => l.value), 1);

    return (
        <div className="mx-auto max-w-6xl space-y-8 px-4 py-8 text-zinc-100">
            {/* Header */}
            <div className="space-y-1">
                <p className="text-xs font-medium uppercase tracking-wider text-zinc-400">
                    LLM Cost Audit Report
                </p>
                <h1 className="text-3xl font-semibold tracking-tight">
                    {report.companyName ? `${report.companyName} — ` : ""}Optimisation Summary
                </h1>
            </div>

            {/* Headline Cards */}
            <div className="grid gap-4 sm:grid-cols-3">
                <div className="rounded-2xl border border-white/10 bg-zinc-900/60 p-5 backdrop-blur-md">
                    <p className="text-xs text-zinc-400">Current Monthly Spend</p>
                    <p className="mt-2 text-3xl font-semibold tabular-nums">
                        {formatMoney(headlines.currentMonthlySpend)}
                    </p>
                </div>

                <div className="rounded-2xl border border-emerald-500/25 bg-emerald-950/20 p-5 backdrop-blur-md">
                    <p className="text-xs text-emerald-300/80">Optimised Monthly Spend</p>
                    <p className="mt-2 text-3xl font-semibold tabular-nums text-emerald-300">
                        {formatMoney(headlines.optimisedMonthlySpend)}
                    </p>
                    <p className="mt-1 text-xs text-emerald-400/80">{savingsPct}% reduction</p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-zinc-900/60 p-5 backdrop-blur-md">
                    <p className="text-xs text-zinc-400">Projected Annual Savings</p>
                    <p className="mt-2 text-3xl font-semibold tabular-nums text-white">
                        {formatMoney(headlines.annualSavings)}
                    </p>
                    <p className="mt-1 text-xs text-zinc-400">
                        {formatMoney(headlines.monthlySavings)}/mo saved
                    </p>
                </div>
            </div>

            {/* Lever Contribution Chart */}
            <section className="rounded-2xl border border-white/10 bg-zinc-900/60 p-6 backdrop-blur-md">
                <h2 className="text-lg font-medium">Savings by Lever</h2>
                <p className="mt-1 text-xs text-zinc-400">
                    Applied sequentially (Downgrade → Routing → Caching → Batch → Committed) to avoid double-counting.
                </p>

                <div className="mt-5 space-y-4">
                    {levers.map((lever) => {
                        const widthPct = Math.max(0, Math.min(100, (lever.value / maxLever) * 100));
                        return (
                            <div key={lever.label} className="space-y-1.5">
                                <div className="flex items-center justify-between text-sm">
                                    <span className="text-zinc-300">{lever.label}</span>
                                    <span className="font-medium tabular-nums text-zinc-100">
                                        {formatMoney(lever.value)}/mo
                                    </span>
                                </div>
                                <div className="h-2.5 w-full overflow-hidden rounded-full bg-zinc-800">
                                    <div
                                        className={`h-full rounded-full transition-all ${lever.color}`}
                                        style={{ width: `${widthPct}%` }}
                                    />
                                </div>
                            </div>
                        );
                    })}
                </div>
            </section>

            {/* Per-Line Breakdown & Top 3 Options */}
            <section className="space-y-6">
                <h2 className="text-lg font-medium">Workload Breakdown & Recommended Models</h2>

                {lines.map((line) => (
                    <div
                        key={line.id}
                        className="rounded-2xl border border-white/10 bg-zinc-900/60 p-6 backdrop-blur-md"
                    >
                        {/* Line Header */}
                        <div className="flex flex-col gap-3 border-b border-white/10 pb-4 sm:flex-row sm:items-start sm:justify-between">
                            <div className="space-y-1">
                                <h3 className="text-base font-semibold text-white">{line.label}</h3>
                                <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-400">
                                    <span className="rounded-md bg-zinc-800 px-2 py-0.5 font-mono text-zinc-200">
                                        {line.model}
                                    </span>
                                    {line.task && <span>• {line.task}</span>}
                                    {line.quality && <span>• {line.quality}</span>}
                                    {line.requestsPerMonth != null && (
                                        <span>• {line.requestsPerMonth.toLocaleString()} req/mo</span>
                                    )}
                                </div>
                            </div>

                            <div className="text-left sm:text-right">
                                <div className="flex items-center gap-2 text-sm tabular-nums sm:justify-end">
                                    <span className="text-zinc-400 line-through">
                                        {formatMoney(line.baselineCost)}
                                    </span>
                                    <span className="text-zinc-500">→</span>
                                    <span className="font-semibold text-emerald-300">
                                        {formatMoney(line.finalCost)}/mo
                                    </span>
                                </div>
                                <p className="mt-0.5 text-xs text-emerald-400/90 tabular-nums">
                                    Saves {formatMoney(line.totalSavings)}/mo
                                </p>
                            </div>
                        </div>

                        {/* Recommended Change Summary */}
                        <div className="mt-4 flex flex-wrap gap-2 text-xs">
                            {line.downgradeModel && (
                                <span className="rounded-lg border border-sky-500/30 bg-sky-500/10 px-2.5 py-1 text-sky-200">
                                    Downgrade → <strong className="font-mono">{line.downgradeModel}</strong> (-{formatMoney(line.deltaDowngrade)})
                                </span>
                            )}
                            {line.smallRoutingModel && (
                                <span className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 text-emerald-200">
                                    Route easy → <strong className="font-mono">{line.smallRoutingModel}</strong> (-{formatMoney(line.deltaRouting)})
                                </span>
                            )}
                            {line.deltaCaching > 0 && (
                                <span className="rounded-lg border border-amber-500/30 bg-amber-500/10 px-2.5 py-1 text-amber-200">
                                    Caching (-{formatMoney(line.deltaCaching)})
                                </span>
                            )}
                            {line.deltaBatch > 0 && (
                                <span className="rounded-lg border border-violet-500/30 bg-violet-500/10 px-2.5 py-1 text-violet-200">
                                    Batch (-{formatMoney(line.deltaBatch)})
                                </span>
                            )}
                        </div>

                        {line.assumptions.length > 0 && (
                            <p className="mt-3 text-xs text-zinc-400">{line.assumptions.join(" ")}</p>
                        )}

                        {/* Top 3 Model Options Table */}
                        {line.topOptions.length > 0 && (
                            <div className="mt-5 overflow-x-auto">
                                <p className="mb-2 text-xs font-medium uppercase tracking-wider text-zinc-400">
                                    Top 3 Model Options
                                </p>
                                <table className="w-full min-w-[540px] border-collapse text-left text-sm">
                                    <thead>
                                        <tr className="border-b border-white/10 text-xs text-zinc-400">
                                            <th className="pb-2 pr-4 font-medium">Model</th>
                                            <th className="pb-2 pr-4 font-medium">Tier</th>
                                            <th className="pb-2 pr-4 font-medium">Est. Cost/mo</th>
                                            <th className="pb-2 font-medium">Trade-off</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-white/5">
                                        {line.topOptions.map((opt, idx) => (
                                            <tr key={opt.modelKey} className="align-top">
                                                <td className="py-2.5 pr-4">
                                                    <div className="font-medium text-zinc-100">
                                                        {idx === 0 && (
                                                            <span className="mr-1.5 rounded bg-emerald-500/20 px-1.5 py-0.5 text-[10px] font-semibold uppercase text-emerald-300">
                                                                Best
                                                            </span>
                                                        )}
                                                        {opt.modelId}
                                                    </div>
                                                    <div className="text-xs text-zinc-400">{opt.provider}</div>
                                                </td>
                                                <td className="py-2.5 pr-4">
                                                    <span
                                                        className={`inline-flex rounded-full border px-2 py-0.5 text-xs capitalize ${TIER_BADGE[opt.tier] ?? "border-zinc-700 text-zinc-300"
                                                            }`}
                                                    >
                                                        {opt.tier}
                                                    </span>
                                                </td>
                                                <td className="py-2.5 pr-4 tabular-nums">
                                                    <div className="font-medium text-zinc-100">
                                                        {formatMoney(opt.estimatedCost)}
                                                    </div>
                                                    <div
                                                        className={`text-xs ${opt.savingsVsBaseline > 0 ? "text-emerald-400" : "text-zinc-400"
                                                            }`}
                                                    >
                                                        {opt.savingsVsBaseline > 0
                                                            ? `-${formatMoney(opt.savingsVsBaseline)}`
                                                            : `+${formatMoney(Math.abs(opt.savingsVsBaseline))}`}
                                                    </div>
                                                </td>
                                                <td className="py-2.5 text-xs leading-relaxed text-zinc-300">
                                                    {opt.tradeOff}
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </div>
                ))}
            </section>
        </div>
    );
}