'use server';

import { db } from "@/prisma/db";
import { IntakeResult } from "@/schema";
import { redirect } from "next/navigation";
import z from "zod";
import { calculateLineCost, LineCostBreakdown } from "./ai-math";
import { ModelOption, SupportedModel } from "@/lib/llm/model-catalog";

export type IntakeLineInput = Parameters<typeof calculateLineCost>[0];
export type ReportLineView = {
    id: string;
    intakeLineId: string;
    label: string;
    provider: string;
    model: string;
    task: string | null;
    quality: string | null;
    requestsPerMonth: number | null;
    baselineCost: number | null;
    finalCost: number | null;
    totalSavings: number | null;
    deltaDowngrade: number;
    deltaRouting: number;
    deltaCaching: number;
    deltaBatch: number;
    deltaCommitted: number;
    downgradeModel: string | null;
    smallRoutingModel: string | null;
    topOptions: ModelOption[];
    assumptions: string[];
};

export type FullCostReportData = {
    auditRunId: string;
    companyName: string | null;
    createdAt: Date;
    headlines: {
        currentMonthlySpend: number;
        optimisedMonthlySpend: number;
        monthlySavings: number;
        annualSavings: number;
    };
    leverTotals: {
        downgrade: number;
        routing: number;
        caching: number;
        batch: number;
        committed: number;
    };
    committedDiscountRate: number;
    lines: ReportLineView[];
};

type ActionState = {
    error?: string;
    data?: unknown;
    lines?: IntakeResult["lines"];
};



