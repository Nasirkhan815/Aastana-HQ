# ADR 004: Next.js App Router

## Status
Accepted

## Context
We need a modern React framework that supports server-side rendering, static site generation, and seamless API integration for optimal performance, SEO, and developer experience.

## Decision
We will use the **Next.js App Router** (React Server Components). We will default to Server Components for data fetching and rendering, only using Client Components (`"use client"`) when interactivity or browser APIs are required.

## Consequences
- **Positive:** Reduced client-side JavaScript payload.
- **Positive:** Simplified data fetching directly in components.
- **Negative:** Steeper learning curve for developers used to the Pages router or traditional SPAs.
