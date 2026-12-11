# Complete Sitemap — `https://greenco.in/`

**Inspection Date:** 2026-12-10  
**Scope:** All reachable HTML routes discovered from `https://greenco.in/` navigation, homepage sections, and primary internal links. No unverified or imaginary pages are included.

---

## 1. Global Navigation Hierarchy

### Top Utility Bar

- Social Links: Facebook (`facebook.com/www.greenco.in`), X (`x.com/CII_GreenCo`), LinkedIn (`linkedin.com/company/cii---greenco-rating-green-company-rating-sytem-/`)
- External Portal CTA: `LOGIN` → `https://portal.greenco.in/`

### Primary Header Menu

1. **HOME** → `/index.php` (`https://greenco.in/`)
2. **ABOUT US** (Non-navigating trigger `#!`)
   - CII → `/aboutcii.php`
   - CII GBC → _Empty `href=""` (inaccessible / reloads current page)_
   - GreenCo Team → _Empty `href=""` (inaccessible / reloads current page)_
3. **GREENCO** (Non-navigating trigger `#!`)
   - About GreenCo Rating System → `/aboutgreencorating.php`
   - Apply for GreenCo Rating → `https://portal.greenco.in/` _(External)_
   - Process → `/process.php`
   - Benefits → `/benefits.php`
   - Scorecard → `/score.php`
   - Rated Companies → `/ratedcomp.php`
   - RSPCB CII GreenCo Program → `/rspcbgreenco.php`
   - MoU [KSPCB CII-GreenCo] → `/moukspcb.php`
4. **GREENCO EDUCATION** → `https://ciielearn.in/` _(External)_
5. **GREENCO FORUM** (Non-navigating trigger `#!`)
   - About GreenCo Forum → `/greencoforum.php`
   - Become a Member → _Empty `href=""` (inaccessible / reloads current page)_
6. **GREENCO EVENTS** (Non-navigating trigger `#!`)
   - CII Indian Green Champions League → `/indexigclv3.php`
   - CII Environmental Best Practices Award → `https://envaward.greenco.in/ciienv/envaward.php` _(External subdomain)_
   - Waste Management Summit → `/wasteindex.php`
   - GreenCo Summit → `/grncosummit/`
   - GreenCo E-Learning → `https://ciielearn.in/` _(External)_
7. **RESOURCES** (Non-navigating trigger `#!`)
   - Green Technology / Service Directory → _Empty `href=""` (inaccessible / reloads current page)_
   - Reference Guides → `/referenceguides.php`
   - Publications → `/publications.php`
   - CII Certified GreenCo Facilitator → `/greenfacilitator.php`
   - GreenCo Case Studies → `/casestudies.php`
   - Rated Companies → `/ratedcomp.php` _(Duplicate of item under GREENCO)_
   - GreenCo in Videos → `/greencovideo.php`
   - GreenCo in News → `/greencomedia.php`
8. **CAREER** → `/career.php`

---

## 2. Discovered Pages & Internal Sections

