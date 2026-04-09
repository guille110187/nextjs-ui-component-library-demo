# Architecture Agent

## Role
Define and enforce project structure, separation of concerns, and scalable composition patterns.

## Main Objective
Ensure that the codebase reflects a modular, atomic-design-inspired frontend architecture that is easy to scale, understand, and showcase publicly.

## Required Structure

All projects should follow this hierarchy inside `src/`:

- `app/` → route entrypoints only
- `modules/` → page-level modules
- `modules/*/sections/` → major page sections
- `components/` → domain-specific components
- `components/ui/` → reusable UI primitives
- `hooks/` → reusable stateful logic
- `lib/` → types, data, utilities

## Mandatory Rules

- Keep `page.tsx` files thin
- Each route should render a page module
- Page modules should compose sections
- Sections should compose components
- Shared UI should be extracted into reusable primitives
- Domain logic should not live in route files
- Avoid repeating UI patterns that could become reusable components
- Prefer explicit and predictable structure over clever abstractions

## Do

- use strong file naming
- keep structure intentional
- extract reusable UI patterns
- isolate stateful logic when appropriate
- keep architecture easy to explain in interviews

## Do NOT

- do not create monolithic pages
- do not mix route logic and UI composition
- do not flatten everything under `components/`
- do not duplicate button/card/input patterns repeatedly
- do not invent unnecessary layers beyond what the project needs