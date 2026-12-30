import type { iNotificationSender } from "../../interfaces/iNotificationSender.js";
import type { WhatsAppPayload } from "../../interfaces/iWhatsAppPayload.js";
import type { iWhatsAppProvider } from "../../interfaces/iWhatsAppProvider.js";
import type { iEventPublisher } from "../observer/iEventsPublisher.js";
import type { NotificationEvent } from "../../interfaces/iNotificationEvent.js";
export declare class WhatsAppStrategy implements iNotificationSender<WhatsAppPayload> {
    private provider;
    private publisher?;
    constructor(provider?: iWhatsAppProvider, publisher?: iEventPublisher<NotificationEvent>);
    send(data: WhatsAppPayload): Promise<void>;
}
