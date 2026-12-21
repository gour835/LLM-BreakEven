import { MailProps } from "@/types";
import nodemailer from "nodemailer";

// Create a transporter using SMTP

export async function sendNodemailerEmail({rec, subject, message}: MailProps) {
    
    try {
    const email = process.env.EMAIL_ADDRESS;
    const pass = process.env.EMAIL_PASSWORD;
    if(!email || !pass){
        return {success: false, reason: 'email and pass not found'};
    }
    const transporter = nodemailer.createTransport({
        host: "smtp.gmail.com",
        port: 587,
        secure: false, // use STARTTLS (upgrade connection to TLS after connecting)
        auth: {
            user: process.env.EMAIL_ADDRESS,
            pass: process.env.EMAIL_PASSWORD,
        },
    });
        const info = await transporter.sendMail({
            from: email, // sender address
            to: rec, // list of recipients
            subject: subject, // subject line
            html: message, // HTML body
        });

        console.log("Message sent: %s", info.messageId);
       return {success: true}
    } catch (err) {
        console.error("Error while sending mail:", err);
    }
}