Nexora/
│
├── src/
│   ├── controllers/
│   │   ├── user.controller.ts
│   │   ├── application.controller.ts
│   │   ├── notification.controller.ts
│   │   ├── channel.controller.ts
│   │   ├── template.controller.ts
│   │   ├── analytics.controller.ts
│   │   └── admin.controller.ts
│   │
│   ├── domain/
│   │   ├── entities/
│   │   │   ├── User.ts
│   │   │   ├── Admin.ts
│   │   │   ├── Application.ts
│   │   │   ├── Notification.ts
│   │   │   ├── NotificationAttempt.ts
│   │   │   ├── NotificationTemplate.ts
│   │   │   ├── UserNotificationPreference.ts
│   │   │   └── ChannelConfig.ts
│   │   │
│   │   ├── enums/
│   │   │   ├── NotificationChannel.ts
│   │   │   ├── NotificationStatus.ts
│   │   │   ├── NotificationEventType.ts
│   │   │   ├── AdminRole.ts
│   │   │   └── DeliveryAttemptStatus.ts
│   │   │
│   │   └── interfaces/
│   │       ├── INotificationSender.ts
│   │       ├── INotificationRepository.ts
│   │       └── IEventSubscriber.ts
│   │
│   ├── services/
│   │   ├── NotificationManagementService.ts
│   │   ├── NotificationService.ts
│   │   ├── ApplicationService.ts
│   │   ├── PreferenceService.ts
│   │   ├── TemplateService.ts
│   │   ├── ChannelManagementService.ts
│   │   ├── RetryService.ts
│   │   ├── AnalyticsService.ts
│   │   └── AdminManagementService.ts
│   │
│   ├── patterns/
│   │   ├── observer/
│   │   │   ├── EventPublisher.ts
│   │   │   └── IEventSubscriber.ts
│   │   ├── factory/
│   │   │   └── NotificationFactory.ts
│   │   └── strategy/
│   │       ├── EmailSender.ts
│   │       ├── SMSSender.ts
│   │       ├── WhatsAppSender.ts
│   │       └── PushSender.ts
│   │
│   ├── infrastructure/
│   │   ├── database/
│   │   │   └── prisma/
│   │   ├── queue/
│   │   ├── redis/
│   │   ├── providers/
│   │   │   └── sns/
│   │   └── workers/
│   │
│   ├── middleware/
│   ├── logs/
│   ├── utils/
│   └── index.ts
│
├── prisma/
├── tests/
├── .env
├── package.json
└── tsconfig.json