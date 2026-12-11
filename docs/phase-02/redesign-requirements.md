# Page-Wise Redesign Requirements

**Scope:** Actionable UI/UX and architectural requirements derived from the Phase 02 audit and reference research, aligned to the React Router structure established in Phase 01.

---

## 1. Global Architecture (Header, Footer & Cross-Cutting)

- **Header:**
  - Compact two-tier or single-row sticky header (`~72–88px`) with CII + GreenCo co-branding, 6–7 top-level links (`Home`, `About`, `Rating System`, `Rated Companies`, `Resources`, `Events`, `Contact`), and clear primary actions (`Apply / Portal Login` → `https://portal.greenco.in/`).
  - Mobile drawer must retain `Portal Login` CTA alongside navigation items, with zero horizontal overflow (`375px–390px+`).
- **Footer:**
  - Multi-column structured dark surface (inspired by blu2green/ASI) containing organization summary, verified internal route links (removing broken `index.html` links), external portals (`portal.greenco.in`, `ciielearn.in`), CII-Godrej GBC Hyderabad address, and key contact emails (`mailto:`).
- **Technical Standards:**
  - Replace external `css.ogive.in` icon fonts with bundled `lucide-react` SVGs.
  - Enforce one semantic `<h1>` and unique `<title>` / meta description per route via `useDocumentTitle`.
  - Guarantee descriptive `alt` text on all images and `prefers-reduced-motion` compliance on all animations.

---

## 2. Page-Wise Requirements

### Home (`/`)

- **Hero Section:** Full-width split or atmospheric hero (EcoVadis / ASI style) with clear value proposition, primary CTA (_Apply for GreenCo Rating_ → Portal) and secondary CTA (_Explore Rating System_ / _View Rated Companies_), plus a subtle single featured announcement pill/card (CDP / EcoVadis pattern) instead of 3 truncated cards.
- **Impact Metrics Bar:** Overlapping or high-contrast KPI strip (blu2green pattern) using single-source verified counts (Companies Working, Rated Companies, Railway Units, Forums, SMEs, Crores Saved).
- **Framework & Special Certifications:** Clean card grid showcasing the 10 LCA-based GreenCo parameters and specialized certifications (Zero Waste to Landfill, Water Neutrality, Net Zero Operational Carbon).
- **Advisory Services & National Footprint:** Structured service cards (fixing `"Inventorizarion"` → `"Inventorization"`) and high-contrast Scorecard/Footprint highlight band.
- **Recent Rated Companies & Events:** Curated preview strip linking to `/companies` and `/events`.

### About (`/about`)

- Consolidate CII (`aboutcii.php`), CII-Godrej GBC (previously dead link), GreenCo Team (previously dead link), and Careers (`career.php`) into structured sections or sub-routes.
- Present institutional milestones, 2011 launch context, and active job openings cleanly without broken links.

### Rating System (`/rating`)

- Organize nested or tabbed/sub-routed sections for:
  - **Overview & 10 Parameters** (`aboutgreencorating.php`)
  - **Certification Process** (`process.php` — visual 5-step timeline: Registration → 2-Day Training → Handholding → Data Submission → Final Assessment)
  - **Benefits & Scorecard** (`benefits.php`, `score.php` — unified live metrics)
  - **State Programs** (`rspcbgreenco.php`, `moukspcb.php`)
- Include persistent CTA to apply via `https://portal.greenco.in/` or download registration forms.

### Rated Companies (`/companies`)

- Transform the `ratedcomp.php` table into a filterable, searchable directory (by Certification Level: Platinum/Gold/Silver/etc., State, Sector, Year) inspired by ASI's member directory UX.
- Include **GreenCo Forum** (`greencoforum.php`) section and an actionable **Become a Member** inquiry/pathway (fixing the existing dead link).

### Resources (`/resources`)

- Unified Knowledge Hub (ASI pattern) with category filtering or tabs for:
  - **Reference Guides** (`referenceguides.php` — Version 3 Guidelines)
  - **Publications & Annual Reports** (`publications.php`)
  - **Case Studies** (`casestudies.php`)
  - **Certified GreenCo Facilitators** (`greenfacilitator.php`)
  - **Videos & News Media** (`greencovideo.php`, `greencomedia.php` — fix UTF-8 mojibake)
  - **E-Learning** (`https://ciielearn.in/`)

### Events (`/events`)

- Unified event showcase cards with status badges (`Upcoming` / `Annual`), dates, venues, and links for **GreenCo Summit**, **Indian Green Champions League (IGCL)**, **Environmental Best Practices Award**, and **Waste & Resource Management Summit**.

### Contact (`/contact`)

- New dedicated route (currently missing from `greenco.in` navigation) centralizing CII-Godrej GBC Hyderabad address, department/role contacts (Rating Queries, Projects & Services, E-Learning & Events, Marketing), and an accessible inquiry form UI.
