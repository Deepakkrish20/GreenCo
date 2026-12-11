# GreenCo Typography Guidelines

**Phase:** 03 — Module 01

---

## 1. Font Pairing & Rationale

| Role                   | Font Family                                      | Weights                                           | Rationale                                                                                                                                                                    |
| ---------------------- | ------------------------------------------------ | ------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Display & Headings** | `Manrope`                                        | `600` (SemiBold), `700` (Bold)                    | Contemporary geometric sans with warm humanist proportions; delivers executive authority at `36px–56px` without feeling cold or overly condensed.                            |
| **Body, Tables & UI**  | `Inter`                                          | `400` (Regular), `500` (Medium), `600` (SemiBold) | Industry standard for long-form sustainability guidelines, crisp `14px–16px` readability, and clean `tabular-nums` alignment for scorecard metrics and certification tables. |
| **Monospace / Codes**  | `ui-monospace, SFMono-Regular, Menlo, monospace` | `400`, `500`                                      | Version numbers (`v3.0`), parameter identifiers, and certificate/date codes.                                                                                                 |

- **Fallbacks:** `'Manrope', system-ui, -apple-system, 'Segoe UI', sans-serif` and `'Inter', system-ui, -apple-system, 'Segoe UI', sans-serif`.
- **Loading Strategy:** Self-hosted WOFF2 subsets in `public/fonts/` or preconnected `font-display: swap` in Phase 03/04 to prevent invisible text (`FOIT`) and layout shift (`CLS`).

---

## 2. Responsive Type Scale

| Token          | Role                            | Mobile (`< 768px`)   | Desktop (`>= 1024px`) | Line Height | Letter Spacing | Weight                 |
| -------------- | ------------------------------- | -------------------- | --------------------- | ----------- | -------------- | ---------------------- |
| `display-hero` | Page Hero `<h1>`                | `2.25rem` (`36px`)   | `3.25rem` (`52px`)    | `1.12`      | `-0.025em`     | `700`                  |
| `heading-1`    | Internal Page `<h1>`            | `2rem` (`32px`)      | `2.75rem` (`44px`)    | `1.16`      | `-0.02em`      | `700`                  |
| `heading-2`    | Section Heading `<h2>`          | `1.625rem` (`26px`)  | `2.25rem` (`36px`)    | `1.2`       | `-0.02em`      | `600`                  |
| `heading-3`    | Card / Sub-Section `<h3>`       | `1.25rem` (`20px`)   | `1.5rem` (`24px`)     | `1.3`       | `-0.01em`      | `600`                  |
| `heading-4`    | Compact Header `<h4>`           | `1.125rem` (`18px`)  | `1.125rem` (`18px`)   | `1.4`       | `-0.005em`     | `600`                  |
| `body-lead`    | Intro / Section Summary         | `1.0625rem` (`17px`) | `1.125rem` (`18px`)   | `1.6`       | `0`            | `400`                  |
| `body-base`    | Standard Paragraph              | `1rem` (`16px`)      | `1rem` (`16px`)       | `1.62`      | `0`            | `400`                  |
| `body-sm`      | Card Meta / Nav / Table         | `0.875rem` (`14px`)  | `0.875rem` (`14px`)   | `1.5`       | `0`            | `400` / `500`          |
| `eyebrow`      | Section Kicker (`<span>`/`<p>`) | `0.75rem` (`12px`)   | `0.75rem` (`12px`)    | `1.3`       | `0.08em`       | `600` (Uppercase)      |
| `stat-kpi`     | Impact Metric Value             | `2rem` (`32px`)      | `2.75rem` (`44px`)    | `1.05`      | `-0.03em`      | `700` (`tabular-nums`) |

---

## 3. Structural & Accessibility Rules

1. **Strict Semantic Hierarchy:** Exactly one `<h1>` per route (`Home`, `About`, `Rating`, `Companies`, `Resources`, `Events`, `Contact`, `NotFound`). Numeric KPI counters and footer headings must never use `<h1>` or skipped heading levels.
2. **Line Measure (`max-width`):** Limit prose columns (`body-base`, `body-lead`) to `62ch–68ch` (`~640px–720px`) for effortless reading on `1440px+` screens.
3. **Tabular Numerals:** Apply `font-variant-numeric: tabular-nums` on all scorecard counters, certification dates, and rated-company directory columns.
4. **No Text Truncation on Primary Headlines:** Event and certification card titles should wrap cleanly across up to 2–3 lines rather than truncating key conference names with ellipses.
