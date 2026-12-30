import type { iWhatsAppProvider } from "../../../interfaces/iWhatsAppProvider.js";
import type { WhatsAppPayload } from "../../../interfaces/iWhatsAppPayload.js";
export declare class MetaWhatsAppAdapter implements iWhatsAppProvider {
    private phoneNumberId;
    private accessToken;
    constructor(phoneNumberId: string, accessToken: string);
    send(data: WhatsAppPayload): Promise<void>;
}
