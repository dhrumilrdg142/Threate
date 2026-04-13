# Backend Technical and Product Documentation

## Architecture

- Runtime: Node.js
- Framework: Express.js
- Database: MongoDB with Mongoose
- Auth: JWT
- Validation: Zod
- Scheduling: node-cron
- AI Provider: Groq
- Logging: Pino + pino-http

## Folder Structure

```text
apps/api/src
├── app.ts
├── server.ts
├── config
├── constants
├── controllers
├── db
├── jobs
├── lib
├── middleware
├── models
├── routes
├── services
├── types
├── utils
└── validators
```

## API Response Contract

Success:

```json
{
  "success": true,
  "data": {},
  "message": "Request completed successfully"
}
```

Error:

```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Invalid request"
  }
}
```

## API Endpoints

### Auth

- `POST /api/auth/signup`
- `POST /api/auth/login`
- `GET /api/auth/me`

Example signup request:

```json
{
  "name": "Morgan Lee",
  "email": "morgan@example.com",
  "password": "SuperSecure123"
}
```

### Social Accounts

- `GET /api/social-accounts`
- `POST /api/social-accounts`
- `POST /api/social-accounts/oauth/:platform/start`
- `GET /api/social-accounts/oauth/:platform/callback`

Legacy/manual connect request for testing:

```json
{
  "platform": "linkedin",
  "username": "threatehq",
  "externalAccountId": "acct_123",
  "accessToken": "provider-access-token"
}
```

### Posts

- `GET /api/posts/dashboard`
- `GET /api/posts`
- `POST /api/posts/generate`
- `POST /api/posts/schedule`

Example generate request:

```json
{
  "topic": "Launching an AI social media assistant",
  "tone": "professional",
  "platform": "linkedin",
  "callToAction": "Book a demo"
}
```

Example schedule request:

```json
{
  "postId": "67c123456789012345678901",
  "socialAccountId": "67c123456789012345678902",
  "scheduledFor": "2026-04-08T17:30:00.000Z"
}
```

### Settings

- `GET /api/settings`
- `PATCH /api/settings`

### Usage

- `GET /api/usage`

## Database Schema Overview

### Users

- Stores identity, plan, profile, and encrypted Groq API key reference
- Indexed by email

### SocialAccounts

- Stores platform connection details per user
- Stores encrypted per-user provider tokens
- Unique compound index on `userId + platform + externalAccountId`

### Posts

- Stores generated or published content
- Indexed for dashboard retrieval by `userId + createdAt`

### ScheduledPosts

- Stores scheduling queue metadata
- Indexed by `status + scheduledFor` for cron pickup

### Usage

- Stores monthly quota usage per user
- Unique compound index on `userId + month`

## Authentication Flow

1. User authenticates with signup or login.
2. API signs a JWT with `userId`.
3. Frontend includes the token in the `Authorization` header.
4. `requireAuth` resolves the user and attaches it to the request.

## Social OAuth Flow

1. A logged-in user clicks Connect in the frontend.
2. The frontend calls `POST /api/social-accounts/oauth/:platform/start`.
3. The backend creates a short-lived OAuth session and returns a provider authorization URL.
4. The user authorizes the app with LinkedIn, X, or Meta.
5. The provider redirects to the backend callback route.
6. The backend exchanges the code for tokens, encrypts them, stores the account for that user, and redirects back to the frontend.

This is the production multi-user SaaS pattern. Only the SaaS owner's provider app credentials are stored in backend environment variables.

## Error Handling Strategy

- Custom `AppError` classes standardize status and error code
- Global error middleware converts all failures into safe JSON responses
- Zod errors become `VALIDATION_ERROR`
- Unknown failures become `INTERNAL_SERVER_ERROR`
- Logs are sent through Pino for production-friendly ingestion

## Deployment

### API

1. Provision a Node.js host such as Render, Railway, Fly.io, or AWS ECS.
2. Set the environment variables from `apps/api/.env.example`.
3. Connect MongoDB Atlas.
4. Build with `npm run build --workspace api`.
5. Start with `npm run start --workspace api`.

### Frontend

1. Deploy `apps/web` to Vercel.
2. Set `NEXT_PUBLIC_API_URL` to the API base URL.
3. Build with the default Next.js pipeline.

## Scaling Strategy

- Replace `node-cron` with BullMQ and Redis for horizontal scheduler scaling
- Replace local symmetric token encryption with a KMS-backed secret service
- Move analytics aggregation into background workers
- Add tenant-aware billing events and subscription webhooks
- Add retries, dead-letter queues, and provider-specific adapter modules
