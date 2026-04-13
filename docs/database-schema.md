# Database Schema Design

## Collections

### `users`

Fields:

- `name`
- `email`
- `password`
- `avatarUrl`
- `plan`
- `oauthProviders.googleId`
- `profile.timezone`
- `profile.company`
- `profile.bio`
- `apiKeys.groqApiKeyEncrypted`
- `createdAt`
- `updatedAt`

Indexes:

- unique `email`

### `socialaccounts`

Fields:

- `userId`
- `platform`
- `username`
- `externalAccountId`
- `accessToken`
- `refreshToken`
- `status`
- `profileImageUrl`
- `metadata.followers`
- `metadata.lastSyncAt`
- `createdAt`
- `updatedAt`

Indexes:

- `userId`
- `platform`
- unique compound `userId + platform + externalAccountId`

### `posts`

Fields:

- `userId`
- `platform`
- `topic`
- `tone`
- `content`
- `hashtags`
- `status`
- `socialAccountId`
- `publishedAt`
- `analytics.impressions`
- `analytics.clicks`
- `analytics.engagementRate`
- `createdAt`
- `updatedAt`

Indexes:

- `userId + createdAt`
- `status`
- `platform`

### `scheduledposts`

Fields:

- `userId`
- `postId`
- `socialAccountId`
- `scheduledFor`
- `status`
- `retryCount`
- `lastError`
- `createdAt`
- `updatedAt`

Indexes:

- `status + scheduledFor`
- `userId`
- `postId`

### `usage`

Fields:

- `userId`
- `month`
- `aiGenerations`
- `scheduledPosts`
- `publishedPosts`
- `connectedAccounts`
- `createdAt`
- `updatedAt`

Indexes:

- unique `userId + month`

## Relationship Model

- One `User` has many `SocialAccount` records
- One `User` has many `Post` records
- One `User` has many `ScheduledPost` records
- One `User` has monthly `Usage` records
- One `Post` can be linked to one `SocialAccount` and one `ScheduledPost`

## Best Practices Used

- Every tenant-owned resource is scoped by `userId`
- Read-heavy dashboard collections are indexed by tenant and recency
- Scheduling uses queue-oriented status indexes
- Usage is separated for plan enforcement and billing readiness
