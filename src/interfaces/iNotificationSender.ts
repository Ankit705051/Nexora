

export interface iNotificationSender<TPayload = unknown> {
    send(data: TPayload): Promise<void>;
}
