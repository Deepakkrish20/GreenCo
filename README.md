# GreenCo Website Redesign

Enterprise sustainability platform architecture for the CII GreenCo Rating System (`https://greenco.in/`), built with React, Vite, JavaScript (ES6+), Tailwind CSS, React Router, GSAP, Motion, and Lenis.

## Tech Stack

- **Core**: React, Vite, JavaScript (ES6+), React Router DOM
- **Styling & UI**: Tailwind CSS, Radix UI (`@radix-ui/react-slot`), Lucide React, `class-variance-authority`, `clsx`, `tailwind-merge`, CSS custom properties
- **Animation & Scrolling**: GSAP (`ScrollTrigger`), Motion (`motion/react`), Lenis
- **Code Quality**: ESLint, Prettier
- **Testing**: Vitest, React Testing Library, Playwright

## Development Commands

```bash
npm run dev          # Start Vite development server
npm run build        # Create optimized production bundle in dist/
npm run preview      # Preview production build locally
npm run lint         # Run ESLint across the repository
npm run lint:fix     # Run ESLint with automatic fixes
npm run format       # Format source files with Prettier
npm run format:check # Verify Prettier formatting
npm run test         # Run unit tests via Vitest
npm run test:watch   # Run Vitest in watch mode
npm run test:e2e     # Run Playwright end-to-end tests
```

## Environment Setup

Copy `.env.example` to `.env` if you need to override environment-specific flags:

```bash
cp .env.example .env
```

## Documentation

See [`docs/ARCHITECTURE.md`](./docs/ARCHITECTURE.md) for the folder layout, design token system, routing model, and animation/accessibility conventions.
