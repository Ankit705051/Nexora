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

![Nexora Services Architecture](service_Achitecture.png)

**Notification UML class Daigram**

![Nexora Notification Flow](notification.png)

**Notification Workflow**

![Nexora Notification Workflow](notficationworkFlow.png)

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
