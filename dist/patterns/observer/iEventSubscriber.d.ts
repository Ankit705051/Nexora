export interface iEventSubscriber<T = unknown> {
    update(event: T): Promise<void> | void;
}
