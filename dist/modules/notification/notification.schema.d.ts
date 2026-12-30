import { z } from "zod";
export declare const createNotificationSchema: z.ZodObject<{
    userId: z.ZodOptional<z.ZodString>;
    templateId: z.ZodString;
    eventId: z.ZodOptional<z.ZodString>;
    channel: z.ZodOptional<z.ZodEnum<{
        EMAIL: "EMAIL";
        PUSH: "PUSH";
        SMS: "SMS";
        WHATSAPP: "WHATSAPP";
    }>>;
}, z.core.$strip>;
export declare const getNotificationsSchema: z.ZodObject<{
    page: z.ZodDefault<z.ZodCoercedNumber<unknown>>;
    limit: z.ZodDefault<z.ZodCoercedNumber<unknown>>;
    status: z.ZodOptional<z.ZodEnum<{
        CANCELLED: "CANCELLED";
        FAILED: "FAILED";
        PENDING: "PENDING";
        PROCESSING: "PROCESSING";
        SENT: "SENT";
    }>>;
    channel: z.ZodOptional<z.ZodEnum<{
        EMAIL: "EMAIL";
        PUSH: "PUSH";
        SMS: "SMS";
        WHATSAPP: "WHATSAPP";
    }>>;
}, z.core.$strip>;
export declare const getNotificationByUserIdSchema: z.ZodObject<{
    userId: z.ZodString;
}, z.core.$strip>;
export declare const getNotificationByIdSchema: z.ZodObject<{
    id: z.ZodString;
    userId: z.ZodString;
}, z.core.$strip>;
export declare const notificationParamsSchema: z.ZodObject<{
    id: z.ZodString;
}, z.core.$strip>;
export declare const updateNotificationSchema: z.ZodObject<{
    id: z.ZodString;
    status: z.ZodOptional<z.ZodEnum<{
        CANCELLED: "CANCELLED";
        FAILED: "FAILED";
        PENDING: "PENDING";
        PROCESSING: "PROCESSING";
        SENT: "SENT";
    }>>;
    retryCount: z.ZodOptional<z.ZodNumber>;
    maxRetries: z.ZodOptional<z.ZodNumber>;
    sentAt: z.ZodOptional<z.ZodString>;
    nextRetry: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
export declare const notificationHistorySchema: z.ZodObject<{
    page: z.ZodDefault<z.ZodCoercedNumber<unknown>>;
    limit: z.ZodDefault<z.ZodCoercedNumber<unknown>>;
    status: z.ZodOptional<z.ZodEnum<{
        CANCELLED: "CANCELLED";
        FAILED: "FAILED";
        PENDING: "PENDING";
        PROCESSING: "PROCESSING";
        SENT: "SENT";
    }>>;
    channel: z.ZodOptional<z.ZodEnum<{
        EMAIL: "EMAIL";
        PUSH: "PUSH";
        SMS: "SMS";
        WHATSAPP: "WHATSAPP";
    }>>;
    startTime: z.ZodOptional<z.ZodString>;
    endTime: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
