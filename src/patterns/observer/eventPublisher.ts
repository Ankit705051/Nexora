import type { iEventPublisher } from "./iEventsPublisher.js";
import type { iEventSubscriber } from "./iEventSubscriber.js";

class EventPublisher<T = unknown> implements iEventPublisher<T> {
    private observers: iEventSubscriber<T>[] = [];

    public subscribe(observer: iEventSubscriber<T>): void {
        const exist = this.observers.includes(observer);

        if (exist) {
            return;
        }

        this.observers.push(observer);
    }

    public unsubscribe(observer: iEventSubscriber<T>): void {
        this.observers = this.observers.filter(
            (sub) => sub !== observer
        );
    }

    public async publish(event: T): Promise<void> {
        const results = await Promise.allSettled(
            this.observers.map((observer) => observer.update(event))
        );

        results.forEach((result) => {
            if (result.status === "rejected") {
                console.error("Event subscriber failed:", result.reason);
            }
        });
    }
}

export default EventPublisher;