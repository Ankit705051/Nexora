import { TwilioSmsAdapter } from "../adapters/sms/twiloSmsAdapter.js";
export class SmsProviderFactory {
    static create() {
        const accountSid = process.env.TWILIO_ACCOUNT_SID;
        const authToken = process.env.TWILIO_AUTH_TOKEN;
        const fromNumber = process.env.TWILIO_FROM_NUMBER;
        if (!accountSid || !authToken || !fromNumber) {
            throw new Error("TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN and TWILIO_FROM_NUMBER are required");
        }
        return new TwilioSmsAdapter(accountSid, authToken, fromNumber);
    }
}
//# sourceMappingURL=smsProviderFactory.js.map