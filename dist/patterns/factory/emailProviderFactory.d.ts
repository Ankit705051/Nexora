import type { iEmailProvider } from "../../interfaces/iEmailProvider.js";
export type EmailProviderType = "ses" | "sendgrid";
export declare class EmailProviderFactory {
    static create(provider?: EmailProviderType): iEmailProvider;
}
