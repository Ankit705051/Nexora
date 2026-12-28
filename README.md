# Nexora — Unified Notification Infrastructure

**A centralized, event-driven notification management platform for scalable multi-channel messaging.**

Nexora is a backend notification infrastructure designed to simplify and centralize notification delivery across multiple applications. It provides a unified API for managing, processing, and tracking notifications through different communication channels.

The platform aims to provide reliable notification delivery with reusable templates, asynchronous processing, automated retries, and centralized management.

---

## Features

### Implemented

- Multi-channel notification delivery:
  - Email (AWS SES, SendGrid, Nodemailer)
  - SMS (Twilio)
  - WhatsApp (Meta WhatsApp Cloud API)
  - Push Notifications (Firebase Cloud Messaging)
- Design-pattern-based notification pipeline:
  - **Strategy** — one sender per channel behind `iNotificationSender<TPayload>`
  - **Factory** — `NotificationFactory` + per-provider factories create channel senders and providers
  - **Adapter** — provider-specific implementations behind `iEmailProvider`, `iSmsProvider`, `iWhatsAppProvider`, `iPushProvider`
  - **Observer** — `EventPublisher` broadcasts `NotificationEvent`s to subscribers on every send attempt
- Constructor injection for providers and event publishers (easily mockable/testable).
- JWT authentication, Zod validation, bcrypt password hashing.
- User module with Prisma/PostgreSQL.

### Planned

- Event-driven notification processing.
- Asynchronous job processing with BullMQ.
- Redis-based queue management.
- Automatic retry mechanism with exponential backoff.
- Dead Letter Queue (DLQ).
- Idempotent notification processing.
- Delivery tracking and analytics.
- API key authentication for external applications.
- Provider fallback mechanisms.

---

## Tech Stack

| Technology | Purpose |
|---|---|
| TypeScript | Type-safe development |
| Node.js | Backend runtime |
| Express.js | REST API |
| PostgreSQL | Relational database |
| Prisma ORM | Database access |
| JWT | Authentication |
| Zod | Request validation |
| bcryptjs | Password hashing |
| AWS SDK (SES) | Email provider |
| SendGrid | Email provider |
| Nodemailer | Email provider |
| Twilio | SMS / WhatsApp provider |
| Firebase (FCM) | Push provider |
| Redis + BullMQ | Queue infrastructure (planned) |

---

## Project Structure

```text
Nexora/
├── prisma/
│   └── schema.prisma
├── src/
│   ├── config/
│   ├── interfaces/               # Contracts: payloads, providers, senders, events
│   │   ├── iNotificationSender.ts
│   │   ├── iEmailPayload.ts / iEmailProvider.ts
│   │   ├── iSmsPayload.ts / iSmsProvider.ts
│   │   ├── iWhatsAppPayload.ts / iWhatsAppProvider.ts
│   │   ├── iPushPayload.ts / iPushProvider.ts
│   │   ├── iNotificationEvent.ts
│   │   └── iEventSubscriber.ts / iEventPublisher.ts
│   ├── patterns/
│   │   ├── strategy/             # EmailStrategy, SmsStrategy, WhatsAppStrategy, PushStrategy
│   │   ├── factory/              # NotificationFactory + provider factories
│   │   ├── adapters/             # awsSes, sendGrid, twilio, metaWhatsApp, firebasePush
│   │   └── observer/             # EventPublisher + subscriber/publisher interfaces
│   ├── modules/
│   │   └── users/                # user routes, service, repository, schema
│   ├── utils/                    # mail.ts, messaging.ts, token, password, response, ...
│   ├── middleware.ts/
│   ├── types/
│   ├── lib/
│   ├── generated/                # Prisma client output
│   └── index.ts
├── .env
├── package.json
└── tsconfig.json
```

---

## Design Patterns

