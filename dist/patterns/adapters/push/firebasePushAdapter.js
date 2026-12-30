import { createSign } from "node:crypto";
import { readFileSync } from "node:fs";
const TOKEN_URL = "https://oauth2.googleapis.com/token";
const FCM_SCOPE = "https://www.googleapis.com/auth/firebase.messaging";
const TOKEN_URI = "https://oauth2.googleapis.com/token";
export class FirebasePushAdapter {
    serviceAccount;
    accessToken = null;
    tokenExpiresAt = 0;
    constructor(serviceAccount) {
        this.serviceAccount = serviceAccount;
    }
    static create(serviceAccountPath) {
        const raw = readFileSync(serviceAccountPath, "utf8");
        const serviceAccount = JSON.parse(raw);
        if (!serviceAccount.project_id || !serviceAccount.client_email || !serviceAccount.private_key) {
            throw new Error("Invalid Firebase service account file");
        }
        return new FirebasePushAdapter(serviceAccount);
    }
    base64url(input) {
        return Buffer.from(input).toString("base64url");
    }
    async getAccessToken() {
        if (this.accessToken && Date.now() < this.tokenExpiresAt) {
            return this.accessToken;
        }
        const now = Math.floor(Date.now() / 1000);
        const header = this.base64url(JSON.stringify({ alg: "RS256", typ: "JWT" }));
        const claims = this.base64url(JSON.stringify({
            iss: this.serviceAccount.client_email,
            scope: FCM_SCOPE,
            aud: TOKEN_URI,
            iat: now,
            exp: now + 3600,
        }));
        const unsigned = `${header}.${claims}`;
        const signer = createSign("RSA-SHA256");
        signer.update(unsigned);
        const signature = signer.sign(this.serviceAccount.private_key, "base64url");
        const jwt = `${unsigned}.${signature}`;
        const response = await fetch(TOKEN_URL, {
            method: "POST",
            headers: { "Content-Type": "application/x-www-form-urlencoded" },
            body: new URLSearchParams({
                grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
                assertion: jwt,
            }),
        });
        if (!response.ok) {
            const errorBody = await response.text();
            throw new Error(`Firebase auth error ${response.status}: ${errorBody}`);
        }
        const tokenResponse = await response.json();
        this.accessToken = tokenResponse.access_token;
        this.tokenExpiresAt = Date.now() + (tokenResponse.expires_in - 60) * 1000;
        return this.accessToken;
    }
    async send(data) {
        const accessToken = await this.getAccessToken();
        const projectId = this.serviceAccount.project_id;
        const response = await fetch(`https://fcm.googleapis.com/v1/projects/${projectId}/messages:send`, {
            method: "POST",
            headers: {
                Authorization: `Bearer ${accessToken}`,
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                message: {
                    token: data.token,
                    notification: {
                        title: data.title,
                        body: data.body,
                    },
                },
            }),
        });
        if (!response.ok) {
            const errorBody = await response.text();
            throw new Error(`FCM error ${response.status}: ${errorBody}`);
        }
    }
}
//# sourceMappingURL=firebasePushAdapter.js.map