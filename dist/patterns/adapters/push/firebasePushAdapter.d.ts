import type { iPushProvider } from "../../../interfaces/iPushProvider.js";
import type { PushPayload } from "../../../interfaces/iPushPayload.js";
export declare class FirebasePushAdapter implements iPushProvider {
    private serviceAccount;
    private accessToken;
    private tokenExpiresAt;
    private constructor();
    static create(serviceAccountPath: string): FirebasePushAdapter;
    private base64url;
    private getAccessToken;
    send(data: PushPayload): Promise<void>;
}
