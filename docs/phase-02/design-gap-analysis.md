# Design Gap Analysis — GreenCo vs. Reference Websites

**Based on:** Browser audit of `https://greenco.in/` and comparative evaluation of EcoVadis, blu2green, CDP, and ASI.

---

## 1. Comparative Matrix

| Dimension                            | Existing `greenco.in`                                                                                                                    | Reference Benchmark (EcoVadis / blu2green / CDP / ASI)                                                                            |
| ------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| **Above-the-Fold Hero**              | Blank white area due to failed `.mp4` load; 3 text-truncated event cards squeezed right.                                                 | Full-bleed crisp visual/geometric photography + bold value proposition + 2 intent-based CTAs (EcoVadis, CDP, ASI).                |
| **Navigation & IA**                  | 8 top items + 4 empty `href=""` dead links; duplicate `Rated Companies` link; no dedicated Contact page; mobile drops `LOGIN` CTA.       | 4–6 clean top-level items (EcoVadis, ASI, CDP), persistent utility actions (`Login`, `Apply/Join`, `Search`), working sub-routes. |
| **Visual Hierarchy & Typography**    | Single `Mulish` font with weak scale contrast (`16px` body vs crowded cards), empty `<h1>`, `<h1>` placed in footer.                     | Deliberate display/body pairing or variable type scale (`60–76px` display `H1` in EcoVadis/CDP), strict single `<h1>` per page.   |
| **Colour & Contrast**                | Generic Bootstrap light-gray bands, beige counter boxes, inconsistent green shades, broken square icons (`□`).                           | Restrained 3–4 token neutral + brand palette; deliberate dark/light section rhythm (CDP, EcoVadis); SVG icon system.              |
| **Data & Scorecard Presentation**    | Outdated numbers on `score.php` (`636+`) vs homepage (`737`) vs `ratedcomp.php` (`1201`); static tables.                                 | Unified KPI strip overlapping hero or high-contrast dark stat bands (blu2green, CDP) backed by single source of truth.            |
| **Certification & Process UX**       | Dense prose walls (`process.php`, `aboutgreencorating.php`) and raw HTML tables (`ratedcomp.php`, `referenceguides.php`).                | Step-by-step interactive journeys, filterable member/company directories (ASI), and structured resource hubs.                     |
| **Accessibility & Technical Health** | 27/39 homepage images missing `alt`; broken CDN fonts/scripts (`css.ogive.in`); mojibake (`greencomedia.php`); duplicate `<title>` tags. | Clean SVG icons, semantic landmarks, proper `alt` attributes, fast asset delivery, unique SEO `<title>` per route.                |

---

## 2. Key UI Weaknesses & High-Impact Opportunities

1. **Broken First Impression (Hero & Assets):** Eliminating the external `css.ogive.in` dependency and aborted `.mp4` hero load immediately fixes blank above-the-fold space and broken FontAwesome squares (`□`).
2. **Fragmented Information Architecture:** Consolidating duplicate links, removing dead `href=""` items, unifying standalone microsites (`IGCL`, `Waste Summit`, `GreenCo Summit`) under consistent design templates, and introducing a dedicated `/contact` page resolves user disorientation.
3. **Enterprise Credibility Gap:** Adopting ASI's structured _Standards → Getting Certified → Member Directory → Knowledge Hub_ navigation alongside EcoVadis/CDP's high-contrast editorial typography elevates GreenCo from a dated informational portal to an authoritative national sustainability standard.
4. **Data Consistency & Discoverability:** Unifying impact counters into a single data config and turning the 1,200+ Rated Companies list and Case Studies/Publications into searchable, filterable views will dramatically improve usability for prospective applicants and procurement teams.

---

## 3. Existing Functionality That Must Remain Intact

- Direct access to the external **GreenCo Assessment Portal** (`https://portal.greenco.in/`) for login and rating applications.
- Direct access to **GreenCo E-Learning** (`https://ciielearn.in/`) and **Environmental Best Practices Award** (`https://envaward.greenco.in/ciienv/envaward.php`).
- Complete **Rated Companies** dataset (Company, Segment, Location, State, Certification Level, Award/Expiry Dates, Sector).
- Access to **Reference Guides (Version 3 Guidelines PDF)**, **Annual Reports/Publications (2018–2025+)**, **Case Studies**, **Videos**, and **News/Media** links.
- Visibility of **State Pollution Control Board programs** (RSPCB & KSPCB MoU), **GreenCo Forums**, **GreenCo Facilitators**, **Careers**, and **CII-Godrej GBC contact details**.
