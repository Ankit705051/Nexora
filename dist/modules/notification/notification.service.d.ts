import { z } from "zod";
import { createNotificationSchema, getNotificationsSchema, notificationHistorySchema, updateNotificationSchema } from "./notification.schema.js";
type createNotificationInput = z.infer<typeof createNotificationSchema> & {
    userId: string;
};
type getNotificationsInput = z.infer<typeof getNotificationsSchema>;
type notificationHistoryInput = z.infer<typeof notificationHistorySchema>;
type updateNotificationInput = z.infer<typeof updateNotificationSchema>;
export declare const createNotificationService: (data: createNotificationInput) => Promise<{
    id: string;
    userId: string;
    templateId: string;
    eventId: string;
    channel: import("../../generated/prisma/enums.js").NotificationChannel;
    status: import("../../generated/prisma/enums.js").NotificationStatus;
    retryCount: number;
    maxRetries: number;
    createdAt: Date;
    updatedAt: Date;
    sentAt: Date | null;
    nextRetry: Date | null;
}>;
export declare const getNotificationService: (data: getNotificationsInput, userId: string) => Promise<{
    id: string;
    userId: string;
    templateId: string;
    eventId: string;
    channel: import("../../generated/prisma/enums.js").NotificationChannel;
    status: import("../../generated/prisma/enums.js").NotificationStatus;
    retryCount: number;
    maxRetries: number;
    createdAt: Date;
    updatedAt: Date;
    sentAt: Date | null;
    nextRetry: Date | null;
}[]>;
export declare const getNotificationByIdService: (id: string, userId: string) => Promise<{
    attempts: {
        id: string;
        notificationId: string;
        message: string;
        status: import("../../generated/prisma/enums.js").NotificationStatus;
        errorMessage: string | null;
        attemptNumber: number;
        providerResponse: import("@prisma/client/runtime/client").JsonValue | null;
        createdAt: Date;
        completedAt: Date | null;
    }[];
    template: {
        id: string;
        eventId: string;
        eventType: import("../../generated/prisma/enums.js").EventType;
        channel: import("../../generated/prisma/enums.js").NotificationChannel;
        subject: string | null;
        body: string;
        locale: string;
        active: boolean;
        createdByAdminId: string;
        createdAt: Date;
        updatedAt: Date;
    };
} & {
    id: string;
    userId: string;
    templateId: string;
    eventId: string;
    channel: import("../../generated/prisma/enums.js").NotificationChannel;
    status: import("../../generated/prisma/enums.js").NotificationStatus;
    retryCount: number;
    maxRetries: number;
    createdAt: Date;
    updatedAt: Date;
    sentAt: Date | null;
    nextRetry: Date | null;
}>;
export declare const notificationHistoryService: (data: notificationHistoryInput, userId: string) => Promise<{
    notifications: {
        id: string;
        userId: string;
        templateId: string;
        eventId: string;
        channel: import("../../generated/prisma/enums.js").NotificationChannel;
        status: import("../../generated/prisma/enums.js").NotificationStatus;
        retryCount: number;
        maxRetries: number;
        createdAt: Date;
        updatedAt: Date;
        sentAt: Date | null;
        nextRetry: Date | null;
    }[];
    pagination: {
        total: number;
        page: number;
        limit: number;
        totalPages: number;
    };
}>;
export declare const updateNotificationService: (data: updateNotificationInput) => Promise<{
    id: string;
    userId: string;
    templateId: string;
    eventId: string;
    channel: import("../../generated/prisma/enums.js").NotificationChannel;
    status: import("../../generated/prisma/enums.js").NotificationStatus;
    retryCount: number;
    maxRetries: number;
    createdAt: Date;
    updatedAt: Date;
    sentAt: Date | null;
    nextRetry: Date | null;
}>;
export {};
