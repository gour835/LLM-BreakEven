"use client";

import type { FullCostReportData } from "@/app/actions/action";
import { useEffect, useState } from "react";
import { LeadModal } from "./LeadModal";
import { getShareUrl, hasLeadSession } from "@/app/actions/lead";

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



function getRecommendationSentence(line: FullCostReportData["lines"][number]): string {
    const changes: string[] = [];
    if (line.downgradeModel) {
        changes.push(`downgrade to ${line.downgradeModel}`);
    }
    if (line.smallRoutingModel) {
        changes.push(`route easy traffic to ${line.smallRoutingModel}`);
    }
    if (line.deltaCaching > 0) {
        changes.push("enable prompt caching");
    }
    if (line.deltaBatch > 0) {
        changes.push("shift eligible jobs to batch");
    }

    const savings = formatMoney(line.totalSavings);
    if (changes.length === 0 || (line.totalSavings ?? 0) < 1) {
        return "Current model setup is already close to optimal with minimal extra savings available.";
    }

    return `Applying ${changes.join(", ")} cuts this workload by ${savings}/mo without sacrificing the required tier.`;
}

export function CostReportView({
    id,
    report,
    showShareButton
}: {
    id: string;
    report: FullCostReportData;
    showShareButton: boolean
}) {
    const [copied, setCopied] = useState(false);
    const [showModal, setShowModal] = useState(false);
    const [priceDropTitle, setPriceDropTitle] = useState('Tell me when prices drop for my stack');
    const [shareURL, setShareURL] = useState('');

    useEffect(() => {
        localStorage.removeItem(`intakeLines-${id}`);
    }, [id]);

    useEffect(() => {
        async function set_Price_Drop_Title() {

            const savedTitle = localStorage.getItem('priceDropTitle');

            if (savedTitle !== null) {
                setPriceDropTitle(savedTitle && 'Price drop alert added ✅');
            }
        }
        set_Price_Drop_Title()
    }, []);

    const { headlines, leverTotals, lines, committedDiscountRate } = report;

    const savingsPct =
        headlines.currentMonthlySpend > 0
            ? Math.round((headlines.monthlySavings / headlines.currentMonthlySpend) * 100)
            : 0;

    const isHighSavings = headlines.monthlySavings > 1000;
    const isLowOrEfficient = headlines.monthlySavings < 50;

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
    const totalLeverSum = levers.reduce((acc, l) => acc + Math.max(0, l.value), 0);
    const maxLever = Math.max(...levers.map((l) => l.value), 1);

    async function handleCopyShareLink() {
        try {
            const show_url_response = await getShareUrl(id);
            if(!show_url_response.success){
               alert('something went wrong please try again')
               return console.error(show_url_response.reason);
            }
            const app_url = process.env.APP_URL 
            setShareURL( app_url ?`${app_url +'/share/'+ show_url_response?.shareUrl}`: `http://localhost:3000/share/${show_url_response?.shareUrl}`);
            const session = await hasLeadSession();
            if (session) {
                await navigator.clipboard.writeText(shareURL);
                console.log(shareURL);
                setCopied(true);
                setTimeout(() => setCopied(false), 1800);
            } else {
                setShowModal(true);
            }
        } catch {
            setCopied(false);
        }
    }
    async function handlePriceDropButton() {
        try {
            const session = await hasLeadSession();
            if (session) {
                localStorage.setItem('priceDropTitle', 'true');
                setPriceDropTitle('Price drop allert added ✅');
            } else {
                setShowModal(true);
            }
        } catch {
            setCopied(false);
        }
    }

    return (
        <div className="mx-auto max-w-6xl space-y-8 px-4 py-8 text-zinc-100">
            {/* Header */}
            <div className="flex flex-col gap-4 border-b border-white/10 pb-6 sm:flex-row sm:items-end sm:justify-between">
                <div className="space-y-1">
                    <p className="text-xs font-medium uppercase tracking-widest text-emerald-400/90">
                        LLM Cost Audit Report
                    </p>
                    <h1 className="text-3xl font-semibold tracking-tight text-white">
                        {report.companyName ? `${report.companyName} — ` : ""}Optimisation Summary
                    </h1>
                    <p className="text-xs text-zinc-400">
                        Run ID: <span className="font-mono text-zinc-300">{id}</span>
                    </p>
                </div>

                {!showShareButton &&

                    <div>
                        <strong>
                            this url will be only awailable for 30 minutes
                        </strong>
                        <button
                            type="button"
                            onClick={handleCopyShareLink}
                            className="inline-flex items-center justify-center rounded-xl border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-medium text-zinc-200 transition hover:bg-white/10"
                        >
                            {copied ? "Link copied" : "Copy shareable link"}
                        </button>


                    </div>
                }

                <LeadModal
                    isOpen={showModal}
                    onClose={() => setShowModal(false)}
                    auditRunId={id}
                    giveShareURL={true}
                    shareURL={shareURL}
                />
            </div>

            {/* Headline Cards */}
            <div className="grid gap-4 sm:grid-cols-3">
                <div className="rounded-2xl border border-white/10 bg-zinc-900/70 p-6 backdrop-blur-md">
                    <p className="text-xs uppercase tracking-wider text-zinc-400">
                        Current Monthly Spend
                    </p>
                    <p className="mt-2 text-4xl font-semibold tracking-tight tabular-nums text-white">
                        {formatMoney(headlines.currentMonthlySpend)}
                    </p>
                </div>

                <div className="rounded-2xl border border-emerald-500/30 bg-emerald-950/25 p-6 backdrop-blur-md">
                    <p className="text-xs uppercase tracking-wider text-emerald-300/80">
                        Optimised Monthly Spend
                    </p>
                    <p className="mt-2 text-4xl font-semibold tracking-tight tabular-nums text-emerald-300">
                        {formatMoney(headlines.optimisedMonthlySpend)}
                    </p>
                    <p className="mt-1.5 text-xs font-medium text-emerald-400/90">
                        {savingsPct}% reduction vs baseline
                    </p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-zinc-900/70 p-6 backdrop-blur-md">
                    <p className="text-xs uppercase tracking-wider text-zinc-400">
                        Projected Annual Savings
                    </p>
                    <p className="mt-2 text-4xl font-semibold tracking-tight tabular-nums text-white">
                        {formatMoney(headlines.annualSavings)}
                    </p>
                    <p className="mt-1.5 text-xs text-zinc-400">
                        {formatMoney(headlines.monthlySavings)}/mo saved
                    </p>
                </div>
            </div>

            {/* Threshold Callouts (no lead capture) */}
            {isHighSavings && (
                <section className="rounded-2xl border border-emerald-400/35 bg-gradient-to-r from-emerald-950/50 via-zinc-900/80 to-sky-950/40 p-6 backdrop-blur-md">
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                        <div className="space-y-1">
                            <span className="inline-flex rounded-full border border-emerald-400/30 bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-emerald-300">
                                High-Impact Opportunity ({formatMoney(headlines.monthlySavings)}/mo)
                            </span>
                            <h2 className="text-lg font-semibold text-white">
                                Capture even more with Meterline committed capacity
                            </h2>
                            <p className="text-sm text-zinc-300">
                                Your stack unlocks {formatMoney(leverTotals.committed)}/mo in extra
                                savings from a flat {Math.round(committedDiscountRate * 100)}%
                                committed discount layered after downgrade, routing, caching, and batch.
                            </p>
                        </div>
                    </div>
                </section>
            )}

            {isLowOrEfficient && (
                <section className="rounded-2xl border border-white/15 bg-zinc-900/75 p-6 backdrop-blur-md">
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                        <div className="space-y-1">
                            <span className="inline-flex rounded-full border border-white/15 bg-white/5 px-2.5 py-0.5 text-[11px] font-medium uppercase tracking-wider text-zinc-300">
                                Already Efficient
                            </span>
                            <h2 className="text-lg font-semibold text-white">
                                Estimated savings are under $50/month
                            </h2>
                            <p className="text-sm text-zinc-400">
                                No synthetic savings are added here—your current models and token
                                mix are already reasonably tuned.
                            </p>
                        </div>

                        {!showShareButton &&

                            <button
                                type="button"
                                onClick={handlePriceDropButton}
                                className="shrink-0 rounded-xl border border-sky-400/35 bg-sky-500/15 px-4 py-2.5 text-sm font-medium text-sky-200 transition hover:bg-sky-500/25"
                            >
                                {priceDropTitle}
                            </button>
                        }
                    </div>
                </section>
            )}

            {/* Lever Contribution Chart */}
            <section className="rounded-2xl border border-white/10 bg-zinc-900/70 p-6 backdrop-blur-md">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                    <div>
                        <h2 className="text-lg font-medium text-white">Savings by Lever</h2>
                        <p className="mt-1 text-xs text-zinc-400">
                            Applied sequentially (Downgrade → Routing → Caching → Batch → Committed).
                        </p>
                    </div>
                    <p className="text-xs tabular-nums text-zinc-400">
                        Total lever sum: {formatMoney(totalLeverSum)}/mo
                    </p>
                </div>

                {/* Stacked overview bar */}
                {totalLeverSum > 0 && (
                    <div className="mt-5 flex h-3.5 w-full overflow-hidden rounded-full bg-zinc-800">
                        {levers.map((lever) => {
                            const pct = (Math.max(0, lever.value) / totalLeverSum) * 100;
                            if (pct <= 0) return null;
                            return (
                                <div
                                    key={lever.label}
                                    className={`${lever.color} h-full`}
                                    style={{ width: `${pct}%` }}
                                    title={`${lever.label}: ${formatMoney(lever.value)}/mo`}
                                />
                            );
                        })}
                    </div>
                )}

                <div className="mt-6 space-y-4">
                    {levers.map((lever) => {
                        const widthPct = Math.max(
                            0,
                            Math.min(100, (lever.value / maxLever) * 100),
                        );
                        const sharePct =
                            totalLeverSum > 0
                                ? Math.round((Math.max(0, lever.value) / totalLeverSum) * 100)
                                : 0;

                        return (
                            <div key={lever.label} className="space-y-1.5">
                                <div className="flex items-center justify-between text-sm">
                                    <div className="flex items-center gap-2">
                                        <span className={`h-2.5 w-2.5 rounded-full ${lever.color}`} />
                                        <span className="text-zinc-200">{lever.label}</span>
                                    </div>
                                    <span className="font-medium tabular-nums text-zinc-100">
                                        {formatMoney(lever.value)}/mo{" "}
                                        <span className="text-xs text-zinc-400">({sharePct}%)</span>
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
                <h2 className="text-lg font-medium text-white">
                    Workload Breakdown & Recommended Models
                </h2>

                {lines.map((line) => {
                    const recommendedChange =
                        [
                            line.downgradeModel ? `downgrade → ${line.downgradeModel}` : null,
                            line.smallRoutingModel ? `route → ${line.smallRoutingModel}` : null,
                        ]
                            .filter(Boolean)
                            .join(" + ") || "Keep current model";

                    return (
                        <div
                            key={line.id}
                            className="rounded-2xl border border-white/10 bg-zinc-900/70 p-6 backdrop-blur-md"
                        >
                            {/* Line Header */}
                            <div className="flex flex-col gap-3 border-b border-white/10 pb-4 sm:flex-row sm:items-start sm:justify-between">
                                <div className="space-y-1.5">
                                    <h3 className="text-base font-semibold text-white">
                                        {line.label}
                                    </h3>
                                    <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-400">
                                        <span className="rounded-md bg-zinc-800 px-2 py-0.5 font-mono text-zinc-200">
                                            {line.model}
                                        </span>
                                        {line.task && <span>• {line.task}</span>}
                                        {line.quality && <span>• {line.quality}</span>}
                                        {line.requestsPerMonth != null && (
                                            <span>• {line.requestsPerMonth.toLocaleString('en-US')} req/mo</span>
                                        )}
                                    </div>
                                    <p className="text-sm font-medium text-zinc-200">
                                        {line.model} ({formatMoney(line.baselineCost)}/mo) →{" "}
                                        <span className="text-emerald-300">{recommendedChange}</span> →{" "}
                                        <span className="text-emerald-300">
                                            saves {formatMoney(line.totalSavings)}/mo
                                        </span>
                                    </p>
                                    <p className="text-xs text-zinc-400">
                                        {getRecommendationSentence(line)}
                                    </p>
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
                                        Final cost after levers
                                    </p>
                                </div>
                            </div>

                            {/* Lever Pills */}
                            <div className="mt-4 flex flex-wrap gap-2 text-xs">
                                {line.downgradeModel && (
                                    <span className="rounded-lg border border-sky-500/30 bg-sky-500/10 px-2.5 py-1 text-sky-200">
                                        Downgrade →{" "}
                                        <strong className="font-mono">{line.downgradeModel}</strong> (
                                        -{formatMoney(line.deltaDowngrade)})
                                    </span>
                                )}
                                {line.smallRoutingModel && (
                                    <span className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 text-emerald-200">
                                        Route easy →{" "}
                                        <strong className="font-mono">
                                            {line.smallRoutingModel}
                                        </strong>{" "}
                                        (-{formatMoney(line.deltaRouting)})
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
                                {line.deltaCommitted > 0 && (
                                    <span className="rounded-lg border border-rose-500/30 bg-rose-500/10 px-2.5 py-1 text-rose-200">
                                        Committed (-{formatMoney(line.deltaCommitted)})
                                    </span>
                                )}
                            </div>

                            {line.assumptions.length > 0 && (
                                <p className="mt-3 text-xs text-zinc-400">
                                    {line.assumptions.join(" ")}
                                </p>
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
                                                <th className="pb-2 pr-4 font-medium">
                                                    Est. Cost/mo
                                                </th>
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
                                                        <div className="text-xs text-zinc-400">
                                                            {opt.provider}
                                                        </div>
                                                    </td>
                                                    <td className="py-2.5 pr-4">
                                                        <span
                                                            className={`inline-flex rounded-full border px-2 py-0.5 text-xs capitalize ${TIER_BADGE[opt.tier] ??
                                                                "border-zinc-700 text-zinc-300"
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
                                                            className={`text-xs ${opt.savingsVsBaseline > 0
                                                                ? "text-emerald-400"
                                                                : "text-zinc-400"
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
                    );
                })}
            </section>
        </div>
    );
}