import type { iPushProvider } from "../../interfaces/iPushProvider.js";
import { FirebasePushAdapter } from "../adapters/push/firebasePushAdapter.js";

export class PushProviderFactory {
    public static create(): iPushProvider {
        const serviceAccountPath = process.env.FIREBASE_SERVICE_ACCOUNT_PATH;

        if (!serviceAccountPath) {
            throw new Error("FIREBASE_SERVICE_ACCOUNT_PATH is required");
        }
        return FirebasePushAdapter.create(serviceAccountPath);
    }
}
