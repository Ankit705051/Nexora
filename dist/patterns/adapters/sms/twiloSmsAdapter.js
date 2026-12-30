import twilio from "twilio";
export class TwilioSmsAdapter {
    client;
    fromNumber;
    constructor(accountSid, authToken, fromNumber) {
        if (!accountSid?.trim() || !authToken?.trim() || !fromNumber?.trim()) {
            throw new Error("Twilio configuration is incomplete");
        }
        this.client = twilio(accountSid, authToken);
        this.fromNumber = fromNumber;
    }
    async send(data) {
        await this.client.messages.create({
            body: data.message,
            from: this.fromNumber,
            to: data.to,
        });
    }
}
//# sourceMappingURL=twiloSmsAdapter.js.map