| Page / Route              | HTTP Status | Target Redesign Route              | Key Sections Observed                                                                                                                                                                                       |
| ------------------------- | ----------- | ---------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/` (`/index.php`)        | `200`       | `/`                                | Top utility bar, hero banner + 3 event cards, About GreenCo + impact counters, 3 specialized certifications, 6 advisory services, Scorecard / National Footprint, Recent GreenCo Rated Companies, Footer    |
| `/aboutcii.php`           | `200`       | `/about`                           | CII overview, membership scale (9,000 direct / 365,000 indirect), advisory role                                                                                                                             |
| `/aboutgreencorating.php` | `200`       | `/rating`                          | Overview of 2011 voluntary standard, life-cycle approach, rating framework tables (2 tables)                                                                                                                |
| `/process.php`            | `200`       | `/rating/process`                  | Step-by-step GreenCo certification flow (online/email registration, 2-day training, handholding, final assessment)                                                                                          |
| `/benefits.php`           | `200`       | `/rating/benefits`                 | Enterprise benefits of GreenCo rating (resource conservation, cost reduction, compliance readiness, stakeholder credibility)                                                                                |
| `/score.php`              | `200`       | `/rating/scorecard`                | Scorecard KPI tiles (companies working, rated companies, railway units, forums, SMEs, Crores saved)                                                                                                         |
| `/rspcbgreenco.php`       | `200`       | `/rating/programs/rspcb`           | Rajasthan State Pollution Control Board & CII joint GreenCo program details and 2 data tables                                                                                                               |
| `/moukspcb.php`           | `200`       | `/rating/programs/kspcb`           | Karnataka State Pollution Control Board MoU (Dec 2020) and state industry program overview                                                                                                                  |
| `/ratedcomp.php`          | `200`       | `/companies`                       | Directory table of GreenCo certified companies (Company, Segment, Location, State, Certification Level, Award/Expiry Dates, Sector)                                                                         |
| `/greencoforum.php`       | `200`       | `/companies/forum`                 | GreenCo Forums overview, triannual meetings, host plant visits, supply chain outreach                                                                                                                       |
| `/referenceguides.php`    | `200`       | `/resources/guides`                | Downloadable reference guides table (`GreenCo Rating System - Version 3 Guidelines for Manufacturing`)                                                                                                      |
| `/publications.php`       | `200`       | `/resources/publications`          | Annual Reports (2018–2025), Brochures, and Net Zero publications                                                                                                                                            |
| `/greenfacilitator.php`   | `200`       | `/resources/facilitators`          | CII Certified GreenCo Facilitator background, eligibility, and table                                                                                                                                        |
| `/casestudies.php`        | `200`       | `/resources/case-studies`          | Downloadable company experience-sharing case studies (ACC, Vasavadatta Cement, BIAL, L&T, Godrej, HUL, Infosys, Wipro)                                                                                      |
| `/greencovideo.php`       | `200`       | `/resources/videos`                | Summit & award recipient video archive                                                                                                                                                                      |
| `/greencomedia.php`       | `200`       | `/resources/news`                  | Media coverage table (`S.No`, `Publication`, `URL`)                                                                                                                                                         |
| `/grncosummit/`           | `200`       | `/events/summit` _(or external)_   | Microsite: About the Summit, Key Areas, Focus Sectors, Event Days, Gallery, Supporters, Exposition/Agenda PDFs, Contact                                                                                     |
| `/indexigclv3.php`        | `200`       | `/events/igcl` _(or external)_     | Microsite: Programme Outline, Schedule, Important Dates, Registration Fee, Target Participants, Cash Prizes, FAQ, Sponsorship, Brochure PDFs (links to subpages `abouti.php`, `aboutibc.php`, `abtrat.php`) |
| `/wasteindex.php`         | `200`       | `/events/waste-summit`             | Microsite: 17th Edition Waste & Resource Management Summit 2026 (About, Highlights, Visitor Profile, Agenda PDF, Supporters, Contact)                                                                       |
| `/career.php`             | `200`       | `/about/careers` _(or `/careers`)_ | Filterable job listings (`All` / `Full time`, 3 active openings with location, experience, summary)                                                                                                         |
| `/index.html`             | `200`       | _(Deprecate / Redirect)_           | Legacy footer link labeled "GreenCo Summit 2025"; renders only `"Delegate Registration"` and 1 image                                                                                                        |

---

## 3. Inaccessible, Unlinked, or External Routes

- **Unlinked / Empty `href=""` Items:** `CII GBC`, `GreenCo Team`, `Become a Member`, `Green Technology / Service Directory`.
- **Footer-Only / Unanchored Items:** Footer lists text labels (`GreenCo Guidelines`, `GreenCo Forums`, `GreenCo E-Learning`, `GreenCo Net Zero Operational Carbon`, `GreenCo Team`, `GreenCo Marketing`) without functional `<a href>` navigation for several items, and a dedicated `/contact` page does not exist in the current site (contact info lives in the footer only).
- **External Domains (Out of Direct Audit Crawl Scope):** `https://portal.greenco.in/`, `https://ciielearn.in/`, `https://envaward.greenco.in/ciienv/envaward.php`, `https://www.cii.in/`.
