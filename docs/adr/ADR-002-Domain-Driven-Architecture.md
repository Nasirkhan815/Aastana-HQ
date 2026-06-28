# ADR 002: Domain-Driven Architecture

## Status
Accepted

## Context
We need a scalable folder structure. Grouping files by technical type (e.g., all controllers in one folder, all models in another) does not scale well as the project grows into dozens of features.

## Decision
We will use a **Domain-Driven Architecture**. We will split the codebase into `src/domains` and `src/shared`.
- `src/domains/*`: Contains business logic, pages, components, and services specific to a feature (e.g., `auth`, `media`).
- `src/shared/*`: Contains highly reusable infrastructure (UI components, config, global utilities).

## Consequences
- **Positive:** High cohesion and loose coupling.
- **Positive:** Developers can find all related files for a feature in one place.
- **Negative:** Identifying whether a component is "shared" or "domain-specific" can sometimes be ambiguous.
