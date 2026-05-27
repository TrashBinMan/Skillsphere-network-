# Skillsphere Network

Full-stack web application — React + Vite frontend, Node.js/Express backend, PostgreSQL via Prisma ORM (hosted on Prisma's managed database).

---

## Prerequisites

Install these before anything else:

| Tool | Version | Download |
|------|---------|----------|
| Node.js | 18+ | https://nodejs.org |
| npm | Comes with Node | — |

> No local PostgreSQL needed — the database is hosted remotely on Prisma's managed service.

---

## Project Structure

```
Skillsphere-network-/
├── Skillsphere/
│   ├── backend/          # Node.js + Express + Prisma
│   │   ├── prisma/
│   │   │   └── schema.prisma
│   │   ├── lib/
│   │   │   └── prisma.ts
│   │   ├── generated/    # Auto-generated Prisma client (do not edit)
│   │   ├── script.ts     # DB seed / demo script
│   │   ├── .env          # DATABASE_URL lives here
│   │   └── package.json
│   │
│   └── frontend/         # React 19 + Vite
│       ├── src/
│       │   ├── App.jsx
│       │   └── main.jsx
│       └── package.json
│
├── .env                  # Root-level DATABASE_URL (used by root Prisma config)
└── prisma.config.ts      # Root Prisma config
```

---

## Environment Setup

The project uses a **Prisma-hosted PostgreSQL** database. You need to set the `DATABASE_URL` in two places:

### 1. `Skillsphere/backend/.env`

```env
DATABASE_URL="postgres://<user>:<password>@db.prisma.io:5432/postgres?sslmode=require"
```

### 2. `.env` (project root)

```env
DATABASE_URL="postgres://<user>:<password>@db.prisma.io:5432/postgres?sslmode=require"
```

> Replace `<user>` and `<password>` with your actual Prisma database credentials.  
> Get these from your [Prisma Data Platform](https://console.prisma.io) project dashboard.

---

## Installation

### Backend

```bash
cd Skillsphere/backend
npm install
```

### Frontend

```bash
cd Skillsphere/frontend
npm install
```

---

## Generate the Prisma Client

After installing backend dependencies, generate the Prisma client (required before running any backend code):

```bash
cd Skillsphere/backend
npx prisma generate
```

This outputs the client to `Skillsphere/backend/generated/prisma/`.

---

## Running the App

### Frontend (dev server)

```bash
cd Skillsphere/frontend
npm run dev
```

Opens at `http://localhost:5173` by default.

### Backend / Seed Script

The backend currently exposes a seed/demo script. Run it with:

```bash
cd Skillsphere/backend
npx ts-node script.ts
```

> If `ts-node` is not found: `npm install -g ts-node`

---

## Database

The schema is at `Skillsphere/backend/prisma/schema.prisma`.

**Current models:**
- `User` — id, email, name
- `Post` — id, title, content, published, authorId (FK → User)

### Push schema changes to the database

```bash
cd Skillsphere/backend
npx prisma db push
```

### Open Prisma Studio (visual DB browser)

```bash
cd Skillsphere/backend
npx prisma studio
```

---

## Key Dependencies

| Layer | Package | Purpose |
|-------|---------|---------|
| Frontend | react 19, react-dom | UI |
| Frontend | vite 8, @vitejs/plugin-react | Build / dev server |
| Backend | express 5 | HTTP server |
| Backend | prisma 7, @prisma/client | ORM + DB client |
| Backend | cors | Cross-origin requests |
| Backend | dotenv | Env variable loading |
| Backend | nodemon | Auto-reload in development |

---

## Common Issues

**`Cannot find module '@prisma/client'`**  
Run `npx prisma generate` inside `Skillsphere/backend/`.

**`Environment variable not found: DATABASE_URL`**  
Make sure both `.env` files exist and contain the correct connection string.

**`Error connecting to database`**  
Check your Prisma Data Platform dashboard to confirm the database is active and the credentials are correct.

**`ts-node` not found**  
Install globally: `npm install -g ts-node typescript`
