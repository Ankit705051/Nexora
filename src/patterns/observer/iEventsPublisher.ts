import type { iEventSubscriber } from "./iEventSubscriber.js";

export interface iEventPublisher<T = unknown> {
    subscribe(subscriber: iEventSubscriber<T>): void;
    unsubscribe(subscriber: iEventSubscriber<T>): void;
    publish(event: T): Promise<void>;
}