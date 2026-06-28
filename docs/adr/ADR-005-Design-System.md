# ADR 005: Design System (Tailwind + shadcn/ui)

## Status
Accepted

## Context
The application needs a premium, enterprise-grade aesthetic (inspired by Linear, Vercel) while remaining fully accessible and responsive. Building a component library from scratch is time-consuming.

## Decision
We will use **Tailwind CSS** for styling and **shadcn/ui** for foundational UI components. We will maintain strict design tokens (colors, spacing) to ensure visual consistency.

## Consequences
- **Positive:** Complete control over component markup and styles (shadcn/ui provides code, not an opaque package).
- **Positive:** Guaranteed accessibility (powered by Radix UI under the hood).
- **Negative:** HTML files/components can become visually noisy with many utility classes.
