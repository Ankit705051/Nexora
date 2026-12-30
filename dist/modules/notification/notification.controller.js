import { asynchandler } from "../../utils/asyncHandler.js";
import { sendCreated, sendOk } from "../../utils/response.js";
import { AppError } from "../../utils/AppError.js";
import * as notificationService from "./notification.service.js";
const requireUser = (req) => {
    const user = req.user;
    if (!user || typeof user === "string" || !("id" in user)) {
        throw new AppError(401, "Unauthorized", "UNAUTHORIZED");
    }
    return user;
};
export const createNotification = asynchandler(async (req, res) => {
    const user = requireUser(req);
    const userId = user.role === "USER"
        ? user.id
        : (req.body.userId ?? user.id);
    const notification = await notificationService.createNotificationService({
        ...req.body,
        userId,
    });
    sendCreated(res, "Notification created successfully", notification);
});
export const getNotifications = asynchandler(async (req, res) => {
    const user = requireUser(req);
    const notifications = await notificationService.getNotificationService(req.query, user.id);
    sendOk(res, "Notifications fetched successfully", notifications);
});
export const getNotificationById = asynchandler(async (req, res) => {
    const user = requireUser(req);
    const notification = await notificationService.getNotificationByIdService(req.params.id, user.id);
    sendOk(res, "Notification fetched successfully", notification);
});
export const getNotificationHistory = asynchandler(async (req, res) => {
    const user = requireUser(req);
    const history = await notificationService.notificationHistoryService(req.query, user.id);
    sendOk(res, "Notification history fetched successfully", history);
});
//# sourceMappingURL=notification.controller.js.map