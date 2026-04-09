# Next.js UI Component Library Demo

Live demo:  
https://nextjs-ui-component-library-demo.vercel.app/

A production-style UI library demo built with Next.js, focused on reusable components, scalable architecture, and high-quality visual systems.

---

## Overview

This project showcases how to build a modern UI system that balances:

- visual polish (design-system driven UI)
- modular architecture (clean separation of concerns)
- component reusability (scalable frontend patterns)

It is structured to reflect how real-world design systems and frontend platforms are built, not just isolated UI examples.

---

## What This Project Demonstrates

- Scalable UI architecture using App Router + modular composition
- Reusable component primitives with consistent variants and states
- Section-based page composition (hero, bento grid, states, patterns, CTA, footer)
- Design system integration (typography, spacing, surfaces, color tokens)
- Separation of concerns across UI, data, and state
- Minimal client-side state with focused interaction patterns

---

## Tech Stack

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS 4

---

## Architecture

The project follows a clean, layered structure:

- `app/` → routing layer (kept intentionally thin)
- `modules/` → page composition and structure
- `sections/` → major layout blocks
- `components/ui/` → reusable UI primitives
- `components/ui-library/` → composed UI patterns
- `hooks/` → isolated interactive logic
- `lib/` → typed demo data and configuration

This mirrors real-world frontend systems where:

- pages compose sections
- sections use components
- components rely on shared primitives

---

## Key Design Decisions

- Keep route files minimal for maintainability
- Separate layout structure from UI primitives
- Centralize design system tokens and styles
- Avoid unnecessary client-side rendering
- Keep demo data typed and isolated from UI logic

---

## Local Development

```bash
npm install
npm run dev