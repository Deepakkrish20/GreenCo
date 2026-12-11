# GreenCo Responsive Motion & Interaction Guidelines

**Phase:** 03 — Module 03

---

## 1. Breakpoint Motion Matrix

| Capability                                             | Desktop (`>= 1024px`, fine pointer) | Tablet (`768px–1023px`)       | Mobile (`< 768px`, touch)                            |
| ------------------------------------------------------ | ----------------------------------- | ----------------------------- | ---------------------------------------------------- |
| **Lenis Smooth Wheel Scroll**                          | Enabled (`duration: 1.05`)          | Disabled (native scroll)      | Disabled (native inertia scroll)                     |
| **GSAP Scrubbed Parallax (`ParallaxFrame`)**           | Enabled (`<= 10%` `yPercent` scrub) | Disabled (`gsap.matchMedia`)  | Disabled (`gsap.matchMedia`)                         |
| **Motion Viewport Reveals (`Reveal`, `StaggerGroup`)** | Enabled (`y: 20px`, `500ms`)        | Enabled (`y: 20px`, `500ms`)  | Enabled (lightweight fade/short slide)               |
| **Navigation Model**                                   | Horizontal bar + `NavDropdown`      | Hamburger + `MobileMenu`      | Hamburger + `MobileMenu`                             |
| **Hover Lift (`Card`, `TextLink`)**                    | Active on `:hover`                  | Active where pointer supports | Neutralized on touch tap; `:focus-visible` preserved |

---

## 2. Touch & Accessibility Safeguards

1. **Native Touch Preservation:** Lenis is gated on `(min-width: 1024px) and (pointer: fine)` in [SmoothScrollContext.jsx](file:///c:/Users/deepak/OneDrive/Desktop/GreenCo/src/context/SmoothScrollContext.jsx), preventing touch-scroll lag or momentum interference on phones and tablets.
2. **Reduced Motion (`prefers-reduced-motion: reduce`):**
   - **CSS Level:** Global `@media (prefers-reduced-motion: reduce)` rule in [src/styles/index.css](file:///c:/Users/deepak/OneDrive/Desktop/GreenCo/src/styles/index.css) collapses CSS transitions and animations to `0.01ms`.
   - **Motion Level:** [MotionProvider.jsx](file:///c:/Users/deepak/OneDrive/Desktop/GreenCo/src/components/animations/MotionProvider.jsx) sets `<MotionConfig reducedMotion="user">`, disabling transform displacements while retaining instant state changes.
   - **GSAP Level:** `shouldReduceMotion()` and `GSAP_MEDIA_QUERIES` prevent ScrollTrigger timelines/parallax from running and ensure `useCountUp` displays final target KPIs immediately.
   - **Lenis Level:** [usePrefersReducedMotion.js](file:///c:/Users/deepak/OneDrive/Desktop/GreenCo/src/hooks/usePrefersReducedMotion.js) tears down Lenis automatically if the OS preference changes live.
3. **Zero Horizontal Overflow:** Directional `Reveal` animations (`left`/`right`) must be placed inside containers with `overflow-x-clip` / `overflow-hidden` whenever animating near viewport edges on `375px–390px` screens.
