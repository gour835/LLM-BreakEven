import { MailProps } from '@/types';
import { Resend } from 'resend';




export async function sendMail({ rec, subject, message }: MailProps) {
    const resend_url = process.env.RESEND_API;
    if(!resend_url){
        return {success: false, reason: 'resend api not found'}
    }
    const resend = new Resend(resend_url);

    await resend.emails.send({
        from: 'onboarding@resend.dev',
        to: rec,
        subject: subject,
        html: message
    });

    return {success: true}
}