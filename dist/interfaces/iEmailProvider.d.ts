import type { EmailPayload } from "./iEmailPayload.js";
export interface iEmailProvider {
    sendEmail(data: EmailPayload): Promise<void>;
}
