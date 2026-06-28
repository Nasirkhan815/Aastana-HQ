# Auth Domain

This domain handles all enterprise authentication logic, including Supabase SSR integrations, route protection, session management, and the User Profile structure.

## Overview

- **`components/`**: Reusable UI parts like `UserMenu`, `AuthLoadingScreen`, and `AuthSkeleton`.
- **`lib/`**: Domain validations (`validations.ts`), audit configurations (`audit.ts`), and user utilities (`user.ts`).
- **`server/`**: Server Actions (`actions.ts`) for secure data mutation and login flows.

## Usage

This module is designed to be self-contained but broadly accessible by other domains (like Admin or CMS) that need to verify identity. Route protection is natively handled by the Next.js `src/proxy.ts` root middleware, which calls into this domain.

## Requirements

Ensure `.env.local` contains Supabase variables and the `01_auth_schema.sql` migration is run.
