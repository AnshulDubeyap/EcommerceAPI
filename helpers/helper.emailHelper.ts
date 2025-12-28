import nodemailer from "nodemailer";
import { envirnoment } from "../envirnoments/index";
import { logger } from "../utils/logger";


 export const sendSellerCredentials = async(
    email: string,
    password: string,
    tempPassword: string
)=>{

    const subject = "Your Seller account has been created!";

    const content = `
Hello ${"Seller"},

Your seller account has been successfully created on our e-commerce platform.

Here are your login credentials:
Email: ${email}
Temporary Password: ${tempPassword}

Please log in and change your password immediately after your first login.

Login here: https://yourfrontend.com/login

Best regards,
E-Commerce Admin Team
    `.trim();



    const transporter = nodemailer.createTransport({
        host: envirnoment.MAILER.MAILER_EMAIL_HOST,
        port: Number(envirnoment.MAILER.MAILER_EMAIL_PORT),
        secure: false,
        auth: {
            user: envirnoment.MAILER.MAILER_EMAIL,
            pass: envirnoment.MAILER.MAILER_PASSWORD
        }
    });


    try {
        await transporter.sendMail({
            from: `"E-Commerce Team" <${envirnoment.MAILER.MAILER_EMAIL}>`,
            to: email,
            subject,
            text: content.replace(/<[^>]*>/g, ""),
            html: content.replace(/\n/g, "<br>")
        });

        logger.info(`Seller credentials email sent to ${email}`);
    } catch (error: any) {
        logger.error("Failed to send seller credentials email", {
            email,
            error: error.message
        });
    }
}

