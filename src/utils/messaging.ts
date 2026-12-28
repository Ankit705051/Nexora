import type { SmsPayload } from "../interfaces/iSmsPayload.js";
import type { WhatsAppPayload } from "../interfaces/iWhatsAppPayload.js";
import type { PushPayload } from "../interfaces/iPushPayload.js";

const isConfigured = (...vars: (string | undefined)[]): boolean =>
    vars.every((v) => Boolean(v));

export const sendSms = async (options: SmsPayload): Promise<void> => {
    if (!isConfigured(process.env.TWILIO_ACCOUNT_SID, process.env.TWILIO_AUTH_TOKEN, process.env.TWILIO_FROM_NUMBER)) {
        console.warn(`Twilio not configured ; skipping SMS to ${options.to}`);
        throw new Error("SMS provider is not configured");
    }
    // TODO: delegate to TwilioSmsAdapter
    console.warn(`SMS sending not implemented ; skipping SMS to ${options.to}`);
    throw new Error("SMS provider integration is not implemented");
};

export const sendWhatsAppMessage = async (options: WhatsAppPayload): Promise<void> => {
    if (!isConfigured(process.env.WHATSAPP_PHONE_NUMBER_ID, process.env.WHATSAPP_ACCESS_TOKEN)) {
        console.warn(`WhatsApp not configured ; skipping message to ${options.to}`);
        throw new Error("WhatsApp provider is not configured");
    }
    // TODO: delegate to MetaWhatsAppAdapter
    console.warn(`WhatsApp sending not implemented ; skipping message to ${options.to}`);
    throw new Error("WhatsApp provider integration is not implemented");
};

export const sendPushNotification = async (options: PushPayload): Promise<void> => {
    if (!isConfigured(process.env.FIREBASE_SERVICE_ACCOUNT_PATH)) {
        console.warn("Firebase not configured ; skipping push notification");
        throw new Error("Push provider is not configured");
    }
    // TODO: delegate to FirebasePushAdapter
    console.warn(`Push sending not implemented ; skipping notification to token ${options.token.slice(0, 8)}...`);
    throw new Error("Push provider integration is not implemented");
};
