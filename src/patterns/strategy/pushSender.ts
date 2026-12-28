import type { iNotificationSender } from "../../interfaces/iNotificationSender.js";
import type { PushPayload } from "../../interfaces/iPushPayload.js";
import type { iPushProvider } from "../../interfaces/iPushProvider.js";
import type { iEventPublisher } from "../observer/iEventsPublisher.js";
import type { NotificationEvent } from "../../interfaces/iNotificationEvent.js";
import { PushProviderFactory } from "../factory/pushProviderFactory.js";

export class PushStrategy implements iNotificationSender<PushPayload> {
    private provider: iPushProvider;
    private publisher?: iEventPublisher<NotificationEvent>;

    constructor(
        provider: iPushProvider = PushProviderFactory.create(),
        publisher?: iEventPublisher<NotificationEvent>
    ) {
        this.provider = provider;
        this.publisher = publisher;
    }

    public async send(data: PushPayload): Promise<void> {
        try {
            await this.provider.send(data);
            await this.publisher?.publish({
                channel: "PUSH",
                success: true,
                timestamp: new Date(),
            });
        } catch (error) {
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
