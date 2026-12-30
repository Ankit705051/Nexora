import { WhatsAppProviderFactory } from "../factory/whatsAppProviderFactory.js";
export class WhatsAppStrategy {
    provider;
    publisher;
    constructor(provider = WhatsAppProviderFactory.create(), publisher) {
        this.provider = provider;
        this.publisher = publisher;
    }
    async send(data) {
        try {
            await this.provider.send(data);
            await this.publisher?.publish({
                channel: "WHATSAPP",
                success: true,
                timestamp: new Date(),
            });
        }
        catch (error) {
            await this.publisher?.publish({
                channel: "WHATSAPP",
                success: false,
                error: error instanceof Error ? error.message : String(error),
                timestamp: new Date(),
            });
            throw error;
        }
    }
}
//# sourceMappingURL=whatsAppSender.js.map