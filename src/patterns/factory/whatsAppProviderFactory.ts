import type { iWhatsAppProvider } from "../../interfaces/iWhatsAppProvider.js";
import { MetaWhatsAppAdapter } from "../adapters/whatsapp/metaWhatsAppAdapter.js";

export class WhatsAppProviderFactory {
    public static create(): iWhatsAppProvider {
        const phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID;
        const accessToken = process.env.WHATSAPP_ACCESS_TOKEN;

        if (!phoneNumberId || !accessToken) {
            throw new Error("WHATSAPP_PHONE_NUMBER_ID and WHATSAPP_ACCESS_TOKEN are required");
        }
        return new MetaWhatsAppAdapter(phoneNumberId, accessToken);
    }
}
