# Nexora – Unified Notification Infrastructure

**A centralized, event-driven notification management platform for scalable multi-channel messaging.**

Nexora is a backend notification infrastructure designed to simplify and centralize notification delivery across multiple applications. It provides a unified API for managing, processing, and tracking notifications through different communication channels.

The platform aims to provide reliable notification delivery with reusable templates, asynchronous processing, automated retries, and centralized management.

---

## 🚀 Features

### Core Features
- Centralized notification management.
- Multi-channel notification support.
  - Email
  - SMS
  - WhatsApp
  - Push Notifications
- Dynamic notification templates.
- User notification preferences.
- Admin and role-based access control.
- Notification history and status tracking.

### Advanced Features (Planned)
- Event-driven notification processing.
- Asynchronous job processing with BullMQ.
- Redis-based queue management.
- Automatic retry mechanism with exponential backoff.
- Dead Letter Queue (DLQ).
- Idempotent notification processing.
- Delivery tracking and analytics.
- API key authentication for external applications.
- Provider integration and fallback mechanisms.

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| TypeScript | Type-safe development |
| Node.js | Backend runtime |
| Express.js | REST API |
| PostgreSQL | Relational database |
| Prisma ORM | Database access |
| Redis | Caching and queue infrastructure |
| BullMQ | Background job processing |
| JWT | Authentication |
| Zod | Request validation |
| bcryptjs | Password hashing |

---

## 🏗️ Architecture

Nexora follows a modular backend architecture with separation of concerns.

```text
Nexora/
├── prisma/
│   ├── schema.prisma
│   └── migrations/
│
├── src/
│   ├── config/
│   ├── controllers/
│   ├── services/
│   ├── repositories/
│   │
│   ├── domain/
│   │   ├── entities/
│   │   ├── enums/
│   │   └── interfaces/
│   │
│   ├── patterns/
│   │   ├── observer/
│   │   ├── factory/
│   │   ├── strategy/
│   │   └── adapter/
│   │
│   ├── infrastructure/
│   │   ├── database/
│   │   ├── queue/
│   │   ├── redis/
│   │   └── workers/
│   │
│   ├── middleware/
│   ├── validators/
│   ├── errors/
│   ├── utils/
│   │
│   ├── app.ts
│   └── server.ts
│
├── tests/
├── .env.example
├── package.json
└── README.md
```

### 📊 Architecture Diagrams

**Services Architecture**

```mermaid
graph TB
    subgraph Clients["Client Applications"]
        AppA["Web App A"]
        AppB["Mobile App B"]
        Admin["Admin Panel"]
    end

    subgraph Nexora["Nexora Platform"]
        API["REST API<br/>(Express.js)"]
        Auth["Auth Middleware<br/>(JWT + RBAC)"]
        Val["Validation<br/>(Zod)"]
        NS["Notification Service"]
        TS["Template Service"]
        PS["Preference Service"]
        QS["Queue Service<br/>(BullMQ)"]
        W1["Email Worker"]
        W2["SMS Worker"]
        W3["WhatsApp Worker"]
        W4["Push Worker"]
    end

    subgraph Infra["Infrastructure"]
        Redis[("Redis<br/>Queue + Cache")]
        PG[("PostgreSQL<br/>(Prisma ORM)")]
    end

    subgraph Providers["External Providers"]
        SendGrid["SendGrid / SES"]
        Twilio["Twilio"]
        Meta["WhatsApp Business API"]
        FCM["Firebase FCM"]
    end

    AppA --> API
    AppB --> API
    Admin --> API
    API --> Auth --> Val --> NS
    NS --> TS
    NS --> PS
    NS --> PG
    NS --> QS --> Redis
    QS --> W1 & W2 & W3 & W4
    W1 --> SendGrid
    W2 --> Twilio
    W3 --> Meta
    W4 --> FCM
    W1 & W2 & W3 & W4 --> PG
```

**Notification UML Diagram**