| Pattern | Implementation |
|---|---|
| Observer | `EventPublisher` (`patterns/observer/`) notifies `iEventSubscriber`s with `NotificationEvent`s on every send attempt |
| Factory | `NotificationFactory` creates channel strategies; `EmailProviderFactory`, `SmsProviderFactory`, `WhatsAppProviderFactory`, `PushProviderFactory` create provider adapters |
| Strategy | `EmailStrategy`, `SmsStrategy`, `WhatsAppStrategy`, `PushStrategy` implement `iNotificationSender<TPayload>` |
| Adapter | `AwsSesAdapter`, `SendGridAdapter`, `TwilioSmsAdapter`, `MetaWhatsAppAdapter`, `FirebasePushAdapter` implement provider interfaces |

### Usage

```ts
import EventPublisher from "./patterns/observer/eventPublisher.js";
import { NotificationFactory } from "./patterns/factory/notificationFactory.js";
import type { EmailPayload } from "./interfaces/iEmailPayload.js";

const publisher = new EventPublisher<NotificationEvent>();
publisher.subscribe(mySubscriber);

const sender = NotificationFactory.create("EMAIL", publisher);
await sender.send({ to: "user@example.com", subject: "Hi", html: "<p>Hello</p>" } satisfies EmailPayload);
```

---

## Environment Variables

### Application

```env
PORT=3000
NODE_ENV=development
DATABASE_URL=
ACCESS_TOKEN_SECRET=
REFRESH_TOKEN_SECRET=
```

### Email

```env
# Provider selection: "ses" | "sendgrid" (default: sendgrid)
EMAIL_PROVIDER=sendgrid
EMAIL_FROM=

# SendGrid
SENDGRID_API_KEY=

# AWS SES
AWS_REGION=
AWS_ACCESS_KEY_ID=
AWS_SECRET_ACCESS_KEY=
AWS_SES_FROM_EMAIL=

# Nodemailer (legacy mail.ts)
MAIL_HOST=
MAIL_PORT=
MAIL_USERNAME=
MAIL_PASSWORD=
```

### SMS (Twilio)

```env
TWILIO_ACCOUNT_SID=
TWILIO_AUTH_TOKEN=
TWILIO_FROM_NUMBER=
```

### WhatsApp (Meta Cloud API)

```env
WHATSAPP_PHONE_NUMBER_ID=
WHATSAPP_ACCESS_TOKEN=
```

### Push (Firebase Cloud Messaging)

```env
FIREBASE_SERVICE_ACCOUNT_PATH=
```

---

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/Ankit705051/Nexora.git
cd Nexora
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file and fill in the variables above.

### 4. Set up the database

```bash
npx prisma generate
npx prisma migrate dev
```

### 5. Run

```bash
npm run dev      # development (tsx watch)
npm run build    # compile to dist/
npm start        # run compiled output
```

---

## Security

- Password hashing using bcryptjs.
- JWT-based authentication with access/refresh token separation.
- Secure HTTP-only cookie configuration.
- Role-based authorization.
- Request validation using Zod.
- Rate limiting via express-rate-limit, security headers via helmet.

---

## Roadmap

- [x] Initial project setup
- [x] Core utility functions
- [x] Notification design patterns (observer, factory, strategy, adapter)
- [x] Channel provider adapters (SES, SendGrid, Twilio, WhatsApp, FCM)
- [ ] Database schema and migrations
- [ ] User authentication and authorization
- [ ] Admin management
- [ ] Notification template management
- [ ] Event-driven notification processing
- [ ] Redis and BullMQ integration
- [ ] Retry mechanism and DLQ
- [ ] Notification analytics
- [ ] API key authentication for external applications
- [ ] Testing and deployment

---

## Project Goal

The goal of Nexora is to provide a reusable notification infrastructure that allows multiple applications to manage their notification workflows through one centralized platform.

Instead of implementing notification logic separately in every application, developers integrate Nexora through its unified APIs and provider adapters.

---

## Author

**Ankit Kumar Pandey**

---

*Built with TypeScript, Node.js, and a focus on scalable backend architecture.*


**Ankit Kumar Pandey**

---

*Built with TypeScript, Node.js, and a focus on scalable backend architecture.*
