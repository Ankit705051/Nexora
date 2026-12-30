import type { Request, Response } from "express";
import { z } from "zod";

import { asynchandler } from "../../utils/asyncHandler.js";
import { sendCreated, sendOk } from "../../utils/response.js";
import { AppError } from "../../utils/AppError.js";
import type { JwtUser } from "../../types/auth.type.js";
import * as notificationService from "./notification.service.js";
import {
    getNotificationsSchema,
    notificationHistorySchema,
} from "./notification.schema.js";

type GetNotificationsQuery = z.infer<typeof getNotificationsSchema>;
type NotificationHistoryQuery = z.infer<typeof notificationHistorySchema>;

const requireUser = (req: Request): JwtUser => {
    const user = req.user;
    if (!user || typeof user === "string" || !("id" in user)) {
        throw new AppError(401, "Unauthorized", "UNAUTHORIZED");
    }
    return user as JwtUser;
};

export const createNotification = asynchandler(
    async (req: Request, res: Response) => {
        const user = requireUser(req);

        const userId = user.role === "USER"
            ? user.id
            : (req.body.userId ?? user.id);

        const notification = await notificationService.createNotificationService({
            ...req.body,
            userId,
        });

        sendCreated(res, "Notification created successfully", notification);
    }
);

export const getNotifications = asynchandler(
    async (req: Request, res: Response) => {
        const user = requireUser(req);

        const notifications = await notificationService.getNotificationService(
            req.query as unknown as GetNotificationsQuery,
            user.id
        );

        sendOk(res, "Notifications fetched successfully", notifications);
    }
);

export const getNotificationById = asynchandler(
    async (req: Request, res: Response) => {
        const user = requireUser(req);

        const notification = await notificationService.getNotificationByIdService(
            req.params.id as string,
            user.id
        );

        sendOk(res, "Notification fetched successfully", notification);
    }
);

export const getNotificationHistory = asynchandler(
    async (req: Request, res: Response) => {
        const user = requireUser(req);

        const history = await notificationService.notificationHistoryService(
            req.query as unknown as NotificationHistoryQuery,
            user.id
        );

        sendOk(res, "Notification history fetched successfully", history);
    }
);
