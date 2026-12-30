import { SESClient, SendEmailCommand } from "@aws-sdk/client-ses";
export class AwsSesAdapter {
    client;
    fromEmail;
    constructor() {
        const region = process.env.AWS_REGION;
        const accessKeyId = process.env.AWS_ACCESS_KEY_ID;
        const secretAccessKey = process.env.AWS_SECRET_ACCESS_KEY;
        const fromEmail = process.env.AWS_SES_FROM_EMAIL;
        if (!region || !accessKeyId || !secretAccessKey || !fromEmail) {
            throw new Error("AWS SES configuration is missing");
        }
        this.client = new SESClient({
            region,
            credentials: {
                accessKeyId,
                secretAccessKey,
            },
        });
        this.fromEmail = fromEmail;
    }
    async sendEmail(data) {
        await this.client.send(new SendEmailCommand({
            Source: this.fromEmail,
            Destination: {
                ToAddresses: [data.to],
            },
            Message: {
                Subject: {
                    Data: data.subject,
                    Charset: "UTF-8",
                },
                Body: {
                    Html: {
                        Data: data.html,
                        Charset: "UTF-8",
                    },
                    ...(data.textBody
                        ? {
                            Text: {
                                Data: data.textBody,
                                Charset: "UTF-8",
                            },
                        }
                        : {}),
                },
            },
        }));
    }
}
//# sourceMappingURL=awsSesAdapter.js.map