import { prisma } from "../../lib/prisma.js";
const notificationInclude = {
    template: true,
    attempts: {
        orderBy: { createdAt: "desc" },
        take: 10,
    },
};
export const createNotification = async (data) => {
    return prisma.notification.create({
        data: {
            userId: data.userId,
            templateId: data.templateId,
            eventId: data.eventId,
            channel: data.channel,
        },
    });
};
export const getNotifications = async (userId, options) => {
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
export const getNotificationById = async (id, userId) => {
    return prisma.notification.findFirst({
        where: { id, ...(userId ? { userId } : {}) },
        include: notificationInclude,
    });
};
export const updateNotification = async (id, data) => {
    return prisma.notification.update({
        where: { id },
        data: {
            ...data,
        },
    });
};
export const notificationHistory = async (data) => {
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
//# sourceMappingURL=notificication.repository.js.map