export interface EmailPayload {
    to: string;
    subject: string;
    html: string;
    textBody?: string;
}
