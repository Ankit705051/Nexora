import type { iEmailProvider } from "../../../interfaces/iEmailProvider.js";
import type { EmailPayload } from "../../../interfaces/iEmailPayload.js";
export declare class SendGridAdapter implements iEmailProvider {
    private fromEmail;
    constructor(apikey: string, fromEmail: string);
    sendEmail(data: EmailPayload): Promise<void>;
}
