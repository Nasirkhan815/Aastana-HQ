# Architecture Decisions

### 1. Authentication Strategy
**Decision:** Use Supabase Auth with Server-Side Rendering (SSR).
**Date:** 2026-06-28
**Context:** We need a scalable, robust, and secure authentication mechanism that seamlessly integrates with Next.js App Router server components.
**Resolution:** Leveraged `@supabase/ssr` to map auth states directly to HTTP cookies via middleware. `public.profiles` table established utilizing trigger functions to duplicate core data for easy joins via RLS.

### 2. UI / Motion Library
**Decision:** Use Framer Motion over pure CSS transitions for orchestration.
**Date:** 2026-06-28
**Context:** Needed premium "Apple/Linear" style micro-interactions.
**Resolution:** Reusable components like `<PageTransition>` and `<Collapse>` encapsulate the `framer-motion` APIs to keep consuming code simple.

### 3. Application Architecture
**Decision:** Domain-Driven Modular Monolith.
**Date:** 2026-06-28
**Context:** Need a structure that scales securely across multiple independent organizational departments without building out separate microservices.
**Resolution:** Created `src/domains/` pattern where each feature is isolated with its own schemas, actions, and API boundaries. Cross-domain dependencies are explicitly imported from `shared`.
