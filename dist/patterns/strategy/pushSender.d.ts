import type { iNotificationSender } from "../../interfaces/iNotificationSender.js";
import type { PushPayload } from "../../interfaces/iPushPayload.js";
import type { iPushProvider } from "../../interfaces/iPushProvider.js";
import type { iEventPublisher } from "../observer/iEventsPublisher.js";
import type { NotificationEvent } from "../../interfaces/iNotificationEvent.js";
export declare class PushStrategy implements iNotificationSender<PushPayload> {
    private provider;
    private publisher?;
    constructor(provider?: iPushProvider, publisher?: iEventPublisher<NotificationEvent>);
    send(data: PushPayload): Promise<void>;
}
