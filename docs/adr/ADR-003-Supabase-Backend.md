# ADR 003: Supabase Backend Ecosystem

## Status
Accepted

## Context
We require a robust database, authentication system, object storage, and realtime capabilities without the overhead of managing infrastructure or writing boilerplate backend services.

## Decision
We will use **Supabase** as our primary backend provider. We will leverage:
- Supabase Auth for user identity.
- PostgreSQL (via Supabase) for relational data.
- Supabase Storage for multimedia assets.
- Supabase Realtime for live updates.

## Consequences
- **Positive:** Rapid development speed with out-of-the-box infrastructure.
- **Positive:** Built-in row-level security (RLS) protects data directly at the database level.
- **Negative:** Vendor lock-in to the Supabase ecosystem, though the underlying database remains standard PostgreSQL.
