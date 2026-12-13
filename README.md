# Thoughts — Full-Stack Blogging Platform

A full-stack, Medium-inspired publishing platform built as a TypeScript monorepo and deployed end-to-end on **Cloudflare Workers** with **PostgreSQL** connection pooling via **Cloudflare Hyperdrive**.

- **Live Frontend:** [medium-frontend.nikhilkum809.workers.dev](https://medium-frontend.nikhilkum809.workers.dev)
- **Live Backend API:** [backend.nikhilkum809.workers.dev](https://backend.nikhilkum809.workers.dev)

---

## Architecture & Tech Stack

| Layer | Technology |
| :--- | :--- |
| **Frontend** | React, TypeScript, Vite, Tailwind CSS, React Router, Axios |
| **Backend API** | Hono on Cloudflare Workers, JWT Authentication (`hono/jwt`) |
| **Database & ORM** | PostgreSQL (Aiven), Prisma ORM (Edge Client), Cloudflare Hyperdrive |
| **Shared Validation** | Zod schemas & inferred TypeScript types (`@nikhil-784/medium-common`) |
| **Hosting & Edge** | Cloudflare Workers (API Worker + Workers Static Assets SPA) |

### Monorepo Structure

```text
medium-blog/
├── backend/     # Hono REST API, Prisma schema & migrations, Cloudflare Worker config
├── common/      # Shared Zod validation schemas and TypeScript types
└── frontend/    # React + Vite + Tailwind CSS SPA deployed via Workers Static Assets
```
