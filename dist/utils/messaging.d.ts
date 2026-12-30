import type { SmsPayload } from "../interfaces/iSmsPayload.js";
import type { WhatsAppPayload } from "../interfaces/iWhatsAppPayload.js";
import type { PushPayload } from "../interfaces/iPushPayload.js";
export declare const sendSms: (options: SmsPayload) => Promise<void>;
export declare const sendWhatsAppMessage: (options: WhatsAppPayload) => Promise<void>;
export declare const sendPushNotification: (options: PushPayload) => Promise<void>;
