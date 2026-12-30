import { PushProviderFactory } from "../factory/pushProviderFactory.js";
export class PushStrategy {
    provider;
    publisher;
    constructor(provider = PushProviderFactory.create(), publisher) {
        this.provider = provider;
        this.publisher = publisher;
    }
    async send(data) {
        try {
            await this.provider.send(data);
            await this.publisher?.publish({
                channel: "PUSH",
                success: true,
                timestamp: new Date(),
            });
        }
        catch (error) {
            await this.publisher?.publish({
                channel: "PUSH",
                success: false,
                error: error instanceof Error ? error.message : String(error),
                timestamp: new Date(),
            });
            throw error;
        }
    }
}
//# sourceMappingURL=pushSender.js.map