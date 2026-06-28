# ADR 001: Modular Monolith Architecture

## Status
Accepted

## Context
Aastana HQ OS needs to scale to accommodate various distinct features (CMS, Auth, Media, Knowledge, Community, etc.) while remaining easy to deploy, maintain, and develop. A microservices architecture would introduce unnecessary operational complexity for the team size and deployment target (Vercel). A traditional layered monolith can become tangled over time.

## Decision
We will adopt a **Modular Monolith** architecture. The application will be deployed as a single unit (Next.js application on Vercel) but the codebase will be strictly partitioned into independent domain modules (e.g., `src/domains/auth`, `src/domains/cms`). Domains cannot tightly couple their internal logic with other domains.

## Consequences
- **Positive:** Simpler deployment and local development setup.
- **Positive:** Clear boundaries prevent spaghetti code.
- **Negative:** Requires discipline to enforce boundaries since TypeScript/Node doesn't strictly prevent cross-module imports by default.
