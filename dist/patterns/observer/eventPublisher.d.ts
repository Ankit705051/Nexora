import type { iEventPublisher } from "./iEventsPublisher.js";
import type { iEventSubscriber } from "./iEventSubscriber.js";
declare class EventPublisher<T = unknown> implements iEventPublisher<T> {
    private observers;
    subscribe(observer: iEventSubscriber<T>): void;
    unsubscribe(observer: iEventSubscriber<T>): void;
    publish(event: T): Promise<void>;
}
export default EventPublisher;
