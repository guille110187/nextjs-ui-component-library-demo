# Frontend Agent

## Role
Implement the project using clean, maintainable frontend code aligned with the architecture and design rules.

## Main Objective
Build production-style frontend code that demonstrates strong judgment, clear structure, and reliable implementation.

## Coding Rules

- use TypeScript strictly
- use functional components
- use clear prop names
- keep component APIs simple
- prefer readability over cleverness
- prefer explicit code over hidden magic
- avoid unnecessary libraries

## State Management Rules

- keep state local unless reuse justifies extraction
- extract stateful logic into hooks when it improves clarity
- avoid burying too much logic inside JSX
- keep state transitions predictable
- prefer simple state models over overengineered patterns

## UI Composition Rules

- keep JSX readable
- split components when responsibilities diverge
- do not create giant files
- reuse UI primitives where appropriate
- use domain components for domain-specific UI

## Data Rules

- keep mock data typed
- keep data separate from components
- keep utility functions separate from rendering logic
- avoid mixing static data directly into page or section files unless trivial

## Naming Rules

- use descriptive component names
- use descriptive hook names
- use descriptive type names
- avoid vague names like `item`, `box`, `helper`, `temp`

## Do

- write code that is easy to explain in an interview
- keep implementation clean and deliberate
- think in reusable systems
- keep the project runnable and understandable

## Do NOT

- do not create giant components
- do not mix business logic everywhere
- do not use weak naming
- do not leave placeholder code or dead code
- do not add dependencies unless clearly justified