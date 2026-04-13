# Frontend User Documentation

## Product Tour

Threate is designed as an AI-first social media workspace. The interface keeps the main action in the center so users can move quickly from idea to draft, from draft to schedule, and from schedule to publish.

## Pages

### Landing Page

- Explains the product value
- Highlights AI generation, scheduling, and unified account management
- Directs new users to signup and returning users to login

### Login

- Authenticates existing users with email and password
- Stores the JWT token locally for authenticated API requests
- Redirects the user into the dashboard after a successful login

### Signup

- Creates a new account
- Immediately issues a JWT token on success
- Starts the user in the main dashboard workspace

### Dashboard

- Shows connected account totals
- Shows how many posts have been generated and queued
- Displays recent AI drafts so users can quickly continue working

### Post Generator

- Takes a topic, tone, platform, and optional CTA
- Sends the request to the Groq generation endpoint
- Displays the generated content in a focused editor-like panel

### Scheduler

- Lets users assign a future publish time
- Shows an upcoming queue view
- Keeps scheduling simple and visible for campaign planning

### Settings

- Lets users manage profile details
- Provides a place to manage API keys and integration preferences
- Explains that sensitive keys should be saved through the backend

## Step-by-Step Usage

1. Sign up for a new account or log in.
2. Connect social accounts from the dashboard flow or integrations area.
3. Open the generator and describe the topic, tone, and platform.
4. Review the AI output and refine it if needed.
5. Move to the scheduler and assign a publish time.
6. Track queued items and usage in the dashboard.
7. Update profile details and AI credentials in settings.

## Error Experience

- User-facing messages are shown as toast notifications
- Raw backend errors are hidden
- Fallback content is shown when the API is unavailable so the UI never feels blank
