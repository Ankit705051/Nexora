import type { PushPayload } from "./iPushPayload.js";
export interface iPushProvider {
    send(data: PushPayload): Promise<void>;
}
