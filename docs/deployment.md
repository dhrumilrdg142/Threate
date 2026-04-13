# Deployment and Environment Guide

## Environment Variables

### API

Use `apps/api/.env.example`:

- `NODE_ENV`
- `PORT`
- `CLIENT_URL`
- `MONGODB_URI`
- `JWT_SECRET`
- `JWT_EXPIRES_IN`
- `APP_ENCRYPTION_KEY`
- `GROQ_API_KEY`
- `GROQ_MODEL`
- `CRON_SCHEDULE`
- `DEFAULT_PLAN`
- `LINKEDIN_CLIENT_ID`
- `LINKEDIN_CLIENT_SECRET`
- `LINKEDIN_REDIRECT_URI`
- `X_CLIENT_ID`
- `X_REDIRECT_URI`
- `FACEBOOK_APP_ID`
- `FACEBOOK_APP_SECRET`
- `FACEBOOK_REDIRECT_URI`
- `META_GRAPH_VERSION`

### Web

Use `apps/web/.env.example`:

- `NEXT_PUBLIC_API_URL`

## Vercel + Atlas + Node Deployment Path

1. Create a MongoDB Atlas cluster and whitelist your deployment IP ranges.
2. Deploy the API to a Node-compatible host.
3. Configure all API secrets in the host dashboard.
4. Point `CLIENT_URL` to the frontend domain.
5. Deploy the frontend to Vercel.
6. Set `NEXT_PUBLIC_API_URL` to the deployed API URL.
7. Configure provider callback URLs in LinkedIn, X, and Meta dashboards.
8. Test login, generation, scheduling, and social OAuth connection flows.

## Production Multi-User Social Architecture

- Provider app credentials live only on the backend as app-level secrets.
- End users never put LinkedIn, X, or Instagram credentials into `.env`.
- Each user connects accounts from the frontend with OAuth.
- Per-user provider access tokens are stored in MongoDB and encrypted at rest.
- The backend uses the encrypted per-user tokens later for publish and sync jobs.

## Subscription and SaaS Readiness

- `plan` on the `User` model defines the active tier
- `PLAN_LIMITS` enforces quota thresholds
- `Usage` tracks consumption metrics for future billing integration

Next production upgrade path:

1. Add Stripe billing objects and webhook handling
2. Introduce plan upgrade and downgrade flows
3. Connect usage overages to billing events
