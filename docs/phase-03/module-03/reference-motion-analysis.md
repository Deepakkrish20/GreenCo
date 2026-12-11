# Reference Motion & Interaction Analysis

**Inspection Method:** Automated Chromium browser inspection across desktop (`1440×900`) and mobile (`390×844`) viewports before and after programmatic scroll (`scrollY = 0 → 650 → 1600`).

---

## 1. Observed Motion Patterns by Reference Site

### EcoVadis (`https://ecovadis.com/`)

- **Scroll Behaviour & Sticky Header:** Uses `scroll-behavior: smooth` on `<html>`. Header adds `.scrolled-down` when scrolled past hero threshold.
- **Scroll-Triggered Reveals & Pinned Hero:** Elements inside `.hero-inner` (`matrix(1, 0, 0, 1, 0, 1350)`) and `.title-section` (`opacity: 0; transform: translate(0px, -80px)`) animate via inline `transform` and `opacity`. `<picture>` elements reveal cleanly to `opacity: 1; transform: translate(0px, 0px)`.
- **Mobile Restraint:** `animationsOnMobile: 0` observed after scroll on `390px` viewport.
- **GreenCo Takeaway:** Use GSAP `ScrollTrigger` with `gsap.matchMedia()` for desktop-only scroll-driven framing while stripping expensive scrubbed effects on mobile.

### blu2green (`https://blu2green.earth/home`)

- **Staggered Entrances:** Uses declarative entrance classes (`b2g-anim-fade-up`, `b2g-anim-slide-left/right`, `b2g-anim-overlay-up`) with `100ms`–`400ms` staggered delays and `550ms`–`700ms` durations.
- **Observed Anti-Pattern:** First-load modal locks `body` overflow (`overflow: hidden`), blocking immediate page scroll.
- **GreenCo Takeaway:** Adopt clean `70ms`–`100ms` staggered card/KPI entrances (`StaggerGroup`), and **never** lock initial page scroll with auto-opening modals.

### CDP (`https://www.cdp.net/en`)

- **Restrained Utility Motion:** `hasParallaxStyleCount: 0`. Relies on crisp `300ms`–`600ms` accordion/panel transitions and a single `2000ms` subtle pulse dot next to live score announcements.
- **GreenCo Takeaway:** Keep data-heavy sections (Scorecard, Rated Companies directory, Resources) free of distracting continuous motion; animate only state changes and initial reveals.

### Aluminium Stewardship Initiative (`https://aluminium-stewardship.org/`)

- **Smooth Navigation & Carousels:** Native `scroll-behavior: smooth` on `<html>` with `.slick-track` horizontal transitions and zero scroll-jacking.
- **GreenCo Takeaway:** Keep native touch momentum scrolling intact on mobile and use Lenis strictly on desktop fine-pointer devices.

---

## 2. Library Ownership Matrix (Zero Overlap)

| Layer                                   | Technology                     | Responsibilities in GreenCo                                                                          |
| --------------------------------------- | ------------------------------ | ---------------------------------------------------------------------------------------------------- |
| **Micro-Interactions**                  | CSS Transitions (`tokens.css`) | Button hover/active (`150ms`), card hover lift (`220ms`), link underlines, focus rings               |
| **Component & Viewport Transitions**    | Motion (`motion/react`)        | `Reveal`, `StaggerGroup`/`StaggerItem`, `ImageReveal`, `NavDropdown`, `MobileMenu`, `PageTransition` |
| **Scroll-Driven Timelines & Scrubbing** | GSAP + `ScrollTrigger`         | `ScrollProgressBar`, `useGsapParallax` (`ParallaxFrame`), `useCountUp`, `useGsapScrollReveal`        |
| **Desktop Smooth Wheel Scroll**         | Lenis                          | Desktop fine-pointer wheel smoothing synced to `ScrollTrigger.update`                                |
