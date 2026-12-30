import { z } from "zod";

const notificationStatusSchema = z.enum([
    "PENDING",
    "PROCESSING",
    "SENT",
    "FAILED",
    "CANCELLED"
]);

const notificationChannelSchema = z.enum([
    "EMAIL",
    "SMS",
    "WHATSAPP",
    "PUSH"
]);

export const createNotificationSchema = z.object({
    userId: z.string().uuid().optional(),
    templateId: z.string().uuid(),
    eventId: z.string().uuid().optional(),
    channel: notificationChannelSchema.optional(),
});

export const getNotificationsSchema = z.object({
    page: z.coerce.number().int().min(1).default(1),
    limit: z.coerce.number().int().min(1).max(100).default(10),
    status: notificationStatusSchema.optional(),
    channel: notificationChannelSchema.optional(),
});

export const getNotificationByUserIdSchema = z.object({
    userId: z.string().uuid(),
});

export const getNotificationByIdSchema = z.object({
    id: z.string().uuid(),
    userId: z.string().uuid(),
});

export const notificationParamsSchema = z.object({
    id: z.string().uuid(),
});

export const updateNotificationSchema = z.object({
    id: z.string().uuid(),
    status: notificationStatusSchema.optional(),
    retryCount: z.number().int().min(0).optional(),
    maxRetries: z.number().int().min(0).optional(),
    sentAt: z.string().datetime().optional(),
    nextRetry: z.string().datetime().optional(),
}).refine(
    (data) => data.status !== undefined || data.retryCount !== undefined || data.maxRetries !== undefined
        || data.sentAt !== undefined || data.nextRetry !== undefined,
    {
        message: "At least one field must be provided",
        path: ["status"],
    }
);

export const notificationHistorySchema = z.object({
    page: z.coerce.number().int().min(1).default(1),
    limit: z.coerce.number().int().min(1).max(100).default(10),
    status: notificationStatusSchema.optional(),
    channel: notificationChannelSchema.optional(),
    startTime: z.string().datetime().optional(),
    endTime: z.string().datetime().optional(),
}).refine(
    (data) => {
        if (data.startTime && data.endTime) {
            return new Date(data.startTime) <= new Date(data.endTime);
        }
        return true;
    },
    {
        message: "startTime must be before or equal to endTime",
        path: ["endTime"],
    }
);
