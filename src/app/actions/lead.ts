'use server';

import { sendNodemailerEmail } from "@/lib/nodemailer";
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
    shareURL: string,
}

const LeadFormSchema = z.object({
    auditRunId: z.string({ error: 'audiRun id is missing, or something went wrong' }).trim(),
    email: z.email({ error: 'please enter a valid email.' }).trim().max(100),
    companyName: z.string({ error: 'please enter company name.' }).trim().max(50).optional().nullable(),
    role: z.string().trim().max(50).optional().nullable(),
    companyURL: z.string().trim().max(150).optional().nullable(),
    shareURL: z.string().trim().max(100),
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

        if(parsed.data.shareURL){
            const message = await createEmailHtml(parsed.data.shareURL, lead.email)
            const emailSent = await sendNodemailerEmail({rec:lead.email, subject: 'Your LLM-BreakEven is completed', message})

            if(!emailSent?.success){
                console.log(emailSent?.reason);
            }
        }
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

export async function createEmailHtml(reportUrl: string, recipientName: string = 'there') {
  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>LLM Break-Even Report</title>
</head>
<body style="margin: 0; padding: 0; background-color: #f4f6f8; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color: #1f2937;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color: #f4f6f8; padding: 40px 20px;">
    <tr>
      <td align="center">
        <!-- Main Card -->
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="max-width: 560px; background-color: #ffffff; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05); border: 1px solid #e5e7eb;">
          
          <!-- Accent Top Bar -->
          <tr>
            <td style="height: 6px; background: linear-gradient(90deg, #2563eb, #7c3aed);"></td>
          </tr>

          <!-- Content -->
          <tr>
            <td style="padding: 36px 32px;">
              <p style="margin: 0 0 8px 0; font-size: 12px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.08em; color: #2563eb;">
                Report Ready
              </p>
              <h1 style="margin: 0 0 20px 0; font-size: 24px; font-weight: 700; color: #111827; line-height: 1.3;">
                Your LLM Break-Even Report
              </h1>
              
              <p style="margin: 0 0 16px 0; font-size: 15px; line-height: 1.6; color: #4b5563;">
                Hi ${recipientName},
              </p>
              <p style="margin: 0 0 28px 0; font-size: 15px; line-height: 1.6; color: #4b5563;">
                Your latest <strong>LLM Break-Even Analysis</strong> is ready to view. Inside, you'll find the cost breakdown, token usage projections, and the estimated break-even threshold for your workload.
              </p>

              <!-- CTA Button -->
              <table role="presentation" cellspacing="0" cellpadding="0" border="0" style="margin: 0 0 28px 0;">
                <tr>
                  <td align="center" style="border-radius: 8px; background-color: #2563eb;">
                    <a href="${reportUrl}" target="_blank" style="display: inline-block; padding: 14px 28px; font-size: 15px; font-weight: 600; color: #ffffff; text-decoration: none; border-radius: 8px;">
                      View Full Report &rarr;
                    </a>
                  </td>
                </tr>
              </table>

              <!-- Fallback Link -->
              <p style="margin: 0; font-size: 13px; line-height: 1.5; color: #6b7280; border-top: 1px solid #f3f4f6; padding-top: 20px;">
                If the button doesn't work, copy and paste this link into your browser:<br>
                <a href="${reportUrl}" target="_blank" style="color: #2563eb; word-break: break-all; text-decoration: none;">${reportUrl}</a>
              </p>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="background-color: #f9fafb; padding: 18px 32px; text-align: center; border-top: 1px solid #e5e7eb;">
              <p style="margin: 0; font-size: 12px; color: #9ca3af;">
                Sent automatically &bull; Please do not reply directly to this email.
              </p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>
  `.trim();
}