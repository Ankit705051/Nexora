import type { iNotificationSender } from "../../interfaces/iNotificationSender.js";
import type { EmailPayload } from "../../interfaces/iEmailPayload.js";
import type { iEmailProvider } from "../../interfaces/iEmailProvider.js";
import type { iEventPublisher } from "../observer/iEventsPublisher.js";
import type { NotificationEvent } from "../../interfaces/iNotificationEvent.js";
import { EmailProviderFactory } from "../factory/emailProviderFactory.js";

export class EmailStrategy implements iNotificationSender<EmailPayload> {
    private provider: iEmailProvider;
    private publisher?: iEventPublisher<NotificationEvent>;

    constructor(
        provider: iEmailProvider = EmailProviderFactory.create(),
        publisher?: iEventPublisher<NotificationEvent>
    ) {
        this.provider = provider;
        this.publisher = publisher;
    }

    public async send(data: EmailPayload): Promise<void> {
        try {
            await this.provider.sendEmail(data);
            await this.publisher?.publish({
                channel: "EMAIL",
                success: true,
                timestamp: new Date(),
            });
        } catch (error) {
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
