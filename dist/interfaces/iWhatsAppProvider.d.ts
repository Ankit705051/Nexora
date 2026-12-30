import type { WhatsAppPayload } from "./iWhatsAppPayload.js";
export interface iWhatsAppProvider {
    send(data: WhatsAppPayload): Promise<void>;
}
