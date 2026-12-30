const GRAPH_API_BASE = "https://graph.facebook.com/v21.0";
export class MetaWhatsAppAdapter {
    phoneNumberId;
    accessToken;
    constructor(phoneNumberId, accessToken) {
        if (!phoneNumberId?.trim()) {
            throw new Error("WhatsApp phone number ID is required");
        }
        if (!accessToken?.trim()) {
            throw new Error("WhatsApp access token is required");
        }
        this.phoneNumberId = phoneNumberId;
        this.accessToken = accessToken;
    }
    async send(data) {
        const response = await fetch(`${GRAPH_API_BASE}/${this.phoneNumberId}/messages`, {
            method: "POST",
            headers: {
                Authorization: `Bearer ${this.accessToken}`,
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                messaging_product: "whatsapp",
                to: data.to,
                type: "text",
                text: { body: data.message },
            }),
        });
        if (!response.ok) {
            const errorBody = await response.text();
            throw new Error(`WhatsApp API error ${response.status}: ${errorBody}`);
        }
    }
}
//# sourceMappingURL=metaWhatsAppAdapter.js.map