import { Router } from "express";

import authenticateUser from "../../middleware.ts/auth.middleware.js";
import { validate } from "../../middleware.ts/validate.middleware.js";
import {
    createNotification,
    getNotifications,
    getNotificationById,
    getNotificationHistory,
} from "./notification.controller.js";
import {
    createNotificationSchema,
    getNotificationsSchema,
    notificationHistorySchema,
    notificationParamsSchema,
} from "./notification.schema.js";

const router = Router();

router.use(authenticateUser);

router.post(
    "/",
    validate(createNotificationSchema),
    createNotification
);

router.get(
    "/",
    validate(getNotificationsSchema, "query"),
    getNotifications
);

router.get(
    "/history",
    validate(notificationHistorySchema, "query"),
    getNotificationHistory
);

router.get(
    "/:id",
    validate(notificationParamsSchema, "params"),
    getNotificationById
);

export default router;
