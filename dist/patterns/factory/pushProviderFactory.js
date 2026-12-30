import { FirebasePushAdapter } from "../adapters/push/firebasePushAdapter.js";
export class PushProviderFactory {
    static create() {
        const serviceAccountPath = process.env.FIREBASE_SERVICE_ACCOUNT_PATH;
        if (!serviceAccountPath) {
            throw new Error("FIREBASE_SERVICE_ACCOUNT_PATH is required");
        }
        return FirebasePushAdapter.create(serviceAccountPath);
    }
}
//# sourceMappingURL=pushProviderFactory.js.map