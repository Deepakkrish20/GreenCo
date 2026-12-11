# GreenCo Colour System

**Phase:** 03 — Module 01  
**Design Principle:** Neutral-first corporate canvas (`80%+` white, mineral off-white, and charcoal surfaces) anchored by Forest & Primary Greens (`~15%`) and precision Mint/Emerald accents (`~5%`).

---

## 1. Core Brand & Surface Palette

| Role                      | Token Name    | Hex       | HSL (CSS Variable Format) | Usage                                                                                                    |
| ------------------------- | ------------- | --------- | ------------------------- | -------------------------------------------------------------------------------------------------------- |
| **Primary Brand Dark**    | Forest Green  | `#14532D` | `144 61% 20%`             | Primary display accents, high-authority banners, active badges on soft mint, footer/feature dark green   |
| **Primary Interactive**   | Primary Green | `#166534` | `142 64% 24%`             | Primary CTA buttons, active navigation indicators, interactive links                                     |
| **Primary Hover**         | Deep Forest   | `#0F3D21` | `144 61% 15%`             | Hover/pressed state for Primary Green and Forest Green surfaces                                          |
| **Accent / Live Signal**  | Accent Green  | `#22C55E` | `142 71% 45%`             | Icons/highlights on dark surfaces, active progress dots, live indicators (never white text on `#22C55E`) |
| **Logo Heritage Green**   | Leaf Green    | `#4AB251` | `124 41% 49%`             | Preserved exclusively for the GreenCo circular logo mark & subtle brand dividers                         |
| **Soft Brand Tint**       | Soft Mint     | `#DCFCE7` | `141 84% 93%`             | Tag/pill backgrounds, icon wells, callout highlights                                                     |
| **Subtle Surface Tint**   | Mist Mint     | `#EDF7F0` | `138 38% 95%`             | Soft highlight cards and alternating subtle section washes                                               |
| **Primary Canvas**        | Pure White    | `#FFFFFF` | `0 0% 100%`               | Header surface, primary page canvas, elevated cards                                                      |
| **Secondary Canvas**      | Natural White | `#F7F9F5` | `90 25% 97%`              | Alternating light sections, page background contrast against `#FFFFFF` cards                             |
| **Dark Surface**          | Pine Charcoal | `#111C16` | `147 24% 9%`              | High-contrast scorecard/footprint bands and global footer                                                |
| **Dark Surface Elevated** | Deep Moss     | `#182920` | `148 26% 13%`             | Cards and interactive panels placed inside dark sections                                                 |

---

## 2. Typography & Border Neutrals

| Role                      | Token Name     | Hex       | Usage                                                             |
| ------------------------- | -------------- | --------- | ----------------------------------------------------------------- |
| **Primary Text**          | Charcoal       | `#17231C` | Headings (`H1`–`H4`), primary body copy, high-emphasis labels     |
| **Secondary Text**        | Slate Pine     | `#4B5950` | Lead paragraphs, long-form narrative body text, card descriptions |
| **Muted Text**            | Muted Grey     | `#647067` | Metadata, table captions, timestamps, helper copy                 |
| **Dark Mode Text**        | Natural White  | `#F7F9F5` | Primary headings & copy on `#111C16` / `#14532D` dark bands       |
| **Dark Mode Muted**       | Sage Mist      | `#B8C4BC` | Secondary/footer copy on dark bands                               |
| **Hairline Border**       | Mineral Border | `#DCE3DD` | Card outlines, table rules, header/footer dividers                |
| **Input / Strong Border** | Sage Border    | `#C2CDC4` | Form controls, inactive filter chips, focusable outlines          |

---

## 3. Semantic & Certification Tier Accents

- **Semantic Status:**
  - Success: `#166534` on `#DCFCE7`
  - Warning / Pending: `#92400E` on `#FEF3C7`
  - Error / Destructive: `#B91C1C` on `#FEE2E2`
  - Info / Regulatory MoU: `#1E40AF` on `#DBEAFE`
- **GreenCo Certification Tier Badges (for `/companies` & `/rating`):**
  - **Platinum+ / Platinum:** `#1E293B` text on `#F1F5F9` with `#94A3B8` border
  - **Gold:** `#78350F` text on `#FEF3C7` with `#D97706` border _(preserving warm gold contrast safely)_
  - **Silver:** `#334155` text on `#F8FAFC` with `#CBD5E1` border
  - **Bronze:** `#7C2D12` text on `#FFEDD5` with `#EA580C` border

---

## 4. WCAG 2.1 Contrast Verification

All core foreground/background combinations were mathematically verified for WCAG 2.1 compliance:

| Pair                                       | Contrast Ratio | WCAG Rating                                       |
| ------------------------------------------ | -------------- | ------------------------------------------------- |
| `#17231C` (Charcoal) on `#FFFFFF`          | `16.23:1`      | AAA                                               |
| `#17231C` (Charcoal) on `#F7F9F5`          | `15.32:1`      | AAA                                               |
| `#4B5950` (Slate Pine) on `#FFFFFF`        | `7.38:1`       | AAA                                               |
| `#4B5950` (Slate Pine) on `#F7F9F5`        | `6.97:1`       | AA (AAA Large)                                    |
| `#647067` (Muted Grey) on `#FFFFFF`        | `5.18:1`       | AA                                                |
| `#647067` (Muted Grey) on `#F7F9F5`        | `4.89:1`       | AA                                                |
| `#FFFFFF` on `#14532D` (Forest Green)      | `9.11:1`       | AAA                                               |
| `#FFFFFF` on `#166534` (Primary Green)     | `7.13:1`       | AAA                                               |
| `#FFFFFF` on `#0F3D21` (Deep Forest Hover) | `12.28:1`      | AAA                                               |
| `#14532D` on `#DCFCE7` (Soft Mint)         | `8.30:1`       | AAA                                               |
| `#17231C` on `#22C55E` (Accent Green)      | `7.12:1`       | AAA                                               |
| `#22C55E` on `#111C16` (Pine Charcoal)     | `7.67:1`       | AAA                                               |
| `#F7F9F5` on `#111C16` (Pine Charcoal)     | `16.50:1`      | AAA                                               |
| `#B8C4BC` on `#111C16` (Pine Charcoal)     | `9.70:1`       | AAA                                               |
| `#FFFFFF` on `#22C55E` _(Disallowed)_      | `2.28:1`       | **Fail** — Never place white text on Accent Green |
