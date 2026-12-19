'use server';

import { db } from "@/prisma/db";
import { cookies } from "next/headers";

type LeadFormData = {
    auditRunId: string,
    email: string,
    companyName: string | undefined,
    role: string | undefined,
    monthlyLLMSpend: number | undefined,
    companyURL: string | undefined,
}
export async function hasLeadSession(): Promise<boolean> {
    const cookieStore = await cookies()
    return Boolean(cookieStore.get('leadData')?.value)
}

export async function saveLeads(formData: LeadFormData) {
    const email= formData.email.trim().toLowerCase();
    if (!email || !email.includes('@')) {
    return { success: false, reason: 'Please enter a valid email address.' }
  }
    try {
        const lead = await db.orm.public.Lead.upsert({
            conflictOn: { email },
            update: {
                ...(formData.companyName ? { companyName: formData.companyName } : {}),
                ...(formData.role ? { role: formData.role } : {}),
                ...(formData.monthlyLLMSpend !== undefined
                    ? { monthlyLLMSpend: Math.round(formData.monthlyLLMSpend) }
                    : {}),
                ...(formData.companyURL ? { companyURL: formData.companyURL } : {}),
            },
            create: {
                email,
                companyName: formData.companyName,
                role: formData.role,
                monthlyLLMSpend:
                    formData.monthlyLLMSpend !== undefined
                        ? Math.round(formData.monthlyLLMSpend)
                        : undefined,
                companyURL: formData.companyURL,
            },
        });

        await db.orm.public.AuditRun.where({id: formData.auditRunId}).update({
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