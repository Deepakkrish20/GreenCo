# GreenCo Architecture — Phase 01

## Overview

Phase 01 establishes a modular React + Vite JavaScript (ES6+) frontend foundation without TypeScript or Next.js. The architecture separates configuration, design tokens, routing, layouts, reusable UI primitives, animation utilities, and page scaffolds.

## Folder Structure

- `public/` — Static assets (`images/`, `icons/`, `logos/`, `fonts/`, `media/`)
- `src/assets/` — Bundled assets imported by Vite
- `src/components/ui/` — Foundational primitives (`Button`, `Card`, `Typography`) styled via Tailwind CSS and CSS variables
- `src/components/layout/` — Structural layout wrappers (`Header`, `Footer`, `Container`, `Section`)
- `src/components/navigation/` — Navigation controls (`NavItem`)
- `src/components/animations/` — Motion configuration (`MotionProvider`, `PageTransition`)
- `src/components/shared/` — Cross-cutting states (`LoadingState`, `PageLoader`, `ErrorState`, `ErrorBoundary`, `PageScaffold`)
- `src/pages/` — Route-level lazy-loaded views aligned with `greenco.in` (`Home`, `About`, `Rating`, `Companies`, `Resources`, `Events`, `Contact`, `NotFound`)
- `src/layouts/` — Shared route layouts (`RootLayout`)
- `src/hooks/` — Reusable hooks (`usePrefersReducedMotion`, `useDocumentTitle`, `useGsapContext`, `useSmoothScroll`)
- `src/context/` — React context providers (`SmoothScrollContext` for Lenis)
- `src/routes/` — Centralized lazy-loaded router definitions (`AppRoutes`)
- `src/config/` — Environment and site metadata configuration (`env.js`, `site.js`)
- `src/constants/` — Route paths, navigation links, and motion presets
- `src/styles/` — Centralized design tokens (`tokens.css`) and Tailwind entry (`index.css`)
- `src/utils/` — Pure utilities (`cn.js`, `gsap.js`)
- `tests/` — Vitest unit tests (`tests/unit/`) and Playwright E2E tests (`tests/e2e/`)

## Design Token Architecture

All foundational colors, typography scales, spacing rhythm, border radii, shadows, z-index layers, and animation timings are defined as CSS custom properties in `src/styles/tokens.css` and mapped into `tailwind.config.js`. Updating visual identity in later phases requires editing token values centrally without refactoring component classes.

## Routing & Performance

- `src/routes/AppRoutes.jsx` uses `React.lazy()` and `<Suspense>` for route-level code splitting.
- `vite.config.js` configures manual vendor chunking (`react-vendor`, `animation-vendor`, `ui-vendor`).
- `RootLayout` includes a skip-to-main-content link, semantic `<header>`, `<main>`, `<footer>` landmarks, an `ErrorBoundary`, and scroll restoration on route transitions.

## Accessibility & Reduced Motion

- `usePrefersReducedMotion` tracks `(prefers-reduced-motion: reduce)`.
- `MotionProvider` sets `<MotionConfig reducedMotion="user">`.
- `SmoothScrollProvider` disables Lenis smooth wheel scrolling when `prefers-reduced-motion` is active.
- `useGsapContext` wraps GSAP timelines in `gsap.context()` with automatic `ctx.revert()` cleanup and skips imperative animations when reduced motion is enabled.
- `src/styles/index.css` includes a CSS `@media (prefers-reduced-motion: reduce)` safeguard.
