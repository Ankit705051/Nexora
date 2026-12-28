import twilio from "twilio";
import type { iSmsProvider } from "../../../interfaces/iSmsProvider.js";
import type { SmsPayload } from "../../../interfaces/iSmsPayload.js";

export class TwilioSmsAdapter implements iSmsProvider{
    private client:ReturnType<typeof twilio>;
    private fromNumber:string;

    constructor(
        accountSid:string,
        authToken:string, 
        fromNumber:string
    ){
       if(!accountSid?.trim() || !authToken?.trim() || !fromNumber?.trim()) {
        throw new Error ("Twilio configuration is incomplete");
       }
       this.client=twilio(accountSid,authToken);
       this.fromNumber=fromNumber;
    }
    public async send(data:SmsPayload):Promise<void>{
        await this.client.messages.create({
            body:data.message,
            from:this.fromNumber,
            to:data.to,
        });
    }
}