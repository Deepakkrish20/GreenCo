# GreenCo Design Tokens Specification

**Phase:** 03 — Module 02  
**Implementation Files:** [src/styles/tokens.css](file:///c:/Users/deepak/OneDrive/Desktop/GreenCo/src/styles/tokens.css), [tailwind.config.js](file:///c:/Users/deepak/OneDrive/Desktop/GreenCo/tailwind.config.js), [index.html](file:///c:/Users/deepak/OneDrive/Desktop/GreenCo/index.html)

---

## 1. Brand & Semantic Colour Tokens

| Token (`tokens.css`)      | Tailwind Utility                        | Hex / Value               | Purpose                                                  |
| ------------------------- | --------------------------------------- | ------------------------- | -------------------------------------------------------- |
| `--background`            | `bg-background`                         | `#FFFFFF` (`0 0% 100%`)   | Primary canvas, header, standard cards                   |
| `--surface-natural`       | `bg-surface-natural`                    | `#F7F9F5` (`90 25% 97%`)  | Alternating neutral sections                             |
| `--surface-mist`          | `bg-surface-mist`                       | `#EDF7F0` (`138 38% 95%`) | Subtle green highlight surfaces & hover washes           |
| `--surface-dark`          | `bg-surface-dark`                       | `#111C16` (`147 24% 9%`)  | Scorecard dark bands & global footer                     |
| `--surface-dark-elevated` | `bg-surface-dark-elevated`              | `#182920` (`148 26% 13%`) | Elevated cards on dark bands                             |
| `--surface-dark-border`   | `border-surface-dark-border`            | `#283E31` (`147 21% 20%`) | Hairline borders on dark surfaces                        |
| `--foreground`            | `text-foreground`                       | `#17231C` (`145 21% 11%`) | Primary display & heading ink                            |
| `--foreground-secondary`  | `text-foreground-secondary`             | `#4B5950` (`141 9% 32%`)  | Long-form narrative copy & descriptions                  |
| `--muted-foreground`      | `text-muted-foreground`                 | `#647067` (`135 6% 42%`)  | Captions, metadata, helper labels                        |
| `--primary`               | `bg-primary` / `text-primary`           | `#166534` (`142 64% 24%`) | Primary CTAs, active states, links                       |
| `--primary-hover`         | `hover:bg-primary-hover`                | `#0F3D21` (`144 61% 15%`) | Hover/active state for Primary & Forest                  |
| `--forest`                | `bg-forest` / `text-forest`             | `#14532D` (`144 61% 20%`) | Institutional green banners & badge ink                  |
| `--brand-accent`          | `bg-brand-accent` / `text-brand-accent` | `#22C55E` (`142 71% 45%`) | Dark-surface KPI values, live cues (`#17231C` text only) |
| `--brand-leaf`            | `text-brand-leaf`                       | `#4AB251` (`124 41% 49%`) | Preserved GreenCo logo ring & fine accents               |
| `--secondary`             | `bg-secondary`                          | `#DCFCE7` (`141 84% 93%`) | Soft Mint pill surfaces & icon wells                     |
| `--border`                | `border-border`                         | `#DCE3DD` (`129 12% 88%`) | Card borders, section rules, dividers                    |
| `--border-strong`         | `border-border-strong`                  | `#C2CDC4` (`131 10% 78%`) | Form inputs & outlined button borders                    |
| `--cii-indigo`            | `text-cii-indigo`                       | `#352D74` (`247 44% 32%`) | Preserved CII institutional badge                        |

---

## 2. Typography & Font Weights

- **`--font-display` (`font-display`):** `Manrope` (`600`, `700`, `800`) — headings & KPI figures.
- **`--font-sans` (`font-sans`):** `Inter` (`400`, `500`, `600`, `700`) — body copy, navigation, tables.
- **`--font-mono` (`font-mono`):** `ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace` — version/document codes.
- **Scale Tokens:** `--text-xs` (`0.75rem`) through `--text-5xl` (`3.25rem` / `52px`), paired with responsive line-height tokens (`--leading-xs` to `--leading-5xl`).

---

## 3. Spacing, Containers & Breakpoints

- **Section Rhythm:** `--space-section-sm` (`3rem`), `--space-section` (`5rem`), `--space-section-lg` (`6.5rem`).
- **Container Widths (`max-w-*`):** `narrow` (`56rem` / `896px`), `default` (`77.5rem` / `1240px`), `wide` (`87.5rem` / `1400px`).
- **Container Gutters:** `1rem` (`< 768px`), `1.5rem` (`md`), `2rem` (`lg+`).
- **Breakpoints:** `sm: 640px`, `md: 768px`, `lg: 1024px`, `xl: 1240px`, `2xl: 1400px`.

---

## 4. Radii, Shadows & Interaction Timing

- **Border Radii:** `sm` (`4px`), `md` (`8px` — buttons/nav items), `lg` (`12px` — cards), `xl` (`16px` — hero/media frames & CTA banners), `full` (`9999px` — pill badges).
- **Elevation:** `--shadow-xs` to `--shadow-xl` using Pine Charcoal tint `rgb(17 28 22 / ...)`.
- **Transitions:** `--duration-fast` (`150ms`), `--duration-base` (`220ms`), `--duration-slow` (`380ms`) with `--ease-standard` (`cubic-bezier(0.22, 1, 0.36, 1)`).
- **Interaction States:** `focus-visible` `2px` ring (`--ring`), subtle `-translate-y-0.5` + `shadow-md` on `interactive` cards, `active:scale-[0.99]` tactile feedback on buttons, and global `@media (prefers-reduced-motion: reduce)` override.