```mermaid
sequenceDiagram
    participant App as Client Application
    participant API as Nexora API
    participant Svc as Notification Service
    participant DB as PostgreSQL
    participant Q as BullMQ / Redis
    participant W as Channel Worker
    participant P as Provider (Email/SMS/etc.)

    App->>API: POST /notifications (payload + channel)
    API->>API: Authenticate & validate (JWT, Zod)
    API->>Svc: Create notification request
    Svc->>DB: Check user preferences
    Svc->>Svc: Render template with variables
    Svc->>DB: Save notification (status: QUEUED)
    Svc->>Q: Enqueue job
    Q->>W: Dispatch job to channel worker
    W->>P: Send notification via provider adapter
    alt Success
        P-->>W: Delivered
        W->>DB: Update status (DELIVERED)
    else Failure
        P-->>W: Error
        W->>Q: Retry with exponential backoff
        Note over Q,W: After max retries → Dead Letter Queue
    end
    API-->>App: 202 Accepted + notification ID
```

**Notification Workflow**

```mermaid
flowchart LR
    A["Submit Notification<br/>(API Request)"] --> B{"Validate<br/>Request"}
    B -- Invalid --> C["Return 400 Error"]
    B -- Valid --> D["Authenticate<br/>& Authorize"]
    D --> E["Load Template<br/>& Preferences"]
    E --> F{"User opted in<br/>for channel?"}
    F -- No --> G["Mark SKIPPED"]
    F -- Yes --> H["Render Template<br/>with Variables"]
    H --> I["Persist Notification<br/>(QUEUED)"]
    I --> J["Enqueue Job<br/>(BullMQ)"]
    J --> K["Worker Picks Job"]
    K --> L{"Select Channel<br/>Sender (Factory)"}
    L --> M["Send via Provider<br/>(Adapter)"]
    M --> N{"Delivery<br/>Result"}
    N -- Success --> O["Status: DELIVERED"]
    N -- Failure --> P{"Retries<br/>remaining?"}
    P -- Yes --> Q["Exponential Backoff<br/>→ Re-queue"]
    Q --> K
    P -- No --> R["Status: FAILED<br/>→ Dead Letter Queue"]
```

---

## 🧩 Design Patterns

Nexora is designed around reusable software design principles and design patterns.

| Design Pattern | Purpose |
|---|---|
| Observer | React to application events |
| Factory | Create notification senders |
| Strategy | Support different notification channels |
| Adapter | Integrate external notification providers |

---

## 🧩 Design Patterns

Nexora is designed around reusable software design principles and design patterns.

| Design Pattern | Purpose |
|---|---|
| Observer | React to application events |
| Factory | Create notification senders |
| Strategy | Support different notification channels |
| Adapter | Integrate external notification providers |

---

## ⚙️ Getting Started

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

Create a `.env` file using `.env.example` as a reference.

```env
PORT=3000
NODE_ENV=development

DATABASE_URL=

ACCESS_TOKEN_SECRET=
REFRESH_TOKEN_SECRET=

REDIS_URL=
```

### 4. Set up the database

```bash
npx prisma generate
npx prisma migrate dev
```

### 5. Start the development server

```bash
npm run dev
```

---

## 🔐 Security

- Password hashing using bcryptjs.
- JWT-based authentication.
- Access and refresh token separation.
- Secure HTTP-only cookie configuration.
- Role-based authorization.
- Request validation using Zod.
- Secure token handling for email verification and password resets.

---

## 🗺️ Roadmap

- [x] Initial project setup
- [x] Core utility functions
- [ ] Database schema and migrations
- [ ] User authentication and authorization
- [ ] Admin management
- [ ] Notification template management
- [ ] Notification channel integration
- [ ] Event-driven notification processing
- [ ] Redis and BullMQ integration
- [ ] Retry mechanism and DLQ
- [ ] Notification analytics
- [ ] API key authentication for external applications
- [ ] Testing and deployment

---

## 🎯 Project Goal

The goal of Nexora is to provide a reusable notification infrastructure that allows multiple applications to manage their notification workflows through one centralized platform.

Instead of implementing notification logic separately in every application, developers will be able to integrate Nexora through its unified APIs.

---

## 👨‍💻 Author

**Ankit Kumar Pandey**

---

*Built with TypeScript, Node.js, and a focus on scalable backend architecture.*
