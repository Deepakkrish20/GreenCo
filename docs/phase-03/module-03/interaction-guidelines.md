# GreenCo Interaction Guidelines

**Phase:** 03 — Module 03

---

## 1. Interactive Control Behaviour

### Buttons & Links

- **Buttons ([Button.jsx](file:///c:/Users/deepak/OneDrive/Desktop/GreenCo/src/components/ui/Button.jsx)):** `150ms` background/border color transition, subtle `active:scale-[0.99]` tactile press feedback, and visible `2px` `#166534` focus ring (`focus-visible:ring-2`).
- **Text Links ([TextLink.jsx](file:///c:/Users/deepak/OneDrive/Desktop/GreenCo/src/components/ui/TextLink.jsx)):** Color shift to `#0F3D21`, underline offset `4px`, and directional micro-shift (`translate-x-1` for internal arrows; diagonal `-translate-y-0.5 translate-x-0.5` for external portal links).

### Cards & Media Containers

- **Interactive Cards ([Card.jsx](file:///c:/Users/deepak/OneDrive/Desktop/GreenCo/src/components/ui/Card.jsx)):** `variant="interactive"` elevates `-2px` (`hover:-translate-y-0.5`) with subtle border intensification (`hover:border-primary/40`) and `shadow-md` over `220ms`.
- **Media & Image Containers:** Overflow clipped cleanly (`overflow-hidden`) so `ImageReveal` and `ParallaxFrame` transforms never cause horizontal scrollbar flicker.

### Sticky Header, Dropdowns & Mobile Navigation

- **Sticky Header ([Header.jsx](file:///c:/Users/deepak/OneDrive/Desktop/GreenCo/src/components/layout/Header.jsx)):** Uses a passive scroll listener (`{ passive: true }`) to apply `shadow-sm` only once `window.scrollY > 12`, keeping the header visually flat at `y = 0`.
- **Desktop Dropdowns ([NavDropdown.jsx](file:///c:/Users/deepak/OneDrive/Desktop/GreenCo/src/components/navigation/NavDropdown.jsx)):**
  - Supports both hover preview and click toggle without hover/click race collisions.
  - Animated via Motion `AnimatePresence` (`opacity` + `y: -6 → 0` + `scale: 0.98 → 1`, `150ms`).
  - Dismisses reliably on `Escape`, outside click, menu item selection, or route change (`openAtPath === pathname` — zero effect-induced re-renders).
- **Mobile Drawer ([MobileMenu.jsx](file:///c:/Users/deepak/OneDrive/Desktop/GreenCo/src/components/navigation/MobileMenu.jsx)):** Smooth `AnimatePresence` slide-down (`220ms`) with expandable accordions and persistent `Portal Login` CTA.

### Loading & Error States

- Route-level lazy loading displays [PageLoader.jsx](file:///c:/Users/deepak/OneDrive/Desktop/GreenCo/src/components/shared/PageLoader.jsx) (`role="status"`, `aria-live="polite"`).
- Runtime errors isolate gracefully inside [ErrorBoundary.jsx](file:///c:/Users/deepak/OneDrive/Desktop/GreenCo/src/components/shared/ErrorBoundary.jsx) with keyboard-accessible retry.
