export declare const AdminRole: {
    readonly SUPER_ADMIN: 'SUPER_ADMIN';
    readonly NOTIFICATION_ADMIN: 'NOTIFICATION_ADMIN';
};
export type AdminRole = (typeof AdminRole)[keyof typeof AdminRole];
export declare const NotificationStatus: {
    readonly PENDING: 'PENDING';
    readonly PROCESSING: 'PROCESSING';
    readonly SENT: 'SENT';
    readonly FAILED: 'FAILED';
    readonly CANCELLED: 'CANCELLED';
};
export type NotificationStatus = (typeof NotificationStatus)[keyof typeof NotificationStatus];
export declare const NotificationChannel: {
    readonly SMS: 'SMS';
    readonly PUSH: 'PUSH';
    readonly EMAIL: 'EMAIL';
    readonly WHATSAPP: 'WHATSAPP';
};
export type NotificationChannel = (typeof NotificationChannel)[keyof typeof NotificationChannel];
export declare const EventType: {
    readonly EMAIL_VERIFICATION: 'EMAIL_VERIFICATION';
    readonly PAYMENT_SUCCESS: 'PAYMENT_SUCCESS';
    readonly PAYMENT_FAILED: 'PAYMENT_FAILED';
    readonly ORDER_PLACED: 'ORDER_PLACED';
    readonly ORDER_SHIPPED: 'ORDER_SHIPPED';
    readonly OFFER: 'OFFER';
    readonly SUBSCRIPTION: 'SUBSCRIPTION';
};
export type EventType = (typeof EventType)[keyof typeof EventType];
export declare const Provider: {
    readonly AWS_SNS: 'AWS_SNS';
    readonly AWS_SES: 'AWS_SES';
    readonly TWILIO: 'TWILIO';
    readonly SENDGRID: 'SENDGRID';
    readonly FIREBASE: 'FIREBASE';
    readonly META_WHATSAPP: 'META_WHATSAPP';
};
export type Provider = (typeof Provider)[keyof typeof Provider];
