# AGENTS

This project uses a small agent system to keep implementation consistent, scalable, and portfolio-ready.

All contributors and coding agents must follow the rules defined in this folder.

## Active Agents

- `architecture-agent.md`
- `design-agent.md`
- `frontend-agent.md`
- `qa-agent.md`
- `docs-agent.md`

## Global Rules

- Keep route files thin
- Follow a modular, atomic-design-inspired structure
- Prefer reusable UI primitives over repeated ad hoc markup
- Keep logic separate from presentation where possible
- Use strong TypeScript types
- Avoid unnecessary dependencies
- Avoid overengineering
- Keep the result portfolio-ready and easy to understand

## Required Project Structure

All demo projects should prefer this structure inside `src/`:

- `app/` for route entrypoints only
- `modules/` for page-level composition
- `modules/*/sections/` for major page sections
- `components/` for domain-specific components
- `components/ui/` for reusable UI primitives
- `hooks/` for reusable stateful logic
- `lib/` for types, data, and utilities

## Portfolio Intent

This repository is meant to demonstrate:
- clean architecture
- frontend engineering judgment
- reusable patterns
- maintainable code
- clear documentation

This is not meant to be a fake startup or a bloated demo.