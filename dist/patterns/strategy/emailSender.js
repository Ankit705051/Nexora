import { EmailProviderFactory } from "../factory/emailProviderFactory.js";
export class EmailStrategy {
    provider;
    publisher;
    constructor(provider = EmailProviderFactory.create(), publisher) {
        this.provider = provider;
        this.publisher = publisher;
    }
    async send(data) {
        try {
            await this.provider.sendEmail(data);
            await this.publisher?.publish({
                channel: "EMAIL",
                success: true,
                timestamp: new Date(),
            });
        }
        catch (error) {
            await this.publisher?.publish({
                channel: "EMAIL",
                success: false,
                error: error instanceof Error ? error.message : String(error),
                timestamp: new Date(),
            });
            throw error;
        }
    }
}
//# sourceMappingURL=emailSender.js.map