# Reference UI Implementation Findings

**Inspection Method:** Chromium browser inspection of computed styles, DOM triggers, sticky positioning, and container geometry across all four reference websites (`1440×900`).

---

## 1. Observed Implementation Patterns

### EcoVadis (`https://ecovadis.com/`)

- **Header & Sticky Behaviour:** Fixed header (`92px`, `z-index: 100`) paired with a sticky secondary tab navigation (`position: sticky`, `102px` tall) inside content sections.
- **Navigation & Dropdowns:** Top-level dropdown triggers use semantic `<button aria-expanded="false" aria-haspopup="true">` rather than plain links. Hovering did not force `aria-expanded="true"` (click-driven mega-menu), with `0.25s ease` transitions and a `2px` bottom indicator border. Submenu cards use `12px` border radius and deep green `#00361b` (`rgb(0, 54, 27)`).
- **Layout:** Container max-width `min(100% - 32px, 1420px)`; pill skip-to-content button (`border-radius: 0 0 9999px 9999px`).

### blu2green (`https://blu2green.earth/home`)

- **Header & Sticky Behaviour:** Transparent-over-hero gradient header (`116px` height) with `0.3s cubic-bezier(0.4, 0, 0.2, 1)` transitions; fixed right-edge vertical section navigation (`z-index: 30`).
- **Buttons & Cards:** Action buttons use `8px` (`rounded-lg`) or asymmetric `0px 12px 0px 0px` radii with `0.15s cubic-bezier(0.4, 0, 0.2, 1)` color/shadow transitions. Overlapping hero cards use `16px` top corners (`border-radius: 16px 16px 0 0`), `28px` padding, and subtle two-layer elevation (`0 2px 8px -2px rgb(0 0 0 / 0.08), 0 1px 3px -1px rgb(0 0 0 / 0.04)`).

### CDP (`https://www.cdp.net/en`)

- **Header & Layout:** Centered `1280px` container (`20px` horizontal padding). Navigation dropdown triggers are `<button>` elements (`48px` height, `12px 8px` padding) with `0.15s cubic-bezier(0.4, 0, 0.2, 1)` transitions.
- **Surfaces & Cards:** High-contrast light/dark bands rely on crisp surface contrast rather than drop shadows (`box-shadow: none`), using compact `6px` border radius on accordion panels.

### Aluminium Stewardship Initiative (`https://aluminium-stewardship.org/`)

- **Header & Dropdowns:** Fixed header (`z-index: 999`) containing 6 top-level `<a>` triggers with nested `<ul>` dropdown lists. Triggers lack `aria-expanded` / `aria-haspopup` attributes — an accessibility omission GreenCo resolves by using semantic `<button>` triggers with explicit ARIA states.
- **Buttons:** Flat rectangular geometry (`9px 12px` padding, `0px` radius, `13px` text).

---

## 2. Adopted Synthesis for GreenCo

| UI Area               | Synthesized GreenCo Specification                                                                                                                                                         |
| --------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Header**            | Sticky `72px` Pure White surface (`z-40`), clean `border-b`, explicit `Portal Login` CTA on desktop & mobile.                                                                             |
| **Dropdowns**         | Accessible `<button aria-expanded aria-haspopup="menu">` with `12px` rounded panel (`shadow-lg`), supporting hover preview, click toggle, Escape close, and outside-click dismissal.      |
| **Transitions**       | Standardize on `150ms` (`fast`) for links/buttons and `220ms` (`base`) for card elevation using `cubic-bezier(0.22, 1, 0.36, 1)` — no heavy animation libraries needed for UI primitives. |
| **Radii & Elevation** | `8px` (`md`) for buttons/controls, `12px` (`lg`) for cards, `16px` (`xl`) for hero/media/CTA banners; crisp `1px` borders (`#DCE3DD`) paired with subtle `rgb(17 28 22 / ...)` shadows.   |
| **Containers**        | `1240px` default (`--container-default`), `896px` narrow prose, `1400px` wide layouts.                                                                                                    |
