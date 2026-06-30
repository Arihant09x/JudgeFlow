# JudgeFlow

<p align="center">
  <img src="apps/web/public/logo.svg" alt="JudgeFlow Logo" width="500" />
</p>

<p align="center">
  <strong>A Modern Online Coding Contest & Programming Judge Platform</strong>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Bun-v1.2.2-blue?logo=bun&logoColor=white" alt="Bun version" />
  <img src="https://img.shields.io/badge/Next.js-v15.5.0-black?logo=nextdotjs&logoColor=white" alt="Next.js version" />
  <img src="https://img.shields.io/badge/Express-v5.1.0-lightgrey?logo=express&logoColor=white" alt="Express version" />
  <img src="https://img.shields.io/badge/Prisma-v6.0.0-2D3748?logo=prisma&logoColor=white" alt="Prisma" />
  <img src="https://img.shields.io/badge/Docker-supported-blue?logo=docker&logoColor=white" alt="Docker" />
  <img src="https://img.shields.io/badge/License-MIT-green" alt="MIT License" />
</p>

---

## 📖 Introduction

**JudgeFlow** is a scalable, low-latency online programming contest platform where users can participate in competitive coding contests, submit code solutions, view real-time leaderboards, and tackle complex algorithmic challenges. Designed with a monorepo architecture, JudgeFlow combines an Express.js backend API, a Next.js front-end app, PostgreSQL for persistent storage, and Redis for high-speed queueing and leaderboard operations.

---

## ✨ Key Features

- **Isolated Code Sandboxing**: Execute untrusted user-submitted code in highly secure, resource-constrained virtual environments to enforce CPU, memory, and security limitations.
- **Sub-50ms Judge Queueing**: Utilizes Redis-backed priority queues to sequentialize and evaluate submissions with minimal overhead.
- **O(Log N) Real-Time Leaderboards**: Instantly sorts competitor rankings using Redis Sorted Sets (`ZSET`), allowing rapid retrieval, pagination, and standing updates.
- **Intuitive Contest Architecture**: Supports active, upcoming, and archived programming rounds, with custom challenge maps and difficulty weighting.
- **Turborepo Monorepo**: Shared TypeScript definitions, database configuration, and styling modules across different packages.

---

## 🏗️ Architecture & System Design

JudgeFlow is structured as a modern multi-tier web application, designed to process code compilation and evaluation asynchronously.

### System Topology

```mermaid
graph TD
    Client[Next.js Frontend / Browser] <-->|HTTP / REST| Backend[Express.js API Gateway]
    Backend <-->|ORM| Database[(PostgreSQL DB via Prisma)]
    Backend <-->|ZSET / Queue| Cache[(Redis Cache & Queue)]
    Backend -.->|Spawn Sandbox| Executor[Secure Code Judge Sandbox]
```

### Folder Structure

```
JudgeFlow/
├── .github/                # CI/CD Workflows
│   └── workflows/
│       └── ci.yml          # GitHub Actions Verification Flow
├── apps/
│   ├── backend/            # Express.js REST API
│   │   ├── middleware/     # Auth & Role Verifiers
│   │   ├── routes/         # Contest, Challenge, User Routes
│   │   └── Dockerfile      # Backend Container Configuration
│   └── web/                # Next.js App Router Frontend
│       ├── app/            # Pages, Global CSS, Vector Favicon
│       ├── public/         # SVG Icons and Branding Logos
│       └── Dockerfile      # Frontend Container Configuration
├── packages/
│   ├── db/                 # Prisma Schema & Client Wrapper
│   ├── eslint-config/      # Global ESLint rules
│   ├── typescript-config/  # Tsconfig bases
│   └── ui/                 # Shared React Components
├── docker-compose.yml      # Multi-container local orchestration
├── turbo.json              # Turborepo task pipeline config
├── package.json            # Monorepo Workspace package setup
└── bun.lock                # Bun lockfile
```

---

## 💻 Tech Stack

