import type { NotificationChannel, NotificationStatus } from "../../generated/prisma/client.js";
export interface CreateNotificationData {
    userId: string;
    templateId: string;
    eventId: string;
    channel: NotificationChannel;
}
export interface UpdateNotificationData {
    status?: NotificationStatus;
    retryCount?: number;
    maxRetries?: number;
    sentAt?: Date;
    nextRetry?: Date;
}
export interface NotificationHistoryData {
    userId?: string;
    page: number;
    limit: number;
    status?: NotificationStatus;
    channel?: NotificationChannel;
    startTime?: Date;
    endTime?: Date;
}
export interface GetNotificationsOptions {
    status?: NotificationStatus;
    channel?: NotificationChannel;
    includeDetails?: boolean;
    page?: number;
    limit?: number;
}
export declare const createNotification: (data: CreateNotificationData) => Promise<{
    id: string;
    userId: string;
    templateId: string;
    eventId: string;
    channel: NotificationChannel;
    status: NotificationStatus;
    retryCount: number;
    maxRetries: number;
    createdAt: Date;
    updatedAt: Date;
    sentAt: Date | null;
    nextRetry: Date | null;
}>;
export declare const getNotifications: (userId: string, options?: GetNotificationsOptions) => Promise<{
    id: string;
    userId: string;
    templateId: string;
    eventId: string;
    channel: NotificationChannel;
    status: NotificationStatus;
    retryCount: number;
    maxRetries: number;
    createdAt: Date;
    updatedAt: Date;
    sentAt: Date | null;
    nextRetry: Date | null;
}[]>;
export declare const getNotificationById: (id: string, userId?: string) => Promise<({
    attempts: {
        id: string;
        notificationId: string;
        message: string;
        status: NotificationStatus;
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
        channel: NotificationChannel;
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
    channel: NotificationChannel;
    status: NotificationStatus;
    retryCount: number;
    maxRetries: number;
    createdAt: Date;
    updatedAt: Date;
    sentAt: Date | null;
    nextRetry: Date | null;
}) | null>;
export declare const updateNotification: (id: string, data: UpdateNotificationData) => Promise<{
    id: string;
    userId: string;
    templateId: string;
    eventId: string;
    channel: NotificationChannel;
    status: NotificationStatus;
    retryCount: number;
    maxRetries: number;
    createdAt: Date;
    updatedAt: Date;
    sentAt: Date | null;
    nextRetry: Date | null;
}>;
export declare const notificationHistory: (data: NotificationHistoryData) => Promise<{
    notifications: {
        id: string;
        userId: string;
        templateId: string;
        eventId: string;
        channel: NotificationChannel;
        status: NotificationStatus;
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
