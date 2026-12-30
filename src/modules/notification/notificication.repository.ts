import { prisma } from "../../lib/prisma.js";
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

const notificationInclude = {
    template: true,
    attempts: {
        orderBy: { createdAt: "desc" as const },
        take: 10,
    },
};

export const createNotification = async (data: CreateNotificationData) => {
    return prisma.notification.create({
        data: {
            userId: data.userId,
            templateId: data.templateId,
            eventId: data.eventId,
            channel: data.channel,
        },
    });
};

export const getNotifications = async (userId: string, options?: GetNotificationsOptions) => {
    const where = {
        userId,
        ...(options?.status ? { status: options.status } : {}),
        ...(options?.channel ? { channel: options.channel } : {}),
    };

    return prisma.notification.findMany({
        where,
        orderBy: { createdAt: "desc" },
        ...(options?.includeDetails ? { include: notificationInclude } : {}),
        ...(options?.page !== undefined && options?.limit !== undefined
            ? { skip: (options.page - 1) * options.limit, take: options.limit }
            : {}),
    });
};

export const getNotificationById = async (id: string, userId?: string) => {
    return prisma.notification.findFirst({
        where: { id, ...(userId ? { userId } : {}) },
        include: notificationInclude,
    });
};

export const updateNotification = async (id: string, data: UpdateNotificationData) => {
    return prisma.notification.update({
        where: { id },
        data: {
            ...data,
        },
    });
};

export const notificationHistory = async (data: NotificationHistoryData) => {
    const where = {
        ...(data.userId ? { userId: data.userId } : {}),
        ...(data.status ? { status: data.status } : {}),
        ...(data.channel ? { channel: data.channel } : {}),
        ...(data.startTime || data.endTime
            ? {
                createdAt: {
                    ...(data.startTime ? { gte: data.startTime } : {}),
                    ...(data.endTime ? { lte: data.endTime } : {}),
                },
            }
            : {}),
    };

    const [notifications, total] = await prisma.$transaction([
        prisma.notification.findMany({
            where,
            orderBy: { createdAt: "desc" },
            skip: (data.page - 1) * data.limit,
            take: data.limit,
        }),
        prisma.notification.count({ where }),
    ]);

    return {
        notifications,
        pagination: {
            total,
            page: data.page,
            limit: data.limit,
            totalPages: Math.ceil(total / data.limit),
        },
    };
};
