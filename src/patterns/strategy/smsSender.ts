import type { iNotificationSender } from "../../interfaces/iNotificationSender.js";
import type { SmsPayload } from "../../interfaces/iSmsPayload.js";
import type { iSmsProvider } from "../../interfaces/iSmsProvider.js";
import type { iEventPublisher } from "../observer/iEventsPublisher.js";
import type { NotificationEvent } from "../../interfaces/iNotificationEvent.js";
import { SmsProviderFactory } from "../factory/smsProviderFactory.js";

export class SmsStrategy implements iNotificationSender<SmsPayload> {
    private provider: iSmsProvider;
    private publisher?: iEventPublisher<NotificationEvent>;

    constructor(
        provider: iSmsProvider = SmsProviderFactory.create(),
        publisher?: iEventPublisher<NotificationEvent>
    ) {
        this.provider = provider;
        this.publisher = publisher;
    }

    public async send(data: SmsPayload): Promise<void> {
        try {
            await this.provider.send(data);
            await this.publisher?.publish({
                channel: "SMS",
                success: true,
                timestamp: new Date(),
            });
        } catch (error) {
            await this.publisher?.publish({
                channel: "SMS",
                success: false,
                error: error instanceof Error ? error.message : String(error),
                timestamp: new Date(),
            });
            throw error;
        }
    }
}
