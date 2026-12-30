import type { iNotificationSender } from "../../interfaces/iNotificationSender.js";
import type { SmsPayload } from "../../interfaces/iSmsPayload.js";
import type { iSmsProvider } from "../../interfaces/iSmsProvider.js";
import type { iEventPublisher } from "../observer/iEventsPublisher.js";
import type { NotificationEvent } from "../../interfaces/iNotificationEvent.js";
export declare class SmsStrategy implements iNotificationSender<SmsPayload> {
    private provider;
    private publisher?;
    constructor(provider?: iSmsProvider, publisher?: iEventPublisher<NotificationEvent>);
    send(data: SmsPayload): Promise<void>;
}