export async function getIntakeLines(id: string) {
    const AuditRun = await db.orm.public.AuditRun.select('isValidated').first({ id });

    if (AuditRun?.isValidated) {
        redirect(`/breakeven/${id}/report`)
    }
    try {

        const rows = await db.orm.public.IntakeLine.where({ auditRunId: id }).all();
        const intakeLines = rows.map((line) => ({
            // id: line.id,
            label: line.label,
            provider: line.provider,
            model: line.model == null ? "unknown" : line.model,
            requestsPerMonth: line.requestsPerMonth,
            avgInputTokens: line.avgInputTokens,
            avgOutputTokens: line.avgOutputTokens,
            task: line.task === "unknown" ? null : line.task,
            quality: line.quality,
            repeatedPrefixShare: line.repeatedPrefixShare,
            batchableShare: line.batchableShare,
            inferredFields: [...line.inferredFields],
        }));

        if (!intakeLines.length) {
            const emptyLine : IntakeResult["lines"][number] = {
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
            return { success: true, intakeLines: [emptyLine] };
            
        }

        return { success: true, intakeLines };
    } catch (error) {
        console.log('error in getting intake lines: ', error);
        return { success: false, reason: 'something went wrong while getting data.' }
    }
}


export async function getReport(id: string, page: 'reports' | 'share'): Promise<| { success: true; showShareButton: boolean; report: FullCostReportData } | { success: false; reason: "invalid_id" | "not_found" |"not_found_audit" | "not_found_costReport" | "error" }
> {
    const parsedId = z.uuid().safeParse(id);
    if (!parsedId.success) {
        return { success: false, reason: "invalid_id" };
    }

    try {
        const auditRun = await db.orm.public.AuditRun.where({ id: parsedId.data }).first();
        if (!auditRun) {
            console.log("Searching AuditRun:", parsedId.data);
            return { success: false, reason: "not_found_audit" };
        }

        const costReport = await db.orm.public.CostReport.first({
            auditRunId: parsedId.data,
        });
        if (!costReport) {
            return { success: false, reason: "not_found_costReport" };
        }

        if  (Date.now() - costReport.createdAt.getTime() > 30 * 60 * 1000 && page === 'reports' ) {
            return { success: false, reason: "not_found" };
        }

        

        const [intakeRows, lineReportRows] = await Promise.all([
            db.orm.public.IntakeLine.where({ auditRunId: parsedId.data }).all(),
            db.orm.public.LineCostReport.where({ costReportId: costReport.id }).all(),
        ]);

        const intakeById = new Map(intakeRows.map((row) => [row.id, row]));

        const lines: ReportLineView[] = lineReportRows.map((lr) => {
            const intake = intakeById.get(lr.intakeLineId);
            return {
                id: lr.id,
                intakeLineId: lr.intakeLineId,
                label: intake?.label ?? "Workload line",
                provider: intake?.provider ?? "",
                model: intake?.model ?? "unknown",
                task: intake?.task ?? null,
                quality: intake?.quality ?? null,
                requestsPerMonth: intake?.requestsPerMonth ?? null,
                baselineCost: lr.baselineCost,
                finalCost: lr.finalCost,
                totalSavings: lr.totalSavings,
                deltaDowngrade: lr.deltaDowngrade,
                deltaRouting: lr.deltaRouting,
                deltaCaching: lr.deltaCaching,
                deltaBatch: lr.deltaBatch,
                deltaCommitted: lr.deltaCommitted,
                downgradeModel: lr.downgradeModel,
                smallRoutingModel: lr.smallRoutingModel,
                topOptions: Array.isArray(lr.topOptions)
                    ? (lr.topOptions as ModelOption[])
                    : [],
                assumptions: Array.isArray(lr.assumptions) ? lr.assumptions : [],
            };
        });

        return {
            success: true,
            showShareButton: auditRun.leadId !== null  ,
            report: {
                auditRunId: parsedId.data,
                companyName: auditRun.companyName ?? null,
                createdAt: costReport.createdAt,
                headlines: {
                    currentMonthlySpend: costReport.currentMonthlySpend ?? 0,
                    optimisedMonthlySpend: costReport.optimisedMonthlySpend ?? 0,
                    monthlySavings: costReport.monthlySavings ?? 0,
                    annualSavings: costReport.annualSavings ?? 0,
                },
                leverTotals: {
                    downgrade: costReport.deltaDowngrade,
                    routing: costReport.deltaRouting,
                    caching: costReport.deltaCaching,
                    batch: costReport.deltaBatch,
                    committed: costReport.deltaCommitted,
                },
                committedDiscountRate: costReport.committedDiscountRate,
                lines,
            },
        };
    } catch (error) {
        console.error("Error in getReport:", error);
        return { success: false, reason: "error" };
    }
}

export async function submitIntake(_prevState: ActionState,
    formData: FormData
) {
    const rawLines = formData.get("lines");
    const rawId = formData.get("intakeId");

    if (typeof rawLines !== "string") return { error: "Missing lines data." };
    if (typeof rawId !== "string") return { error: "Missing Id." };


    let parsedLines: IntakeResult["lines"];
    try {
        parsedLines = JSON.parse(rawLines) as IntakeResult["lines"];
    } catch {
        return { error: "Invalid lines JSON." };
    }
    console.log("Submitted lines:", parsedLines);


    const parsedId = z.uuid().safeParse(rawId);
    if (!parsedId.success) {
        return { error: "Invalid audit ID." };
    }
    const normalizeShare = (value: number | null | undefined) => {
        if (value == null) return null;
        return value > 1 ? value / 100 : value;
    };

    try {

        const result = await db.transaction(async (tx) => {
            await tx.orm.public.IntakeLine.where({ auditRunId: parsedId.data }).delete();

            const createdLines = await Promise.all(
                parsedLines.map((line) =>
                    tx.orm.public.IntakeLine.create({
                        auditRunId: parsedId.data,
                        label: line.label,
                        provider: line.provider ?? "",
                        model: line.model,
                        requestsPerMonth: line.requestsPerMonth ?? null,
                        avgInputTokens: line.avgInputTokens ?? null,
                        avgOutputTokens: line.avgOutputTokens ?? null,
                        task: line.task ?? null,
                        quality: line.quality ?? null,
                        repeatedPrefixShare: line.repeatedPrefixShare ?? null,
                        batchableShare: line.batchableShare ?? null,
                        inferredFields: [],
                    }),
                ),
            );

            const report = await buildCostReport(
                createdLines.map((row) => ({
                    id: row.id,
                    label: row.label,
                    model: row.model,
                    requestsPerMonth: row.requestsPerMonth,
                    avgInputTokens: row.avgInputTokens,
                    avgOutputTokens: row.avgOutputTokens,
                    task: row.task,
                    quality: row.quality,
                    repeatedPrefixShare: normalizeShare(row.repeatedPrefixShare),
                    batchableShare: normalizeShare(row.batchableShare),
                })),
                0.2,
            );

            await tx.orm.public.CostReport.where({ auditRunId: parsedId.data }).delete();

            const savedReport = await tx.orm.public.CostReport.create({
                auditRunId: parsedId.data,
                currentMonthlySpend: report.headlines.currentMonthlySpend,
                optimisedMonthlySpend: report.headlines.optimisedMonthlySpend,
                monthlySavings: report.headlines.monthlySavings,
                annualSavings: report.headlines.annualSavings,
                deltaDowngrade: report.leverTotals.downgrade,
                deltaRouting: report.leverTotals.routing,
                deltaCaching: report.leverTotals.caching,
                deltaBatch: report.leverTotals.batch,
                deltaCommitted: report.leverTotals.committed,
                committedDiscountRate: 0.2,
                snapshot: report,
            });

            await Promise.all(
                report.lines.map((lineReport) =>
                    tx.orm.public.LineCostReport.create({
                        costReportId: savedReport.id,
                        intakeLineId: lineReport.intakeLineId!,
                        baselineCost: lineReport.baselineCost,
                        finalCost: lineReport.finalCost,
                        totalSavings: lineReport.totalSavings,
                        deltaDowngrade: lineReport.deltaDowngrade,
                        deltaRouting: lineReport.deltaRouting,
                        deltaCaching: lineReport.deltaCaching,
                        deltaBatch: lineReport.deltaBatch,
                        deltaCommitted: lineReport.deltaCommitted,
                        downgradeModel: lineReport.downgradeModel ? (lineReport.downgradeModel as SupportedModel) : null,
                        smallRoutingModel: lineReport.smallRoutingModel
                            ? (lineReport.smallRoutingModel as SupportedModel)
                            : null,
                        topOptions: lineReport.topOptions,
                        assumptions: lineReport.assumptions,
                    }),
                ),
            );

            await tx.orm.public.AuditRun.where({ id: parsedId.data }).update({
                isValidated: true,
            });

            return { success: true };
        });

        if (!result.success) {
            return { error: "Failed to save intake lines." };
        }
    } catch (error) {
        console.error("Error saving intake lines:", error);
        return { error: "Something went wrong while saving intake lines." };
    }

    redirect(`/breakeven/${parsedId.data}/report`);

}

export async function buildCostReport(lines: IntakeLineInput[], committedDiscountRate = 0.2) {
    const breakdowns: LineCostBreakdown[] = lines.map((line) =>
        calculateLineCost(line, { committedDiscountRate })
    );

    let currentMonthlySpend = 0;
    let optimisedMonthlySpend = 0;
    let totalDowngrade = 0;
    let totalRouting = 0;
    let totalCaching = 0;
    let totalBatch = 0;
    let totalCommitted = 0;

    for (const b of breakdowns) {
        if (b.baselineCost != null) currentMonthlySpend += b.baselineCost;
        if (b.finalCost != null) optimisedMonthlySpend += b.finalCost;
        totalDowngrade += b.deltaDowngrade;
        totalRouting += b.deltaRouting;
        totalCaching += b.deltaCaching;
        totalBatch += b.deltaBatch;
        totalCommitted += b.deltaCommitted;
    }

    const monthlySavings = Math.max(0, currentMonthlySpend - optimisedMonthlySpend);

    return {
        headlines: {
            currentMonthlySpend,
            optimisedMonthlySpend,
            monthlySavings,
            annualSavings: monthlySavings * 12,
        },
        leverTotals: {
            downgrade: totalDowngrade,
            routing: totalRouting,
            caching: totalCaching,
            batch: totalBatch,
            committed: totalCommitted,
        },
        lines: breakdowns,
    };
}


