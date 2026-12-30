import type { EmailPayload } from "../interfaces/iEmailPayload.js";
import "dotenv/config";
export declare const sendMail: (options: EmailPayload) => Promise<boolean>;
export declare const sendVerficationEmail: (email: string, name: string | null | undefined, verificationToken: string) => Promise<void>;
export declare const sendPasswordResetEmail: (email: string, name: string | null | undefined, resetToken: string) => Promise<void>;
