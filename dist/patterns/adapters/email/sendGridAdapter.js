import sgMail from "@sendgrid/mail";
export class SendGridAdapter {
    fromEmail;
    constructor(apikey, fromEmail) {
        if (!apikey?.trim()) {
            throw new Error("Sendgrid API key is required");
        }
        if (!fromEmail?.trim()) {
            throw new Error("Sendgrid sender email is rewuired");
        }
        sgMail.setApiKey(apikey);
        this.fromEmail = fromEmail;
    }
    async sendEmail(data) {
        await sgMail.send({
            to: data.to,
            from: this.fromEmail,
            subject: data.subject,
            html: data.html,
            ...(data.textBody ? { text: data.textBody } : {}),
        });
    }
}
//# sourceMappingURL=sendGridAdapter.js.map