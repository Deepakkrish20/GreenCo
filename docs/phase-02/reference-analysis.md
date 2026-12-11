# Reference Website Analysis

**Inspection Date:** 2026-12-10  
**Inspection Method:** Chromium browser inspection at `1440×900` (desktop) and `390×844` (mobile), capturing computed styles, section architecture, navigation patterns, and screenshots.

---

## 1. EcoVadis (`https://ecovadis.com/`)

- **Visual Design & Layout:** Crisp editorial minimalism using generous whitespace, alternating light (`rgb(248, 248, 248)` / `#ffffff`) and high-contrast dark (`#000000`) full-bleed sections. Above-the-fold hero features full-bleed video/photography with dual pill CTAs (`Assess your supply chain` / `Get a rating`) and a floating bottom-right event spotlight card (`Sustain 2027`).
- **Typography & Colour System:**
  - Font: `"Haas Grotesk Display R Web", ui-sans-serif, system-ui, sans-serif`.
  - Scale: `H1` `68px` (`line-height: 81.6px`, weight `500`), `H2` `46px` (`59.8px`), body `16px` (`25.6px`).
  - Palette: Pure black/off-white neutrals paired with vibrant electric green (`rgb(24, 231, 113)`), deep eco green (`rgb(0, 132, 48)`), mint tint (`rgb(229, 249, 232)`), and cobalt blue accent (`rgb(56, 96, 190)`).
- **Navigation & UX:** Compact `92px` two-tier utility + primary bar (`Solutions`, `Platform`, `Learn & Grow`, `Company` on left; `Search`, Language switcher, `Login`, `Help`, dark pill `Request a Demo` on right). Zero mobile horizontal overflow (`60px` mobile header with toggle).
- **Animations & Interactions:** Scroll-triggered panel reveals (`scroll-panels`), tabbed module switchers (`tabs-with-modules`), stacking cards (`content-with-stacking-cards`), and interactive global network section.
- **Patterns Worth Adapting to GreenCo:** Dual persona hero CTAs (e.g., _Apply for Rating_ vs. _Explore Rated Companies_), floating event/summit spotlight card in hero instead of 3 stacked boxes, and scroll-linked narrative panels for the 10 GreenCo parameters.

---

## 2. blu2green (`https://blu2green.earth/home`)

- **Visual Design & Layout:** Full-viewport (`100vh`) hero (`900px`) followed by clean alternating white cards and soft sky-to-mint linear gradients (`linear-gradient(108deg, #E4F2FC 0%, #EFFEDC 100%)`), anchored by a deep forest-green footer (`rgb(16, 49, 39)`).
- **Typography & Colour System:**
  - Fonts: `"Bebas Neue Pro"` for condensed impactful display headings (`H1` `48px`, `H2` `30px`) paired with `Montserrat` (`14px`, `line-height: 20px`) for crisp UI copy.
  - Palette: Deep forest (`rgb(16, 49, 39)`), vibrant leaf/lime green (`rgb(46, 176, 74)` & `rgb(141, 197, 65)`), ocean blue (`rgb(30, 123, 193)`), off-white canvas (`rgb(251, 248, 255)`).
