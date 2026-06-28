# Changelog

All notable changes to this project will be documented in this file.

## [Unreleased]

### Added
- **AUTH-001.5**: Auth Foundation Polish & Security Hardening.
  - Added SessionLoader, AuthLoadingScreen, and AuthSkeleton.
  - Added reusable UserMenu dropdown with Radix/Shadcn UI.
  - Expanded Profiles schema with `bio` and updated `user_status` enum to include `pending` and `disabled`.
  - Hardened Server Actions against information leakage and refined the silent session redirection logic via `next` URL params.
  - Added global Next.js error state handlers (`unauthorized`, `forbidden`, `not-found`, `error`).
  - Bootstrapped module metadata for future dashboard integration (`module.json`).
- **AUTH-001**: Integrated Supabase SSR authentication platform.
  - Added centralized Supabase server, client, and middleware instances.
  - Added route protection via Next.js `middleware.ts`.
  - Created authentication pages: Login, Forgot Password, Reset Password, Verify Email.
  - Added Zod schemas and Server Actions for form submissions and token operations.
  - Formulated `profiles` and `audit_logs` database schemas.
- **DS-002**: Established the Motion & Experience system.
  - Added Framer Motion for generic UI transitions (`Fade`, `Slide`, `Scale`, `Collapse`, `PageTransition`).
  - Standardized semantic Toasts.
- **DS-001**: Initialized the foundation of the internal Design System.
  - Configured full semantic theming and Tailwind classes for brand consistency.
- **BOOT-002**: Refactored the architecture to follow Domain-Driven Modular Monolith principles.
- **BOOT-001**: Bootstrapped Next.js, Tailwind v4, Shadcn, and fonts.
