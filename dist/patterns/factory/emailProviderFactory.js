import { AwsSesAdapter } from "../adapters/email/awsSesAdapter.js";
import { SendGridAdapter } from "../adapters/email/sendGridAdapter.js";
export class EmailProviderFactory {
    static create(provider) {
        const selected = provider ?? process.env.EMAIL_PROVIDER ?? "sendgrid";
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
//# sourceMappingURL=emailProviderFactory.js.map