- **Navigation & UX:** Top-right utility strip (`Register`, `Login`) above a streamlined header with clear action pills (`Explore Oman Green Cluster`, `Connect with Us`). Mobile header (`96px`) stacks cleanly with zero overflow. Note: An immediate promotional modal ("Partnership Announcement") interrupts first paint on load.
- **Animations & Interactions:** Subtle background video in hero, scroll-triggered overlay metrics strip (`Global Impact of Climate Commitments` — 5 KPIs directly overlapping hero bottom edge), and smooth anchor jump navigation.
- **Patterns Worth Adapting to GreenCo:** Overlapping KPI metrics strip anchored at the bottom of the hero (ideal for GreenCo's `1106+` companies / `737+` rated / `Rs 3420+ Cr` savings), soft gradient callout bands, and avoiding intrusive auto-open popups on first visit.

---

## 3. CDP (`https://www.cdp.net/en`)

- **Visual Design & Layout:** Authoritative, data-first editorial layout alternating warm stone-gray (`rgb(231, 233, 232)`) and deep charcoal-navy (`rgb(27, 35, 44)`) full-width bands with high-impact crimson/magenta callout moments (`rgb(232, 22, 71)`).
- **Typography & Colour System:**
  - Font: Variable `"Roboto Flex"` across all sizes, utilizing light weights (`300`) at massive editorial display scale (`H1` `76.26px` / `95.32px` line-height, `H2` `60.96px` / `76.2px` line-height) contrasted with bold uppercase utility buttons (`16px`, weight `700`).
  - Palette: Warm off-gray (`#e7e9e8`), deep slate-navy (`#1b232c`), vivid crimson (`#e81647`), cobalt (`#3860be`).
- **Navigation & UX:** Single clean `88px` sticky bar (`Disclosure 2027`, `About Us`, `Disclose Data`, `Use Data`, `Insights`, `Information`, `Visit CDP Foundation`, `Search`, `EN`, `SIGN IN`). Clear intent-driven hero buttons (`I WANT TO DISCLOSE DATA`, `I WANT TO USE DATA`) plus a live status pill (`LIVE Public corporate scores... VIEW SCORES`). Mobile collapses cleanly (`92px` header, zero overflow).
- **Content Presentation:** Large-scale typographic statements paired with concise 1-2 sentence summaries, high-contrast stat blocks (`Unrivaled data. Global scale.`), and structured dataset/insight cards.
- **Patterns Worth Adapting to GreenCo:** Intent-segmented primary CTAs (_Get GreenCo Rated_ vs. _Explore Rated Companies / Scorecard_), live/featured status banner for the latest GreenCo Summit or Version 3 Guidelines, and alternating dark/light contrast bands for Scorecard & National Footprint data.

---

## 4. Aluminium Stewardship Initiative — ASI (`https://aluminium-stewardship.org/`)

- **Visual Design & Layout:** Clean institutional certification aesthetic built on generous white space (`#ffffff`), structured light-gray cards (`rgb(239, 239, 239)`), and a charcoal (`rgb(51, 55, 64)`) utility bar and footer. Hero pairs bold left-aligned mission typography with a geometric-masked industrial photograph on the right.
- **Typography & Colour System:**
  - Font: `Poppins, sans-serif` throughout (`H1` `32px`, weight `600`; body `16px`, `line-height: 26px`).
  - Palette: Charcoal (`#333740`), crisp white (`#ffffff`), soft gray (`#efefef`), and signature lime-leaf green (`rgb(141, 198, 63)`) used selectively for primary actions (`JOIN ASI`, arrow icons, active carousel dots).
- **Navigation & UX:** Two-level structured institutional header: top dark utility bar (`ASI中文内容`, `FIND ASI MEMBERS`, `CONTACT US`, `JOIN ASI` green button, `Search`) above 6 clear main menu dropdowns (`ABOUT ASI`, `ASI STANDARDS`, `GETTING CERTIFIED`, `DRIVING CHANGE`, `KNOWLEDGE HUB`, `HELP DESK`). Mobile responsive (`90px` header, zero overflow).
- **Content Presentation:** Standards-focused architecture closely mirroring GreenCo's domain — clear separation between _Standards_, _Getting Certified_, _Member Listing_, and _Knowledge Hub_.
- **Patterns Worth Adapting to GreenCo:** Direct institutional IA mapping (`About`, `Standards / Rating System`, `Getting Certified / Process`, `Rated Companies`, `Resources / Knowledge Hub`, `Events`, `Contact`), top utility bar with `Apply / Join` + `Portal Login` + `Rated Directory` shortcuts, and geometric-framed industrial photography.