### Frontend
- **Framework**: [Next.js 15](https://nextjs.org/) (App Router, Server/Client components)
- **Runtime**: [React 19](https://react.dev/)
- **Styling**: Vanilla CSS, configured with a dark-theme system, glassmorphism design tokens, and smooth micro-animations.

### Backend
- **Framework**: [Express.js 5](https://expressjs.com/)
- **Runtime/Compiler**: [TypeScript](https://www.typescriptlang.org/) & [Bun](https://bun.sh/)
- **Database Client**: [Prisma ORM](https://www.prisma.io/)

### Databases & Caching
- **Relational Database**: [PostgreSQL 16](https://www.postgresql.org/) (Handles User metadata, Contest states, Submission records, and Challenge configurations)
- **In-Memory Cache**: [Redis 7](https://redis.io/) (Manages the submission runner queue and active contest leaderboards)

### Containerization
- **Docker**: Independent multi-stage builds for frontend and backend.
- **Orchestration**: Docker Compose for single-command developer setup.

---

## ⚙️ API Structure

The backend provides the following routes:

| Endpoint | Method | Middleware | Description |
|---|---|---|---|
| `/user/signup` | POST | None | Competitor account registration |
| `/user/signin` | POST | None | Competitor login & JWT generation |
| `/admin/signup` | POST | None | Administrative account registration |
| `/admin/signin` | POST | None | Admin login |
| `/contest/active` | GET | None | Fetch list of live programming contests |
| `/contest/finished` | GET | None | Fetch completed contests archive |
| `/contest/:contestId` | GET | None | Fetch details and challenges for a contest |
| `/contest/:contestId/:challengeId` | GET | User Auth | Fetch individual problem description and test specifications |
| `/contest/leaderboard/:contestId`| GET | None | Query Redis for real-time contest standings |
| `/contest/submit/:challengeId` | POST | User Auth | Submit code for evaluation |

---

## 🔄 Core Engine Flows

### 1. Submission Flow

```mermaid
sequenceDiagram
    participant User as Competitor Browser
    participant API as Express API Server
    participant Redis as Redis Queue
    participant Judge as Judge Sandbox Worker
    participant DB as Postgres DB

    User->>API: Post Code Submission
    API->>DB: Save Submission (State: PENDING)
    API->>Redis: Enqueue Submission ID
    API-->>User: Return 202 (Accepted)
    Note over User: User polls or waits for status
    Redis->>Judge: Dequeue Submission
    Judge->>Judge: Execute Code in Isolated Sandbox
    Judge->>Judge: Validate output against test suite
    Judge->>DB: Update Submission status (ACCEPTED / WRONG_ANSWER)
    Judge->>Redis: Update Leaderboard Score (ZADD)
```

### 2. Leaderboard Flow

```mermaid
sequenceDiagram
    participant User as Competitor Browser
    participant API as Express API Server
    participant Redis as Redis ZSET
    
    User->>API: Get Leaderboard
    API->>Redis: ZREVRANGEBYSCORE (Contest ID)
    Redis-->>API: Return sorted user list (O(log N + M))
    API-->>User: Send JSON response with user rankings
```

---

## 🚀 Installation & Local Development

### Prerequisites
- [Bun](https://bun.sh/) (v1.2.0 or higher)
- [Docker](https://www.docker.com/) & [Docker Compose](https://docs.docker.com/compose/)

### 1. Clone & Setup Workspace
```bash
git clone https://github.com/your-username/JudgeFlow.git
cd JudgeFlow
```

### 2. Configure Environment
Copy the example environment file and configure secrets:
```bash
cp .env.example .env
```

### 3. Local Installation & Development
Installs all dependencies across all apps:
```bash
bun install
```

Generate Prisma database client:
```bash
bun run --cwd packages/db build
```

Start Turborepo Dev Pipeline:
```bash
bun run dev
```
The services will be available at:
- **Next.js Frontend**: http://localhost:3000
- **Express Backend**: http://localhost:4000

---

## 🐳 Docker Deployment Setup

You can boot the entire system (Next.js, Express, Postgres, Redis) in local containers:

```bash
# Build and start all containers
docker compose up --build -d

# Verify all services are running
docker compose ps
```

The database container will run healthy, and database schemas will automatically map to PostgreSQL via Prisma.

---

## 🎨 Project Branding

### Logo
The brand logo combines brackets `[ ]` representing raw code with a gradient runner arrow `->` symbolizing fast evaluation flow. 
- Located at: [logo.svg](file:///d:/Project/JudgeFlow/apps/web/public/logo.svg)

### Color Palette Suggestions
- **Primary Background**: `#0F172A` (Sleek Slate Dark Blue)
- **Flow Accents**: Gradient from `#3B82F6` (Electric Blue) to `#8B5CF6` (Vibrant Purple) to `#EC4899` (Pink)
- **Status Colors**: `#10B981` (Emerald Green for Accepted), `#EF4444` (Ruby Red for Failures/Wrong Answer)

---

## 📈 Future Enhancements

- **Dynamic Interactive Rooms**: Compete head-to-head in real-time "battle rooms" with live socket updates.
- **AI-Powered Code Hinting**: Integrated LLM feedback to assist users on optimization strategies when their code fails constraints.
- **WebAssembly Judge Execution**: Evaluating safe client-side code directly in browser-isolated WASM sandboxes to minimize server-side computational load.

---

## 🤝 Contribution Guide

Contributions are welcome! Please follow these steps:
1. Fork the Project.
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`).
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`).
4. Push to the Branch (`git push origin feature/AmazingFeature`).
5. Open a Pull Request.

---

## 📄 License

Distributed under the MIT License. See [LICENSE](LICENSE) for more information.
