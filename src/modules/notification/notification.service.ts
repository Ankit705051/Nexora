import * as notificationRepository from "./notificication.repository.js";
import { AppError } from "../../utils/AppError.js";
import { z } from "zod";
import {
    createNotificationSchema,
    getNotificationsSchema,
    notificationHistorySchema,
    updateNotificationSchema,
} from "./notification.schema.js";
import { prisma } from "../../lib/prisma.js";

type createNotificationInput = z.infer<typeof createNotificationSchema> & { userId: string };
type getNotificationsInput = z.infer<typeof getNotificationsSchema>;
type notificationHistoryInput = z.infer<typeof notificationHistorySchema>;
type updateNotificationInput = z.infer<typeof updateNotificationSchema>;

export const createNotificationService = async (data: createNotificationInput) => {
    const user = await prisma.user.findUnique({ 
            where: { id: data.userId },
            select:{
                id:true,
                isActive:true,
            },
       });
    if (!user) {
        throw new AppError(404, "User not found", "USER_NOT_FOUND");
    }
    if(!user.isActive){
        throw new AppError(403,"user is inactive","USER_INACTIVE");
    }
    const template = await prisma.notificationTemplate.findUnique({
        where: { id: data.templateId },
    });
    if (!template) {
        throw new AppError(404, "Template not found", "TEMPLATE_NOT_FOUND");
    }
    if (!template.active) {
        throw new AppError(400, "Template is inactive", "TEMPLATE_INACTIVE");
    }
   
    const event=await prisma.notificationEvent.findUnique({
        where:{
            id:template.eventId
        },
    })
    if(!event || !event.active){
        throw new AppError(400, "Event is unavailable", "EVENT_INACTIVE");
    }

    const channelConfig = await prisma.channelConfig.findUnique({
        where: {
            channel: template.channel,
        }
    })
    if (!channelConfig || !channelConfig.enabled) {
        throw new AppError(403, "channel is disabled", "CHANNEL_DISABLED");
    }

    const preference = await prisma.userNotificationPreference.findUnique({
        where: {
            userId_eventId_channel: {
                userId: user.id,
                eventId: event.id,
                channel: template.channel,
            }
        }
    })
    if (!event.isMandatory && preference && !preference.enabled) {
        throw new AppError(
            403,
            "Notification preference is disabled",
            "NOTIFICATION_PREFERENCE_DISABLED"
        );
    }
    return notificationRepository.createNotification({
        userId: user.id,
        templateId: data.templateId,
        eventId: template.eventId,
        channel: template.channel,
    });
};

export const getNotificationService = async (data: getNotificationsInput,userId:string) => {
    return notificationRepository.getNotifications(userId, {
        status: data.status,
        channel: data.channel,
        page: data.page,
        limit: data.limit,
    });
};

export const getNotificationByIdService = async (
    id: string,
    userId: string
) => {
    const notification =
        await notificationRepository.getNotificationById(id, userId);

    if (!notification) {
        throw new AppError(
            404,
            "Notification not found",
            "NOTIFICATION_NOT_FOUND"
        );
    }

    return notification;
};

export const notificationHistoryService = async (data: notificationHistoryInput, userId: string) => {
    return notificationRepository.notificationHistory({
        userId,
        page: data.page,
        limit: data.limit,
        status: data.status,
        channel: data.channel,
        startTime: data.startTime ? new Date(data.startTime) : undefined,
        endTime: data.endTime ? new Date(data.endTime) : undefined,
    });
};

export const updateNotificationService = async (data: updateNotificationInput) => {
    return notificationRepository.updateNotification(data.id, {
        status: data.status,
        retryCount: data.retryCount,
        maxRetries: data.maxRetries,
        sentAt: data.sentAt ? new Date(data.sentAt) : undefined,
        nextRetry: data.nextRetry ? new Date(data.nextRetry) : undefined,
    });
};
