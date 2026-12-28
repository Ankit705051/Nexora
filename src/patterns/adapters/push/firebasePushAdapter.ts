import { createSign } from "node:crypto";
import { readFileSync } from "node:fs";

import type { iPushProvider } from "../../../interfaces/iPushProvider.js";
import type { PushPayload } from "../../../interfaces/iPushPayload.js";

const TOKEN_URL = "https://oauth2.googleapis.com/token";
const FCM_SCOPE = "https://www.googleapis.com/auth/firebase.messaging";
const TOKEN_URI = "https://oauth2.googleapis.com/token";

interface ServiceAccount {
    project_id: string;
    client_email: string;
    private_key: string;
}

export class FirebasePushAdapter implements iPushProvider {
    private serviceAccount: ServiceAccount;
    private accessToken: string | null = null;
    private tokenExpiresAt = 0;

    private constructor(serviceAccount: ServiceAccount) {
        this.serviceAccount = serviceAccount;
    }

    public static create(serviceAccountPath: string): FirebasePushAdapter {
        const raw = readFileSync(serviceAccountPath, "utf8");
        const serviceAccount = JSON.parse(raw) as ServiceAccount;

        if (!serviceAccount.project_id || !serviceAccount.client_email || !serviceAccount.private_key) {
            throw new Error("Invalid Firebase service account file");
        }
        return new FirebasePushAdapter(serviceAccount);
    }

    private base64url(input: string | Buffer): string {
        return Buffer.from(input).toString("base64url");
    }

    private async getAccessToken(): Promise<string> {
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

        const tokenResponse = await response.json() as { access_token: string; expires_in: number };
        this.accessToken = tokenResponse.access_token;
        this.tokenExpiresAt = Date.now() + (tokenResponse.expires_in - 60) * 1000;
        return this.accessToken;
    }

    public async send(data: PushPayload): Promise<void> {
        const accessToken = await this.getAccessToken();
        const projectId = this.serviceAccount.project_id;

        const response = await fetch(
            `https://fcm.googleapis.com/v1/projects/${projectId}/messages:send`,
            {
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
            }
        );

        if (!response.ok) {
            const errorBody = await response.text();
            throw new Error(`FCM error ${response.status}: ${errorBody}`);
        }
    }
}
