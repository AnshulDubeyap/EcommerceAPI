// src/utils/testEmail.ts
import nodemailer from "nodemailer";
import { envirnoment } from "../envirnoments/index"; // Adjust path
import { logger } from "../utils/logger";

export const sendTestEmail = async () => {
    const transporter = nodemailer.createTransport({
        host: envirnoment.MAILER.MAILER_EMAIL_HOST,
        port: Number(envirnoment.MAILER.MAILER_EMAIL_PORT),
        secure: false,  // Use true for port 465
        auth: {
            user: envirnoment.MAILER.MAILER_EMAIL,
            pass: envirnoment.MAILER.MAILER_PASSWORD
        }
    });

    const testRecipient = envirnoment.MAILER.MAILER_EMAIL;  // Send to yourself first

    const mailOptions = {
        from: `"E-Commerce Test" <${envirnoment.MAILER.MAILER_EMAIL}>`,
        to: testRecipient,
        subject: "TEST EMAIL - Your SMTP is Working!",
        text: `
Hello!

This is a test email from your e-commerce backend.

If you received this, your email setup is working perfectly! 🎉

Date: ${new Date().toLocaleString()}

Best regards,
Your Backend
        `.trim()
    };

    try {
        const info = await transporter.sendMail(mailOptions);
        logger.info(`Test email sent successfully! MessageId: ${info.messageId}`);
        console.log("✅ Test email sent! Check your inbox/spam.");
        console.log("MessageId:", info.messageId);
    } catch (error: any) {
        logger.error("Failed to send test email", error);
        console.error("❌ Email failed:", error.message);
        if (error.code === "EAUTH") {
            console.error("Authentication failed — check email/password");
        }
    }
};