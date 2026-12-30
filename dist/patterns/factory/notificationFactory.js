import { EmailStrategy } from "../strategy/emailSender.js";
import { SmsStrategy } from "../strategy/smsSender.js";
import { WhatsAppStrategy } from "../strategy/whatsAppSender.js";
import { PushStrategy } from "../strategy/pushSender.js";
export class NotificationFactory {
    static create(channel, publisher) {
        switch (channel) {
            case "EMAIL":
                return new EmailStrategy(undefined, publisher);
            case "SMS":
                return new SmsStrategy(undefined, publisher);
            case "WHATSAPP":
                return new WhatsAppStrategy(undefined, publisher);
            case "PUSH":
                return new PushStrategy(undefined, publisher);
            default:
                throw new Error("Unsupported notification channel");
        }
    }
}
//# sourceMappingURL=notificationFactory.js.map