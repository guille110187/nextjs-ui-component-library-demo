# Next.js UI Component Library Demo

A small portfolio-ready demo that showcases reusable UI primitives, modular page composition, and a polished editorial visual system in Next.js.

## Purpose

This project exists to demonstrate how a component library page can match a high-fidelity visual reference without sacrificing modular architecture, typed demo data, or reusable frontend primitives.

## What It Demonstrates

- thin App Router entrypoints under `src/app/`
- page composition through feature modules in `src/modules/`
- major content areas split into section components
- reusable UI primitives with variants and states
- a fixed top navigation, asymmetric hero, bento grid, comparison table, pattern showcase, CTA, and footer
- a shared visual system based on Manrope display typography, Inter body text, elevated surfaces, and atmospheric gradients
- a small local modal interaction using a dedicated hook
- typed static demo data separated from rendering logic

## Tech Stack

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS 4
- ESLint

## Architecture Approach

The route layer is intentionally minimal. `src/app/page.tsx` only renders the page module, and the page module composes the navigation, hero, component showcase, patterns, CTA, and footer layers.
The final composition maps the approved reference into a thin route plus modular sections for the hero, bento category grid, states comparison, pattern showcase, CTA, and footer.

Reusable UI primitives live in `src/components/ui/`. Demo-specific showcase components and layout helpers live in `src/components/ui-library/`. Static example definitions and shared types live in `src/lib/ui-library/`, while the modal interaction state is isolated in `src/hooks/use-modal-demo.ts`.

This keeps the code easy to explain in an interview:

- routes handle routing
- modules handle page composition
- sections handle major content blocks
- UI primitives handle presentation patterns
- hooks handle local interactive state
- lib files handle typed demo content

## Folder Structure

```text
src/
  app/
    layout.tsx
    page.tsx
    globals.css
  modules/
    ui-library/
      ui-library-page.tsx
      sections/
  components/
    ui/
    ui-library/
  hooks/
    use-modal-demo.ts
  lib/
    ui-library/
      component-data.tsx
      component-types.ts
```

## Architectural Decisions

- `src/app/page.tsx` stays thin to match the project agent rules.
- `src/modules/ui-library/ui-library-page.tsx` owns page-level composition.
- `src/modules/ui-library/sections/` holds the hero, components, states, patterns, and CTA sections so responsibilities stay clear.
- `src/components/ui/` contains primitives such as `Button`, `Input`, `Select`, `Card`, `Badge`, `Modal`, `SectionHeading`, and `EmptyState`, each updated to absorb the approved visual language.
- `src/components/ui-library/` contains showcase-specific composition helpers such as the top navigation, footer, preview cards, state table, and modal-backed settings card.
- `src/lib/ui-library/` keeps typed example data out of the sections so layout structure stays readable even while matching a detailed visual reference.
- Only the modal interaction uses client-side state, so the rest of the page can remain server-rendered by default.

## Local Setup

1. Install dependencies:

```bash
npm install
```

2. Start the development server:

```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000).

## Verification

Run the quality checks locally with:

```bash
npm run lint
npm run build
```
