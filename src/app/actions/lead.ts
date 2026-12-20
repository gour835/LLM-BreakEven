'use server';

import { db } from "@/prisma/db";
import { cookies } from "next/headers";
import z from "zod";

type LeadFormData = {
    auditRunId: string,
    email: string,
    companyName: string | undefined,
    role: string | undefined,
    monthlyLLMSpend: number | undefined,
    companyURL: string | undefined,
}

const LeadFormSchema = z.object({
    auditRunId: z.string({ error: 'audiRun id is missing, or something went wrong' }).trim(),
    email: z.email({ error: 'please enter a valid email.' }).trim().max(100),
    companyName: z.string({ error: 'please enter company name.' }).trim().max(50).optional().nullable(),
    role: z.string().trim().max(50).optional().nullable(),
    companyURL: z.string().trim().max(150).optional().nullable(),
    monthlyLLMSpend: z.number().min(0).max(100_000).optional().nullable(),

});


export async function hasLeadSession(): Promise<boolean> {
    const cookieStore = await cookies()
    return Boolean(cookieStore.get('leadData')?.value)
}

export async function saveLeads(formData: LeadFormData) {
    const parsed = LeadFormSchema.safeParse(formData);

    if (!parsed.success) {
        return { success: false, reason: parsed.error.issues[0]?.message ?? "Invalid lead data.", }
    }
    const data = parsed.data;
    const email = data.email.toLowerCase();
    if (!email || !email.includes('@')) {
        return { success: false, reason: 'Please enter a valid email address.' }
    }
    try {
        const lead = await db.orm.public.Lead.upsert({
            conflictOn: { email },
            update: {
                ...(data.companyName ? { companyName: data.companyName } : {}),
                ...(data.role ? { role: data.role } : {}),
                ...(data.monthlyLLMSpend !== undefined && data.monthlyLLMSpend !== null
                    ? { monthlyLLMSpend: Math.round(data.monthlyLLMSpend) }
                    : {}),
                ...(data.companyURL ? { companyURL: data.companyURL } : {}),
            },
            create: {
                email,
                companyName: data.companyName,
                role: data.role,
                monthlyLLMSpend:
                    data.monthlyLLMSpend !== undefined && data.monthlyLLMSpend !== null
                        ? Math.round(data.monthlyLLMSpend)
                        : undefined,
                companyURL: data.companyURL,
            },
        });

        await db.orm.public.AuditRun.where({ id: formData.auditRunId }).update({
            leadId: lead.id
        });

        const cookieStore = await cookies();

        cookieStore.set('leadData', JSON.stringify(lead));
        return { success: true, leadId: lead.id }
    } catch (error) {
        console.log('error in saving lead data: ', error instanceof Error ? error : 'something went wrong');
        return { success: false, reason: 'failed to save data' }
    }
}


// for reports page in order to get the share url 
export async function getShareUrl(auditRunId: string) {
    const parsedId = z.uuid().safeParse(auditRunId);
    if (!parsedId.success) {
        return { success: false, reason: "invalid_id" };
    }
    try {
        const existing = await db.orm.public.ShareUrl.first({auditRunId: parsedId.data});
        const shareUrl = existing ?? (await db.orm.public.ShareUrl.create({
            auditRunId: parsedId.data
        }));

        return {success: true, shareUrl: shareUrl.id};
    } catch (error) {
        console.log('error in geting share url: ', error instanceof Error? error.message: 'something went wrong');
        return {success: false, reason: 'something went wrong'};
    }
}

// for share page in order to get the auditrun id 
export async function getAuditRun(shareID: string) {
    const parsedId = z.uuid().safeParse(shareID);
    if (!parsedId.success) {
        return { success: false, reason: "invalid_id" };
    }
    try {
        const auditRun = await db.orm.public.ShareUrl.first({
            id: parsedId.data
        })

        return {success: true, auditRunId: auditRun?.auditRunId};
    } catch (error) {
        console.log('error in geting audit run id from share url: ', error instanceof Error? error.message: 'something went wrong');
        return {success: false, reason: 'something went wrong'};
    }
}