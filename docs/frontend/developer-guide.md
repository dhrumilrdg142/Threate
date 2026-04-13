# Frontend Developer Documentation

## Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- ShadCN-style component structure
- Zustand for client state
- Axios for API calls
- Framer Motion for transitions and toast motion

## Folder Structure

```text
apps/web
├── app
│   ├── dashboard
│   ├── generator
│   ├── login
│   ├── page.tsx
│   ├── scheduler
│   ├── settings
│   └── signup
├── components
│   ├── forms
│   ├── layout
│   ├── shared
│   └── ui
├── lib
│   ├── api.ts
│   ├── mock-data.ts
│   ├── theme.ts
│   └── utils.ts
├── store
│   └── app-store.ts
├── styles
│   ├── globals.css
│   └── theme.css
└── types
    └── index.ts
```

## Theme System

- `styles/theme.css` defines all design tokens through CSS variables
- `styles/globals.css` maps variables into utilities and shared surface classes
- `lib/theme.ts` contains the theme configuration and token references
- `components/theme-provider.tsx` persists dark or light mode in local storage

Rule:

- Never hardcode product colors in components
- Use Tailwind tokens such as `bg-background`, `text-foreground`, `border-border`, or utility classes backed by CSS variables

## Component Architecture

- `components/ui` contains primitive building blocks like `Button`, `Card`, `Input`, and `Textarea`
- `components/layout` contains dashboard scaffolding like the sidebar and topbar
- `components/forms` contains page-specific forms
- `components/shared` contains small composable sections used across pages

## State Management

`store/app-store.ts` keeps:

- JWT token
- Current user
- Dashboard overview payload
- Posts
- Social accounts

Use the store for cross-page state that matters to authenticated flows. Keep short-lived form state local in the component.

## API Integration

`lib/api.ts` provides a shared Axios client with:

- `baseURL` from `NEXT_PUBLIC_API_URL`
- Request interceptor for JWT token injection
- Response interceptor that converts API failures into user-friendly `Error` instances

Recommended pattern:

1. Use `api.get` or `api.post` inside client components
2. Catch errors and send them into the toast system
3. Provide mock or skeleton fallback states so the UI remains resilient in local development

## Local Run

1. Create `apps/web/.env.local` from `apps/web/.env.example`
2. Run `npm install` at the repository root
3. Start the frontend with `npm run dev:web`
4. Ensure the API is running on the matching URL

## Production Notes

- Replace local token storage with secure cookie-based auth if strict browser security policy is required
- Add a real toast library or ShadCN-generated toast set if you want tighter alignment with generated components
- Add route protection middleware before shipping a live multi-user production environment
- Route AI requests through the Groq-backed API service in `apps/api/src/services/aiService.ts`
