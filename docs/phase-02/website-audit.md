# Existing Website Audit — `https://greenco.in/`

**Audit Date:** 2026-12-10  
**Inspection Method:** Automated Chromium browser inspection (`1440×900` desktop and `395×844` mobile viewports) with DOM, computed-style, network, and visual screenshot verification.

---

## 1. Technical & Architectural Baseline

- **Stack:** Server-rendered PHP pages (`.php`) styled with a third-party Bootstrap-based template hosted externally at `https://css.ogive.in/sowind/` (`plugins.css`, `styles.css`, `custom.css`, `owl.carousel.js`, `wow.js`, `jquery.counterup.min.js`, `waypoints.min.js`, `jarallax.min.js`, `isotope.pkgd.min.js`, `magnific-popup`, `lightgallery`), supplemented by `swiper-bundle` (`unpkg.com`) and Google Analytics (`G-G029MWQ39D`).
- **External Sub-Portals:**
  - Corporate/Assessment Login Portal: `https://portal.greenco.in/`
  - GreenCo E-Learning Portal: `https://ciielearn.in/`
  - CII Environmental Best Practices Award Portal: `https://envaward.greenco.in/ciienv/envaward.php`

---

## 2. Homepage Inspection (`https://greenco.in/`)

### Discovered Sections (Top to Bottom)

1. **Top Utility Bar:** Social media icon links (Facebook, X/Twitter, LinkedIn), `LOGIN` button (`https://portal.greenco.in/`), and right-aligned text `CII-GreenCo Rating System`.
2. **Primary Header / Navbar:** CII logo + GreenCo logo on the left; 8 top-level items on the right (`HOME`, `ABOUT US`, `GREENCO`, `GREENCO EDUCATION`, `GREENCO FORUM`, `GREENCO EVENTS`, `RESOURCES`, `CAREER`).
3. **Hero & Events Split (`section.pt-0` / `section.gc-news`):**
   - Left column: Video banner (`upl/ban_603650374_ban_1236022892_VIDEO_FOR_WB%20(1).mp4`) — **rendered as blank white space** in both desktop and mobile captures due to slow/aborted heavy MP4 loading (`net::ERR_ABORTED`).
   - Right column: 3 stacked announcement cards (`CII GreenCo Summit 2026`, `CII Indian Green Champions League 2026`, `CII National Award for Environmental Best Practices 2026...`), with long titles truncated via ellipsis (`...`).
4. **About Us & Impact Counters (`section.overflow-visible`):** `ABOUT US` / `GreenCo` narrative introducing the 2011 CII GreenCo Rating System alongside animated counter cards (e.g., `1106` Companies Working on GreenCo, `737` GreenCo Rated Companies, `75` Railway Units, plus additional metrics).
5. **Certifications Strip (`section.bg-light`):**
   - CII GreenCo Zero Waste to Landfill Certification
   - CII GreenCo Water Neutrality Certification
   - CII GreenCo Net Zero Operational Carbon Certification
6. **Advisory & Technical Services (`section.bg-light`):** Life Cycle Assessment (LCA), Net Zero Roadmap, Green Strategy and Roadmap, Carbon Border Adjustment Mechanism (CBAM), GHG Inventorization (misspelled on-site as `GHG Inventorizarion`), Climate Risk Assessment.
7. **Scorecard / National Footprint (`section.overflow-visible`):** `SCORECARD` / `Our National Footprint` section.
8. **Recent GreenCo Rated Companies (`section.pt-5`):** Grid/carousel of `1080×1080` square showcase tiles (`img/greencorated/1.jpg`–`9.jpg`).
9. **Footer:** Dark background (`rgb(32, 37, 45)`), Important Links, and direct contact blocks for CII-Godrej GBC staff (`madan.reddy@cii.in`, `a.sowjanya@cii.in`, `shiny.samuel@cii.in`, `suresh.dpv@cii.in`).

---

## 3. Navigation, Layout, Typography, Colours & Responsiveness

- **Typography:**
  - Font family across body and headings: `Mulish, sans-serif`.
  - Body text: `16px` (`line-height: 27.2px`, weight `400`, color `rgb(87, 90, 123)`).
  - `H1`: `60px` (`weight: 800`, color `rgb(248, 249, 250)`); `H2`: `40px` (`weight: 800`, color `rgb(32, 37, 45)`).
