import type { iSmsProvider } from "../../../interfaces/iSmsProvider.js";
import type { SmsPayload } from "../../../interfaces/iSmsPayload.js";
export declare class TwilioSmsAdapter implements iSmsProvider {
    private client;
    private fromNumber;
    constructor(accountSid: string, authToken: string, fromNumber: string);
    send(data: SmsPayload): Promise<void>;
}
