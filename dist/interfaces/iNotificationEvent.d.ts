export interface NotificationEvent {
    channel: "EMAIL" | "SMS" | "WHATSAPP" | "PUSH";
    success: boolean;
    error?: string;
    timestamp: Date;
}