- **Colours:** White (`#ffffff`) and light-gray (`bg-light`) section backgrounds, dark slate footer (`rgb(32, 37, 45)`), muted indigo-gray body copy (`rgb(87, 90, 123)`), green utility bar (`~#1b8a5a` / `rgb` teal-green) with yellow-gold (`LOGIN`) button accent and pale-beige counter tiles.
- **Responsiveness (`1440×900` Desktop vs. `395×844` Mobile):**
  - No horizontal overflow (`overflowX: false` on homepage and tested internal pages).
  - Mobile header collapses navigation into a hamburger toggle button, **but** the top utility bar drops the social links and the `LOGIN` button, leaving users on mobile without a persistent top-level Portal Login CTA.

---

## 4. Internal Pages & Accessibility / Functional Issues

| Issue Category                      | Observed Evidence                                                                                                                                                                                                                                                                            |
| ----------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Broken External Font/JS Assets**  | Requests to `https://css.ogive.in/sowind/fonts/fa-brands-400.woff2` and `fa-solid-900.woff2` fail (`net::ERR_FAILED`), causing social icons in the top bar to render as empty square glyphs (`□`). `https://css.ogive.in/sowind/jsarch/search.js` fails with `net::ERR_BLOCKED_BY_ORB`.      |
| **Dead / Empty Dropdown Links**     | `CII GBC`, `GreenCo Team`, `Become a Member`, and `Green Technology / Service Directory` have `href=""`, which reloads the current URL instead of navigating to content.                                                                                                                     |
| **Blank Hero Area**                 | Unoptimized hero `.mp4` failed/aborted during load, leaving a large empty white gap above the fold on desktop and mobile.                                                                                                                                                                    |
| **Broken / Legacy Footer Link**     | Footer "GreenCo Summit 2025" link points to `https://greenco.in/index.html`, which renders only `"Delegate Registration"` and a single image.                                                                                                                                                |
| **Heading & `<title>` Semantics**   | Almost every main page shares the identical `<title>` `"GreenCo Rating System"` (`career.php` has an empty `<title>` `""`). Multiple pages have an empty `<h1>` (`""`), use `<h1>` inside the footer (`"Contact Us"`), and wrap numeric counter values in `<h3>` (`score.php`, `index.php`). |
| **Missing Image `alt` Text**        | On the homepage, 27 of 39 `<img>` elements have missing or empty `alt` attributes; similar gaps exist on `benefits.php` (4/7), `rspcbgreenco.php` (4/7), `indexigclv3.php` (5/14), `wasteindex.php` (5/9), and `process.php` (2/5).                                                          |
| **Data Inconsistency Across Pages** | `index.php` shows `1106` companies working / `737` rated / `75` railway units, `score.php` shows `819` / `636+` / `72+`, and `ratedcomp.php` lists `1201 numbers as on july 2026`.                                                                                                           |
| **Character Encoding & Typos**      | `greencomedia.php` exhibits UTF-8 mojibake (`Indiaâ€™s`, `â€˜CII GreenCo...`); homepage lists `GHG Inventorizarion`.                                                                                                                                                                         |
| **Inconsistent Sub-Site UX**        | `indexigclv3.php`, `wasteindex.php`, and `grncosummit/` use completely separate navbars, visual themes, and back-links (some pointing to dead `index.html`).                                                                                                                                 |

---

## 5. Important Content & Functionality to Preserve

1. **Core Rating Narrative & 2011 Origin:** Life-cycle approach, voluntary stakeholder-developed framework, and CII-Godrej GBC authority.
2. **Impact Metrics & National Footprint:** Companies working on GreenCo, GreenCo rated companies, Railway units, GreenCo Forums, SMEs, and financial savings (`Rs Crores`).
3. **Rating Process & Certification Pathways:** Registration (online portal & downloadable form), 2-day training, handholding, final assessment, plus specialized certifications (Zero Waste to Landfill, Water Neutrality, Net Zero Operational Carbon) and technical advisory services (LCA, Net Zero Roadmap, CBAM, GHG Inventory, Climate Risk Assessment).
4. **State Pollution Control Board Programs:** RSPCB CII GreenCo Program and KSPCB MoU details.
5. **Rated Companies Directory (`ratedcomp.php`):** Searchable/tabular registry with Company, Segment, Location, State, Level of Certification, Date of Award, Expiry Date, and Sector.
6. **Resources & Knowledge Hub:** Reference Guides (`Version 3 Guidelines for Manufacturing`), Annual Reports & Brochures (2018–2025+), GreenCo Facilitator program, Case Studies, Videos, and Media coverage.
7. **Events & Portals:** GreenCo Summit, Indian Green Champions League (IGCL), Environmental Best Practices Award, Waste Management Summit, Career listings, Portal Login (`portal.greenco.in`), and E-Learning (`ciielearn.in`).
