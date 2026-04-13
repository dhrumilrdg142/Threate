# Backend User and Business Documentation

## What the Backend Does

The backend is the operating core of Threate. It handles identity, stores connected social accounts, generates Groq-powered content, manages scheduling, tracks usage for SaaS limits, and provides the data used by the dashboard.

## System Flow

1. A user signs up or logs in.
2. The API returns a JWT token.
3. The user connects one or more social accounts.
4. The frontend requests AI-generated post content.
5. The backend stores the generated draft and increments usage.
6. The user schedules a post for a connected account.
7. The scheduler checks for due posts and publishes them through provider adapters.
8. The dashboard reads posts, accounts, and usage summaries from the API.

## Why This Design Fits SaaS

- Multi-tenant data is scoped by `userId`
- Usage data supports plan limits and monetization
- Social integrations are isolated in a dedicated model
- Scheduling is decoupled from user requests so publishing can continue asynchronously

## Business Benefits

- Faster content velocity for customers
- Centralized social workflow management
- Clear expansion path into billing, team roles, approval workflows, and analytics upgrades
