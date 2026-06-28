# Aastana HQ OS

Enterprise-grade Digital Khanqah Operating System built to preserve, organize, manage, and publish spiritual, educational, historical, and administrative content.

## Project Overview
Aastana HQ OS combines a CMS, knowledge base, digital archive, multimedia management, community management, and AI-assisted tools into one scalable system. The platform is designed for long-term growth, modularity, and maintainability.

## Architecture
We use a **Modular Monolith** architecture.
- Every major feature is developed as an independent module under `src/features/`.
- Cross-cutting concerns are organized inside `src/shared/` or top-level `src/` directories (e.g., `lib/`, `components/`, `hooks/`, `providers/`).
- **Framework**: Next.js (App Router)
- **Styling**: Tailwind CSS, shadcn/ui
- **Backend**: Supabase (PostgreSQL, Storage, Realtime)
- **Type Safety**: Strict TypeScript

## Folder Structure
```text
src/
├── app/          # Next.js App Router and Layouts
├── components/   # Shared UI components (shadcn/ui, base UI)
├── features/     # Domain-driven features (auth, cms, etc.)
├── hooks/        # Shared React hooks
├── lib/          # Shared utilities and core setup (e.g. Supabase client)
├── providers/    # Global React Providers (Theme, Auth)
├── services/     # External API services and fetching logic
├── styles/       # Global CSS styles
├── types/        # Global TypeScript definitions
├── utils/        # Helper functions
├── config/       # Global configurations
└── constants/    # Global constants
```

## Setup Instructions
1. Install dependencies using `pnpm`:
   ```bash
   pnpm install
   ```
2. Copy the `.env.example` file to `.env.local` and populate the placeholders:
   ```bash
   cp .env.example .env.local
   ```
3. Initialize the development environment.

## Development Commands
- **Start development server:** `pnpm dev`
- **Build for production:** `pnpm build`
- **Start production server:** `pnpm start`
- **Run linter:** `pnpm lint`
- **Run type check:** `pnpm tsc --noEmit`

## Environment Variables
Ensure the following variables are present in your `.env.local`:
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`

## Deployment Notes
The application is built for deployment on **Vercel**. Ensure environment variables are configured in the Vercel project settings prior to deployment.

## Coding Standards
- **Strict TypeScript:** Explicitly define types and interfaces.
- **Components:** Favor React Server Components by default. Use Client Components only when interactivity (hooks, state) is strictly required.
- **Composition over duplication:** Create highly reusable functional components.
- **Accessibility:** Ensure all components meet ARIA accessibility standards.
- **Mobile-first:** Design responsiveness starting from mobile screens.
