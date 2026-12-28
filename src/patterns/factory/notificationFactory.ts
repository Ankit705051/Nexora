import { EmailStrategy } from "../strategy/emailSender.js";
import { SmsStrategy } from "../strategy/smsSender.js";
import { WhatsAppStrategy } from "../strategy/whatsAppSender.js";
import { PushStrategy } from "../strategy/pushSender.js";
import type { iEventPublisher } from "../observer/iEventsPublisher.js";
import type { NotificationEvent } from "../../interfaces/iNotificationEvent.js";

export type NotificationChannel =
    | "EMAIL"
    | "SMS"
    | "WHATSAPP"
    | "PUSH";

export class NotificationFactory {
    public static create(channel: "EMAIL", publisher?: iEventPublisher<NotificationEvent>): EmailStrategy;
    public static create(channel: "SMS", publisher?: iEventPublisher<NotificationEvent>): SmsStrategy;
    public static create(channel: "WHATSAPP", publisher?: iEventPublisher<NotificationEvent>): WhatsAppStrategy;
    public static create(channel: "PUSH", publisher?: iEventPublisher<NotificationEvent>): PushStrategy;
    public static create(channel: NotificationChannel, publisher?: iEventPublisher<NotificationEvent>) {
        switch (channel) {
            case "EMAIL":
                return new EmailStrategy(undefined, publisher);
            case "SMS":
                return new SmsStrategy(undefined, publisher);
            case "WHATSAPP":
                return new WhatsAppStrategy(undefined, publisher);
            case "PUSH":
                return new PushStrategy(undefined, publisher);
            default:
                throw new Error("Unsupported notification channel");
        }
    }
}
