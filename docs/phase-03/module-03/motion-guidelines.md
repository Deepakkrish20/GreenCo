# GreenCo Motion Guidelines

**Phase:** 03 — Module 03  
**Core Rule:** Animate exclusively GPU-composited properties (`transform`, `opacity`). Never animate layout geometry (`width`, `height`, `top`, `left`, `margin`, `padding`) to guarantee zero Cumulative Layout Shift (`CLS = 0`).

---

## 1. Motion Timing & Easing Standards ([src/constants/motion.js](file:///c:/Users/deepak/OneDrive/Desktop/GreenCo/src/constants/motion.js))

- **Standard Corporate Easing:** `cubic-bezier(0.22, 1, 0.36, 1)` (`MOTION_EASE.standard`) — smooth deceleration without overshoot or bouncy playfulness.
- **Durations:**
  - `fast` (`150ms`): Dropdown enter/exit, button state transitions, chevron rotations.
  - `base` (`220ms`): Route `PageTransition`, mobile drawer slide, card elevation hover.
  - `reveal` (`500ms`): Viewport section & stagger item entrances (`y: 18px–20px → 0`, `opacity: 0 → 1`).
  - `slow` (`650ms`): `ImageReveal` scale-to-rest (`scale: 1.04 → 1.0`).
- **Viewport Trigger Threshold:** `once: true`, `amount: 0.18` (`MOTION_VIEWPORT`). Elements reveal once and stay visible so scrolling back up never hides content.

---

## 2. Reusable Motion Utilities Implemented

### Motion Components (`src/components/animations/`)

- **[Reveal.jsx](file:///c:/Users/deepak/OneDrive/Desktop/GreenCo/src/components/animations/Reveal.jsx):** Directional fade/slide reveal (`up`, `down`, `left`, `right`, `none`) with `delay` and `duration` props.
- **[StaggerGroup.jsx](file:///c:/Users/deepak/OneDrive/Desktop/GreenCo/src/components/animations/StaggerGroup.jsx):** `StaggerGroup` + `StaggerItem` orchestrating `70ms` staggered entrances for KPI grids, 10 LCA parameter cards, and resource listings.
- **[ImageReveal.jsx](file:///c:/Users/deepak/OneDrive/Desktop/GreenCo/src/components/animations/ImageReveal.jsx):** Subtle `1.04 → 1.0` scale + fade reveal inside `overflow-hidden` bounds.
- **[PageTransition.jsx](file:///c:/Users/deepak/OneDrive/Desktop/GreenCo/src/components/animations/PageTransition.jsx):** Lightweight route entrance transition (`opacity` + `8px` vertical shift).
- **[MotionProvider.jsx](file:///c:/Users/deepak/OneDrive/Desktop/GreenCo/src/components/animations/MotionProvider.jsx):** Global `<MotionConfig reducedMotion="user">`.

### GSAP + ScrollTrigger Utilities (`src/utils/gsap.js`, `src/hooks/`, `src/components/animations/`)

- **[gsap.js](file:///c:/Users/deepak/OneDrive/Desktop/GreenCo/src/utils/gsap.js):** Registers `ScrollTrigger` once and exports `GSAP_MEDIA_QUERIES` + `shouldReduceMotion()`.
- **[useGsapScrollReveal.js](file:///c:/Users/deepak/OneDrive/Desktop/GreenCo/src/hooks/useGsapScrollReveal.js):** Coordinated multi-element timeline reveal with `clearProps: 'transform,opacity'` and `mm.revert()` cleanup.
- **[useGsapParallax.js](file:///c:/Users/deepak/OneDrive/Desktop/GreenCo/src/hooks/useGsapParallax.js) & [ParallaxFrame.jsx](file:///c:/Users/deepak/OneDrive/Desktop/GreenCo/src/components/animations/ParallaxFrame.jsx):** Subtle desktop-only (`>= 1024px`) `yPercent` parallax (`10%` default).
- **[useCountUp.js](file:///c:/Users/deepak/OneDrive/Desktop/GreenCo/src/hooks/useCountUp.js):** Scroll-triggered numeric counter for GreenCo footprint metrics.
- **[ScrollProgressBar.jsx](file:///c:/Users/deepak/OneDrive/Desktop/GreenCo/src/components/animations/ScrollProgressBar.jsx):** Fixed `2px` GPU `scaleX` reading progress indicator in `RootLayout`.

### Lenis Smooth Scroll ([SmoothScrollContext.jsx](file:///c:/Users/deepak/OneDrive/Desktop/GreenCo/src/context/SmoothScrollContext.jsx))

- Runs only when `VITE_ENABLE_SMOOTH_SCROLL !== 'false'`, `!prefersReducedMotion`, and `(min-width: 1024px) and (pointer: fine)`.
- Synced directly to `ScrollTrigger.update`, with full `cancelAnimationFrame`, `lenis.off`, and `lenis.destroy()` cleanup.
