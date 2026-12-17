'use server';

import { db } from "@/prisma/db";
import { IntakeResult } from "@/schema";
import { redirect } from "next/navigation";
import z from "zod";

type ActionState = {
    error?: string;
    data?: unknown;
    lines?: IntakeResult["lines"];
};
export async function getIntakeLines(id: string) {
    const AuditRun = await db.orm.public.AuditRun.select('isValidated').first({id});

    if(AuditRun?.isValidated){
        redirect(`/breakeven/${id}/report`)
    }
    try {

        const rows = await db.orm.public.IntakeLine.where({ auditRunId: id }).all();
        const intakeLines = rows.map((line) => ({
            id: line.id,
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
            return { success: false, reason: 'not_found' }
        }

        return { success: true, intakeLines };
    } catch (error) {
        console.log('error in getting intake lines: ', error);
        return { success: false, reason: 'something went wrong while getting data.' }
    }
}


export async function submitIntake(_prevState: ActionState,
    formData: FormData
) {
    const rawLines = formData.get("lines");
    const rawId = formData.get("intakeId");

    if (typeof rawLines !== "string") return { error: "Missing lines data." };
    if (typeof rawId !== "string") return { error: "Missing Id." };


    const parsedLines = JSON.parse(rawLines) as IntakeResult["lines"];
    console.log("Submitted lines:", parsedLines);

    
    const parsedId = z.uuid().safeParse(rawId);
    if (!parsedId.success) {
        return { error: "Invalid audit ID." };
    }

    try {
        const result = await db.transaction(async (tx) => {
            await tx.orm.public.IntakeLine
                .where({ auditRunId: parsedId.data })
                .delete();

            await Promise.all(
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
                    })
                )
            );
            
            await db.orm.public.AuditRun.where({id:parsedId.data}).update({
                isValidated: true
            })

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