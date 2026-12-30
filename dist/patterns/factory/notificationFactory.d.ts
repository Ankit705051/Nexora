import { EmailStrategy } from "../strategy/emailSender.js";
import { SmsStrategy } from "../strategy/smsSender.js";
import { WhatsAppStrategy } from "../strategy/whatsAppSender.js";
import { PushStrategy } from "../strategy/pushSender.js";
import type { iEventPublisher } from "../observer/iEventsPublisher.js";
import type { NotificationEvent } from "../../interfaces/iNotificationEvent.js";
export type NotificationChannel = "EMAIL" | "SMS" | "WHATSAPP" | "PUSH";
export declare class NotificationFactory {
    static create(channel: "EMAIL", publisher?: iEventPublisher<NotificationEvent>): EmailStrategy;
    static create(channel: "SMS", publisher?: iEventPublisher<NotificationEvent>): SmsStrategy;
    static create(channel: "WHATSAPP", publisher?: iEventPublisher<NotificationEvent>): WhatsAppStrategy;
    static create(channel: "PUSH", publisher?: iEventPublisher<NotificationEvent>): PushStrategy;
}
