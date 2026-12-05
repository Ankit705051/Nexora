import * as runtime from "@prisma/client/runtime/index-browser";
export type * from '../models.js';
export type * from './prismaNamespace.js';
export declare const Decimal: typeof runtime.Decimal;
export declare const NullTypes: {
    DbNull: (new (secret: never) => typeof runtime.DbNull);
    JsonNull: (new (secret: never) => typeof runtime.JsonNull);
    AnyNull: (new (secret: never) => typeof runtime.AnyNull);
};
/**
 * Helper for filtering JSON entries that have `null` on the database (empty on the db)
 *
 * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
 */
export declare const DbNull: import("@prisma/client-runtime-utils").DbNullClass;
/**
 * Helper for filtering JSON entries that have JSON `null` values (not empty on the db)
 *
 * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
 */
export declare const JsonNull: import("@prisma/client-runtime-utils").JsonNullClass;
/**
 * Helper for filtering JSON entries that are `Prisma.DbNull` or `Prisma.JsonNull`
 *
 * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
 */
export declare const AnyNull: import("@prisma/client-runtime-utils").AnyNullClass;
export declare const ModelName: {
    readonly User: 'User';
    readonly Admin: 'Admin';
    readonly Notification: 'Notification';
    readonly NotificationAttempt: 'NotificationAttempt';
    readonly NotificationTemplate: 'NotificationTemplate';
    readonly UserNotificationPreference: 'UserNotificationPreference';
    readonly ChannelConfig: 'ChannelConfig';
    readonly NotificationEvent: 'NotificationEvent';
};
export type ModelName = (typeof ModelName)[keyof typeof ModelName];
export declare const TransactionIsolationLevel: {
    readonly ReadUncommitted: 'ReadUncommitted';
    readonly ReadCommitted: 'ReadCommitted';
    readonly RepeatableRead: 'RepeatableRead';
    readonly Serializable: 'Serializable';
};
export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel];
export declare const UserScalarFieldEnum: {
    readonly id: 'id';
    readonly email: 'email';
    readonly name: 'name';
    readonly phoneNumber: 'phoneNumber';
    readonly whatsappNumber: 'whatsappNumber';
    readonly location: 'location';
    readonly isActive: 'isActive';
    readonly password: 'password';
    readonly resetPasswordToken: 'resetPasswordToken';
    readonly resetPasswordExpire: 'resetPasswordExpire';
    readonly verificationToken: 'verificationToken';
    readonly verificationExpire: 'verificationExpire';
    readonly verified: 'verified';
    readonly createdAt: 'createdAt';
    readonly updatedAt: 'updatedAt';
};
export type UserScalarFieldEnum = (typeof UserScalarFieldEnum)[keyof typeof UserScalarFieldEnum];
export declare const AdminScalarFieldEnum: {
    readonly id: 'id';
    readonly name: 'name';
    readonly email: 'email';
    readonly password: 'password';
    readonly role: 'role';
    readonly isActive: 'isActive';
    readonly createdAt: 'createdAt';
    readonly updatedAt: 'updatedAt';
};
export type AdminScalarFieldEnum = (typeof AdminScalarFieldEnum)[keyof typeof AdminScalarFieldEnum];
export declare const NotificationScalarFieldEnum: {
    readonly id: 'id';
    readonly userId: 'userId';
    readonly templateId: 'templateId';
    readonly eventId: 'eventId';
    readonly channel: 'channel';
    readonly status: 'status';
    readonly retryCount: 'retryCount';
    readonly maxRetries: 'maxRetries';
    readonly createdAt: 'createdAt';
    readonly updatedAt: 'updatedAt';
    readonly sentAt: 'sentAt';
    readonly nextRetry: 'nextRetry';
};
export type NotificationScalarFieldEnum = (typeof NotificationScalarFieldEnum)[keyof typeof NotificationScalarFieldEnum];
export declare const NotificationAttemptScalarFieldEnum: {
    readonly id: 'id';
    readonly notificationId: 'notificationId';
    readonly message: 'message';
    readonly status: 'status';
    readonly errorMessage: 'errorMessage';
    readonly attemptNumber: 'attemptNumber';
    readonly providerResponse: 'providerResponse';
    readonly createdAt: 'createdAt';
    readonly completedAt: 'completedAt';
};
export type NotificationAttemptScalarFieldEnum = (typeof NotificationAttemptScalarFieldEnum)[keyof typeof NotificationAttemptScalarFieldEnum];
export declare const NotificationTemplateScalarFieldEnum: {
    readonly id: 'id';
    readonly eventId: 'eventId';
    readonly eventType: 'eventType';
    readonly channel: 'channel';
    readonly subject: 'subject';
    readonly body: 'body';
    readonly locale: 'locale';
    readonly active: 'active';
    readonly createdByAdminId: 'createdByAdminId';
    readonly createdAt: 'createdAt';
    readonly updatedAt: 'updatedAt';
};
export type NotificationTemplateScalarFieldEnum = (typeof NotificationTemplateScalarFieldEnum)[keyof typeof NotificationTemplateScalarFieldEnum];
export declare const UserNotificationPreferenceScalarFieldEnum: {
    readonly id: 'id';
    readonly userId: 'userId';
    readonly eventId: 'eventId';
    readonly channel: 'channel';
    readonly enabled: 'enabled';
    readonly createdAt: 'createdAt';
    readonly updatedAt: 'updatedAt';
};
export type UserNotificationPreferenceScalarFieldEnum = (typeof UserNotificationPreferenceScalarFieldEnum)[keyof typeof UserNotificationPreferenceScalarFieldEnum];
export declare const ChannelConfigScalarFieldEnum: {
    readonly id: 'id';
    readonly channel: 'channel';
    readonly enabled: 'enabled';
    readonly providerName: 'providerName';
    readonly createdAt: 'createdAt';
    readonly updatedAt: 'updatedAt';
};
export type ChannelConfigScalarFieldEnum = (typeof ChannelConfigScalarFieldEnum)[keyof typeof ChannelConfigScalarFieldEnum];
export declare const NotificationEventScalarFieldEnum: {
    readonly id: 'id';
    readonly eventType: 'eventType';
    readonly description: 'description';
    readonly isMandatory: 'isMandatory';
    readonly active: 'active';
    readonly createdAt: 'createdAt';
    readonly updatedAt: 'updatedAt';
};
export type NotificationEventScalarFieldEnum = (typeof NotificationEventScalarFieldEnum)[keyof typeof NotificationEventScalarFieldEnum];
export declare const SortOrder: {
    readonly asc: 'asc';
    readonly desc: 'desc';
};
export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder];
export declare const NullableJsonNullValueInput: {
    readonly DbNull: import("@prisma/client-runtime-utils").DbNullClass;
    readonly JsonNull: import("@prisma/client-runtime-utils").JsonNullClass;
};
export type NullableJsonNullValueInput = (typeof NullableJsonNullValueInput)[keyof typeof NullableJsonNullValueInput];
export declare const QueryMode: {
    readonly default: 'default';
    readonly insensitive: 'insensitive';
};
export type QueryMode = (typeof QueryMode)[keyof typeof QueryMode];
export declare const NullsOrder: {
    readonly first: 'first';
    readonly last: 'last';
};
export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder];
export declare const JsonNullValueFilter: {
    readonly DbNull: import("@prisma/client-runtime-utils").DbNullClass;
    readonly JsonNull: import("@prisma/client-runtime-utils").JsonNullClass;
    readonly AnyNull: import("@prisma/client-runtime-utils").AnyNullClass;
};
export type JsonNullValueFilter = (typeof JsonNullValueFilter)[keyof typeof JsonNullValueFilter];
