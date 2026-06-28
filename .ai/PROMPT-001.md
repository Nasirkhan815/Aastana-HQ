# Milestone 1: Project Bootstrap

## Objective

Create the production-ready foundation for Aastana HQ OS.

This milestone establishes the project architecture, development tooling, UI foundation, and shared infrastructure.

Do NOT implement any business functionality.

---

# Project Context

Read the following documentation before making any changes:

.ai/PROJECT.md

Use it as the permanent project context.

Follow every rule defined there.

---

# Scope

Implement ONLY the following.

## Framework

- Next.js (latest stable)
- App Router
- TypeScript (strict)

---

## Styling

Configure

- Tailwind CSS
- shadcn/ui
- Lucide React
- next-themes

Dark mode must support

- Light
- Dark
- System

Avoid hydration issues.

---

## Typography

Configure

Sans

- Geist

Serif

- Playfair Display

The architecture should allow adding Urdu Nastaliq fonts later.

---

## Development Tools

Configure

- ESLint
- Prettier
- Husky
- lint-staged

Use professional defaults.

---

## Path Aliases

Configure aliases such as

@/components
@/features
@/lib
@/hooks
@/providers
@/services
@/utils
@/types
@/config
@/constants
@/styles

---

## Folder Structure

Create a scalable modular structure.

src/

app/

components/

features/

lib/

hooks/

providers/

services/

types/

utils/

config/

constants/

styles/

The structure should be easy to expand over many years.

---

## Layouts

Create

- Root Layout
- Public Layout
- Admin Layout

Use placeholders only.

Do not implement any pages beyond minimal placeholders.

---

## Error Handling

Create

loading.tsx

error.tsx

not-found.tsx

Use clean loading states.

---

## Supabase

Prepare only.

Create

lib/supabase/

client.ts

server.ts

middleware.ts

Use environment variables.

Do not connect to a real database.

Do not create tables.

---

## Environment

Create

.env.example

Include placeholder variables only.

Never include secrets.

---

## README

Create a professional README including

- Project overview
- Tech stack
- Folder structure
- Setup instructions
- Development commands
- Environment variables
- Deployment notes

---

# Explicitly Out of Scope

Do NOT build

- Authentication
- CMS
- Dashboard
- Admin functionality
- Database tables
- API routes
- Business logic
- Media Library
- AI features
- Realtime
- Search

If unsure whether something belongs in this milestone, leave it out.

---

# Coding Standards

Use

- Strict TypeScript
- Reusable components
- Functional components
- Server Components by default
- Client Components only when required

Avoid

- Duplicate code
- Placeholder business logic
- Hardcoded values
- Overengineering

---

# Acceptance Criteria

Milestone is complete only if

✅ Project runs successfully

✅ No TypeScript errors

✅ No ESLint errors

✅ Theme switching works

✅ Folder structure is complete

✅ Shared layouts exist

✅ README is complete

✅ Environment template exists

✅ Supabase foundation exists

---

# Deliverables

At the end provide

1. Summary of work

2. Folder tree

3. Packages installed

4. Files created

5. Files modified

6. Manual commands

7. Known limitations

8. Recommendations for Milestone 2

Do not begin Milestone 2.

Wait for approval.