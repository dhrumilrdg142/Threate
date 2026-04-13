# Threate

Threate is a production-oriented AI SaaS platform for social media operations. It combines a premium Next.js dashboard with an Express API, MongoDB persistence, JWT authentication, Groq-powered post generation, scheduling workflows, and SaaS usage controls.

## Workspaces

- `apps/web` - Next.js frontend with App Router, Tailwind CSS, Zustand, Axios, motion, and theme tokens.
- `apps/api` - Express API with TypeScript, Mongoose, JWT auth, Zod validation, node-cron scheduling, rate limiting, and structured errors.
- `docs` - User-facing and technical documentation for frontend and backend.

## Quick Start

1. Copy `apps/api/.env.example` to `apps/api/.env`.
2. Copy `apps/web/.env.example` to `apps/web/.env.local`.
3. Install dependencies with `npm install`.
4. Run the API with `npm run dev:api`.
5. Run the web app with `npm run dev:web`.

## Product Scope

- Multi-platform social account management for Instagram, X, and LinkedIn
- AI-generated social posts with tone and platform optimization
- Post scheduling and publish queue orchestration
- Subscription-aware usage tracking and limits
- Theme-driven premium SaaS UI with dark mode by default

Documentation lives in the [`docs`](D:\webdevlopmant\Products\p8-Threate\docs) directory.
