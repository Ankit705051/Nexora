import type { iNotificationSender } from "../../interfaces/iNotificationSender.js";
import type { WhatsAppPayload } from "../../interfaces/iWhatsAppPayload.js";
import type { iWhatsAppProvider } from "../../interfaces/iWhatsAppProvider.js";
import type { iEventPublisher } from "../observer/iEventsPublisher.js";
import type { NotificationEvent } from "../../interfaces/iNotificationEvent.js";
import { WhatsAppProviderFactory } from "../factory/whatsAppProviderFactory.js";

export class WhatsAppStrategy implements iNotificationSender<WhatsAppPayload> {
    private provider: iWhatsAppProvider;
    private publisher?: iEventPublisher<NotificationEvent>;

    constructor(
        provider: iWhatsAppProvider = WhatsAppProviderFactory.create(),
        publisher?: iEventPublisher<NotificationEvent>
    ) {
        this.provider = provider;
        this.publisher = publisher;
    }

    public async send(data: WhatsAppPayload): Promise<void> {
        try {
            await this.provider.send(data);
            await this.publisher?.publish({
                channel: "WHATSAPP",
                success: true,
                timestamp: new Date(),
            });
        } catch (error) {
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
