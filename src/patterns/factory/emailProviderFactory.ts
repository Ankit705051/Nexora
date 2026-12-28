import type { iEmailProvider } from "../../interfaces/iEmailProvider.js";
import { AwsSesAdapter } from "../adapters/email/awsSesAdapter.js";
import { SendGridAdapter } from "../adapters/email/sendGridAdapter.js";

export type EmailProviderType = "ses" | "sendgrid";

export class EmailProviderFactory {
    public static create(provider?: EmailProviderType): iEmailProvider {
        const selected = provider ?? (process.env.EMAIL_PROVIDER as EmailProviderType | undefined) ?? "sendgrid";

        switch (selected) {
            case "ses":
                return new AwsSesAdapter();
            case "sendgrid": {
                const apiKey = process.env.SENDGRID_API_KEY;
                const fromEmail = process.env.EMAIL_FROM ?? process.env.MAIL_USERNAME;
                if (!apiKey || !fromEmail) {
                    throw new Error("SENDGRID_API_KEY and EMAIL_FROM are required for SendGrid");
                }
                return new SendGridAdapter(apiKey, fromEmail);
            }
            default:
                throw new Error(`Unsupported email provider: ${selected}`);
        }
    }
}
