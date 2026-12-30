import type { iEmailProvider } from "../../../interfaces/iEmailProvider.js";
import type { EmailPayload } from "../../../interfaces/iEmailPayload.js";
export declare class AwsSesAdapter implements iEmailProvider {
    private client;
    private fromEmail;
    constructor();
    sendEmail(data: EmailPayload): Promise<void>;
}
