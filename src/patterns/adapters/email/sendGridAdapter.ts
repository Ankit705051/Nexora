import sgMail from "@sendgrid/mail"
import type { iEmailProvider } from "../../../interfaces/iEmailProvider.js"
import type {EmailPayload} from "../../../interfaces/iEmailPayload.js"

export class SendGridAdapter implements iEmailProvider {
    private fromEmail:string;

    constructor(apikey:string,fromEmail:string){
        if(!apikey?.trim()){
            throw new Error("Sendgrid API key is required");
        }
        if(!fromEmail?.trim()){
            throw new Error("Sendgrid sender email is rewuired");
        }
        sgMail.setApiKey(apikey);
        this.fromEmail=fromEmail;
    }
    public async sendEmail(data: EmailPayload): Promise<void> {
        await sgMail.send({
            to: data.to,
            from: this.fromEmail,
            subject: data.subject,
            html: data.html,
            ...(data.textBody ? { text: data.textBody } : {}),
        });
    }

}