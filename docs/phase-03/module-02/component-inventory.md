# Reusable UI Component Inventory

**Phase:** 03 — Module 02

---

## 1. Navigation Components

| Component     | Source File                                                                                                   | Purpose & Key Props / Features                                                                                                                                            |
| ------------- | ------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Header`      | [Header.jsx](file:///c:/Users/deepak/OneDrive/Desktop/GreenCo/src/components/layout/Header.jsx)               | Sticky `72px` Pure White header preserving CII + GreenCo brand lockup, skip link, desktop nav/dropdowns, `Portal Login` CTA, and mobile menu toggle.                      |
| `NavItem`     | [NavItem.jsx](file:///c:/Users/deepak/OneDrive/Desktop/GreenCo/src/components/navigation/NavItem.jsx)         | Router `NavLink` with active Soft Mint pill (`bg-secondary text-forest`) and `150ms` hover transition.                                                                    |
| `NavDropdown` | [NavDropdown.jsx](file:///c:/Users/deepak/OneDrive/Desktop/GreenCo/src/components/navigation/NavDropdown.jsx) | Desktop dropdown/mega-menu trigger (`aria-expanded`, `aria-haspopup="menu"`), hover + click toggle, Escape key & outside-click dismissal, internal/external item support. |
| `MobileMenu`  | [MobileMenu.jsx](file:///c:/Users/deepak/OneDrive/Desktop/GreenCo/src/components/navigation/MobileMenu.jsx)   | Responsive `<1024px` drawer with accordion sub-navigation and persistent `Portal Login` CTA (`https://portal.greenco.in/`).                                               |

---

## 2. UI Primitive Elements

| Component                    | Source File                                                                                               | Purpose & Variants                                                                                                                                                                   |
| ---------------------------- | --------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `Button`                     | [Button.jsx](file:///c:/Users/deepak/OneDrive/Desktop/GreenCo/src/components/ui/Button.jsx)               | Radix `Slot` (`asChild`) button with `default`, `forest`, `secondary`, `mint`, `outline`, `ghost`, `accent`, `destructive`, `link` variants and `sm`, `default`, `lg`, `icon` sizes. |
| `TextLink`                   | [TextLink.jsx](file:///c:/Users/deepak/OneDrive/Desktop/GreenCo/src/components/ui/TextLink.jsx)           | Internal `<Link>` or external `<a>` with animated arrow/external icon shift on hover.                                                                                                |
| `Badge`                      | [Badge.jsx](file:///c:/Users/deepak/OneDrive/Desktop/GreenCo/src/components/ui/Badge.jsx)                 | Pill badge supporting `brand`, `mint`, `neutral`, `outline`, `dark`, and certification tiers (`platinum`, `gold`, `silver`, `bronze`).                                               |
| `Card`                       | [Card.jsx](file:///c:/Users/deepak/OneDrive/Desktop/GreenCo/src/components/ui/Card.jsx)                   | Compound card (`CardHeader`, `CardTitle`, `CardDescription`, `CardContent`, `CardFooter`) with `default`, `elevated`, `natural`, `mint`, `dark`, `interactive` variants.             |
| `IconContainer`              | [IconContainer.jsx](file:///c:/Users/deepak/OneDrive/Desktop/GreenCo/src/components/ui/IconContainer.jsx) | Standardized icon well (`sm`, `md`, `lg`) in `mint`, `forest`, `outline`, `dark` variants.                                                                                           |
| `Heading`, `Text`, `Eyebrow` | [Typography.jsx](file:///c:/Users/deepak/OneDrive/Desktop/GreenCo/src/components/ui/Typography.jsx)       | Semantic typographic components with `tabular` numeral support.                                                                                                                      |

---

## 3. Layout & Content Components

| Component                    | Source File                                                                                                             | Purpose & Key Props                                                                                                                      |
| ---------------------------- | ----------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| `Container`                  | [Container.jsx](file:///c:/Users/deepak/OneDrive/Desktop/GreenCo/src/components/layout/Container.jsx)                   | Centered max-width wrapper (`size="narrow" \| "default" \| "wide"`).                                                                     |
| `Section`                    | [Section.jsx](file:///c:/Users/deepak/OneDrive/Desktop/GreenCo/src/components/layout/Section.jsx)                       | Surface & vertical rhythm container (`surface="white" \| "natural" \| "mist" \| "dark"`, `spacing="none" \| "sm" \| "default" \| "lg"`). |
| `SectionHeading`             | [SectionHeading.jsx](file:///c:/Users/deepak/OneDrive/Desktop/GreenCo/src/components/sections/SectionHeading.jsx)       | Eyebrow + heading + lead summary (`align="left" \| "center"`, `dark` support).                                                           |
| `CTABanner`                  | [CTABanner.jsx](file:///c:/Users/deepak/OneDrive/Desktop/GreenCo/src/components/sections/CTABanner.jsx)                 | High-impact callout banner (`variant="forest" \| "dark" \| "mint"`) with primary & secondary actions.                                    |
| `Footer`                     | [Footer.jsx](file:///c:/Users/deepak/OneDrive/Desktop/GreenCo/src/components/layout/Footer.jsx)                         | Multi-column Pine Charcoal (`#111C16`) footer with internal routes and external official portals.                                        |
| `StatBlock`, `StatsGrid`     | [StatBlock.jsx](file:///c:/Users/deepak/OneDrive/Desktop/GreenCo/src/components/sections/StatBlock.jsx)                 | Tabular KPI metric blocks supporting light hairline and dark elevated bands.                                                             |
| `FeatureCard`, `FeatureGrid` | [FeatureGrid.jsx](file:///c:/Users/deepak/OneDrive/Desktop/GreenCo/src/components/sections/FeatureGrid.jsx)             | Grid cards for the 10 LCA parameters and advisory services.                                                                              |
| `CertificationCard`          | [CertificationCard.jsx](file:///c:/Users/deepak/OneDrive/Desktop/GreenCo/src/components/sections/CertificationCard.jsx) | Certification tier & rated-company entry card with badge, metadata `<dl>`, and action link.                                              |
| `MediaTextSection`           | [MediaTextSection.jsx](file:///c:/Users/deepak/OneDrive/Desktop/GreenCo/src/components/sections/MediaTextSection.jsx)   | Responsive 12-column image/text split (`mediaPosition="left" \| "right"`) with optional mineral scrim caption.                           |
