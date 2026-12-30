import type { iNotificationSender } from "../../interfaces/iNotificationSender.js";
import type { EmailPayload } from "../../interfaces/iEmailPayload.js";
import type { iEmailProvider } from "../../interfaces/iEmailProvider.js";
import type { iEventPublisher } from "../observer/iEventsPublisher.js";
import type { NotificationEvent } from "../../interfaces/iNotificationEvent.js";
export declare class EmailStrategy implements iNotificationSender<EmailPayload> {
    private provider;
    private publisher?;
    constructor(provider?: iEmailProvider, publisher?: iEventPublisher<NotificationEvent>);
    send(data: EmailPayload): Promise<void>;
}
