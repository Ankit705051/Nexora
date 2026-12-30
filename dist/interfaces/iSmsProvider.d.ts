import type { SmsPayload } from "./iSmsPayload.js";
export interface iSmsProvider {
    send(data: SmsPayload): Promise<void>;
}
