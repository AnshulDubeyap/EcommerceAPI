import nodemailer from "nodemailer";
import { envirnoment } from "../envirnoments";
import { logger } from "./logger";

export const sendWelcomeEmail = async (toEmail:string, name:string, tempPassword:string, role: "seller" | "buyer" = "seller" ) => {
    const subject = role === "seller"
        ? "Your seller account is ready"
        : "Welcome to the marketplace";
    
}