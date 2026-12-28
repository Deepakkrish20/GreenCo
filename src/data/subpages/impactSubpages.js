import { EXTERNAL_PORTALS } from '@/constants/navigation';
import { ROUTES } from '@/constants/routes';
import { ABOUT_GREENCO_DATA, NATIONAL_SCORECARD_DATA } from '@/data/home';
import { CASE_STUDIES_DATA, RESOURCES_PAGE_DATA } from '@/data/resources';

/**
 * Tailored sector value propositions grounded in verified CII GreenCo rated
 * facilities and GreenCo Version 3 parameter focus areas.
 */
export const SECTOR_PROPOSITIONS_DATA = [
  {
    id: 'automotive',
    label: 'Automotive',
    title: 'Automotive & Auto Components',
    tagline: 'Scope 3 vendor decarbonisation, EV paint-shop efficiency & renewable PPAs.',
    summary:
      'Leading OEMs and Tier 1–3 suppliers adopt GreenCo to align shop-floor energy productivity with CII Auto Supply Chain Coalition disclosure benchmarks.',
    directoryKeywords: [
      'honda',
      'tata motors',
      'brakes india',
      'mahindra',
      'maruti',
      'ashok leyland',
      'cummins',
      'bajaj',
      'tvs',
      'hero',
    ],
    priorities: [
      'Lower specific energy consumption across paint shops, stamping, heat treatment, and utilities.',
      'Enable Tier-1 & Tier-2 component MSMEs to qualify under OEM green procurement & Scope 3 frameworks.',
      'Deploy geothermal cooling, rooftop solar, waste heat recovery, and closed-loop ZLD water reuse.',
    ],
    focusParams: [
      'Energy Management (175 pts)',
      'GHG Management (150 pts)',
      'Green Supply Chain (100 pts)',
    ],
    pioneerNote:
      'Flagship pioneers include Honda Motorcycle & Scooter India (Tapukara, Platinum+), Tata Motors (Sanand), Cummins India, and Brakes India.',
    consultationTopic: 'Green Strategy and Roadmap',
  },
  {
    id: 'pharmaceuticals',
    label: 'Pharmaceuticals',
    title: 'Basic Drugs & Pharmaceuticals',
    tagline: 'Cleanroom HVAC optimization, solvent recovery, ZLD compliance & green chemistry.',
    summary:
      'Pharmaceutical APIs and formulation facilities leverage GreenCo to reduce thermal & chiller loads while achieving stringent Zero Liquid Discharge and solvent circularity.',
    directoryKeywords: [
      'natco',
      'dr. reddy',
      'cipla',
      'lupin',
      'aurobindo',
      'sun pharma',
      'hetero',
      'biocon',
      'cadila',
      'pharma',
      'granules',
    ],
    priorities: [
      'Optimize HVAC chiller COP and clean-steam distribution across sterile formulation and API blocks.',
      'Strengthen solvent recovery, green chemistry substitution, and Zero Liquid Discharge operation.',
      'Streamline global buyer ESG audits and State Pollution Control Board incentives.',
    ],
    focusParams: [
      'Water Management (125 pts)',
      'Energy Management (175 pts)',
      'Material Conservation (125 pts)',
    ],
    pioneerNote:
      'Flagship pioneers include Natco Pharma (Mekaguda, Gold), Dr. Reddy’s Laboratories, Aurobindo, and leading Telangana & Gujarat pharma campuses.',
    consultationTopic: 'GHG Inventorization',
  },
  {
    id: 'cement',
    label: 'Cement',
    title: 'Cement & Building Materials',
    tagline: 'AFR co-processing, waste heat recovery (WHRS), blended cements & thermal efficiency.',
    summary:
      'High-thermal process plants benchmark clinker-factor optimization, Alternate Fuels & Raw Materials (AFR), and waste-heat power generation under GreenCo.',
    directoryKeywords: [
      'cement',
      'acc',
      'ultratech',
      'ambuja',
      'dalmia',
      'ramco',
      'kesoram',
      'vasavadatta',
      'jk cement',
      'jk lakshmi',
    ],
    priorities: [
      'Scale Waste Heat Recovery Systems (WHRS) and Alternate Fuels & Raw Materials (AFR) thermal substitution.',
      'Lower embedded clinker carbon footprint via fly ash, slag, and blended cement formulations.',
      'Prepare export readiness for European CBAM embedded emissions reporting.',
    ],
    focusParams: [
      'GHG Management (150 pts)',
      'Energy Management (175 pts)',
      'Product Stewardship (125 pts)',
    ],
    pioneerNote:
      'Verified early cement pioneers include Kesoram Vasavadatta Cement (Sedam, Gold), ACC Limited (Thondebhavi), UltraTech Cement, and Dalmia Bharat.',
    consultationTopic: 'Carbon Border Adjustment Mechanism (CBAM)',
  },
  {
    id: 'steel',
    label: 'Iron & Steel',
    title: 'Iron, Steel & Non-Ferrous Metals',
    tagline:
      'By-product gas utilization, EU CBAM embedded emissions accounting & circular slag reuse.',
    summary:
      'Integrated steelworks and pellet complexes deploy GreenCo to drive blast-furnace energy recovery, slag circularity, and verifiable CBAM border readiness.',
    directoryKeywords: [
      'steel',
      'jsw',
      'tata steel',
      'sail',
      'jindal',
      'arcelormittal',
      'hindalco',
      'vedanta',
      'thyssenkrupp',
    ],
    priorities: [
      'Establish auditable Scope 1 & 2 embedded emissions accounting for Carbon Border Adjustment Mechanism (CBAM) exports.',
      'Maximize BF/BOF waste gas power generation, coke dry quenching, and slag recycling.',
      'Conserve industrial process water across rolling mills and captive power blocks.',
    ],
    focusParams: [
      'GHG Management (150 pts)',
      'Energy Management (175 pts)',
      'Material Resource Management (125 pts)',
    ],
    pioneerNote:
      'Featured rated leaders include JSW Steel (Vijayanagar Works, Platinum), Tata Steel, ArcelorMittal Nippon Steel India (Visakhapatnam, Platinum), and Thyssenkrupp.',
    consultationTopic: 'Carbon Border Adjustment Mechanism (CBAM)',
  },
  {
    id: 'fmcg',
    label: 'FMCG & Paper',
    title: 'FMCG, Appliances & Paperboards',
    tagline:
      'Sustainable packaging, FSC fiber sourcing, rooftop renewables & Zero Waste to Landfill.',
    summary:
      'Consumer durables, FMCG factories, and integrated paper mills lead India in Water Positive, Carbon Positive, and >99% Zero Waste certifications.',
    directoryKeywords: [
      'itc',
      'godrej',
      'hindustan unilever',
      'hul',
      'dabur',
      'nestle',
      'marico',
      'titan',
      'britannia',
      'asian paints',
    ],
    priorities: [
      'Transition packaging to recyclable mono-materials, eco-design, and Life Cycle Assessment (LCA) verified reductions.',
      'Achieve standalone CII Water Neutrality and Zero Waste to Landfill certification.',
      'Engage Tier-1 packaging and ingredient vendors under green supply chain mandates.',
    ],
    focusParams: [
      'Product Stewardship & LCA (125 pts)',
      'Water Management (125 pts)',
      'Green Built Environment (100 pts)',
    ],
    pioneerNote:
      'Benchmark units include ITC Bhadrachalam (Platinum+), Godrej & Boyce Shirwal (Platinum+), HUL Mysore, and Titan Company Hosur (Platinum).',
    consultationTopic: 'Life Cycle Assessment (LCA)',
  },
  {
    id: 'railways',
    label: 'Railways & Aviation',
    title: 'Indian Railways (102+ Units) & Aviation Campuses',
    tagline:
      'Net-zero campus mobility, traction/workshop efficiency, solar rooftops & passenger greening.',
    summary:
      'Service infrastructure campuses—including 102+ Indian Railway workshops, diesel/electric sheds & stations plus major international airports—leverage GreenCo to cut utilities.',
    directoryKeywords: [
      'railway',
      'airport',
      'bengaluru',
      'kempegowda',
      'coach',
      'loco',
      'carriage',
      'depot',
    ],
    priorities: [
      'Scale rooftop solar, energy-efficient lighting, and chilled-water district cooling across terminals and workshops.',
      'Implement rainwater harvesting, STP recycling, and zero-discharge campus waste segregation.',
      'Pioneer green passenger infrastructure and electric ground-handling fleets.',
    ],
    focusParams: [
      'Green Built Environment (100 pts)',
      'Energy Management (175 pts)',
      'Water Management (125 pts)',
    ],
    pioneerNote:
      'Includes Kempegowda International Airport (India’s first GreenCo Platinum airport) alongside 102+ rated Indian Railway production & maintenance units.',
    consultationTopic: 'Decarbonization & Net Zero',
  },
];

/**
 * Structured proof-driven case studies following the Challenge -> Intervention ->
 * Measurable Results -> Business Value methodology.
 */
export const STRUCTURED_CASE_STUDIES = [
  {
    company: 'Godrej & Boyce — Appliance Division, Shirwal',
    sector: 'Appliances & Manufacturing • Maharashtra',
    tier: 'Platinum+',
    challenge:
      'Escalating manufacturing power costs, groundwater dependency, and industrial solid waste disposal across high-volume appliance lines.',
    intervention:
      'Implemented real-time micro-level utility telemetry, 50% renewable energy procurement including rooftop solar, rainwater harvesting, internal effluent reuse, and employee-led Kaizens.',
    results:
      'Achieved ~13% overall energy reduction across a comparative 4-year cycle, >99% non-hazardous waste diversion from landfill, and certified Water Positive operations.',
    businessValue:
      'Became India’s first appliance brand to achieve GreenCo Platinum & Platinum+, lowering recurring utility expenditure and strengthening institutional ESG leadership.',
  },
  {
    company: 'ITC Limited (PSPD) — Bhadrachalam Unit',
    sector: 'Paperboards & Packaging • Telangana',
    tier: 'Platinum+',
    challenge:
      'Heavy steam, water, and chemical processing footprint typical of large integrated pulp and paperboard mills.',
    intervention:
      'Commissioned Energy Efficient Recovery Boilers (EERB), Elemental Chlorine Free (ECF) and ozone pulp milling, ISO 50001 energy systems, closed-loop water recycling, and FSC®-certified farm forestry.',
    results:
      'Earned CII GreenCo Platinum+ alongside AWS Platinum Water Stewardship, substantial COD/AOX reductions, and long-term Carbon Positive & Water Positive performance.',
    businessValue:
      'Decoupled production capacity expansion from virgin resource intensity while supplying low-carbon, sustainably sourced packaging to global FMCG customers.',
  },
  {
    company: 'Honda Motorcycle & Scooter India — Tapukara Plant',
    sector: 'Automotive • Rajasthan',
    tier: 'Platinum+',
    challenge:
      'High HVAC cooling loads, paint-shop thermal demand, and freshwater stress inside a semi-arid Rajasthan manufacturing belt.',
    intervention:
      'Deployed pioneering geothermal air-conditioning cooling, solar energy generation, waste heat recovery, closed-loop water reuse, and zero-waste-to-landfill controls.',
    results:
      'Secured GreenCo Platinum & Platinum+ status along with GreenCo Summit awards for Most Innovative & Most Useful Environment Projects.',
    businessValue:
      'Cut conventional HVAC power draw, aligned vendor ecosystem expectations, and unlocked Rajasthan State Pollution Control Board (RSPCB) compliance advantages.',
  },
  {
    company: 'Kempegowda International Airport (BIAL)',
    sector: 'Aviation Campus • Karnataka',
    tier: 'Platinum',
    challenge:
      'Rapid passenger traffic growth driving surging terminal electricity loads, cooling demand, and campus water consumption.',
    intervention:
      'Scaled solar energy integration, rainwater harvesting across runways/terminals, ground-fleet electric mobility transitions, and biofuel operations.',
    results:
      'First airport in India to win GreenCo Silver (2012) and GreenCo Platinum, complemented by ACI Level 5 Carbon Accreditation and IGBC Platinum Terminal 2.',
    businessValue:
      'Slashed Scope 1 & 2 campus emissions years ahead of target while lowering long-horizon grid power and freshwater operating expenses.',
  },
];

export const IMPACT_SUBPAGES = {
  impactDashboard: {
    eyebrow: 'Industry Impact • National Scorecard',
    title: 'Impact Dashboard',
    description:
      'Cumulative verified ecological conservation, clean power additions, and financial savings delivered across Indian enterprises rated by CII GreenCo.',
    breadcrumbLabel: 'Impact dashboard',
    parentBreadcrumb: { label: 'Industry Impact', to: ROUTES.COMPANIES },
    sections: [
      {
        id: 'verified-gains',
        navLabel: 'Verified Resource Gains',
        eyebrow: 'Cumulative National Footprint',
        title: '₹5,136 Crores in Verified Monetary Savings',
        description: NATIONAL_SCORECARD_DATA.description,
        stats: NATIONAL_SCORECARD_DATA.metrics.map((m) => ({
          value: `${m.value}${m.suffix ?? ''}`,
          label: m.label,
          helper: m.unit,
        })),
      },
      {
        id: 'ecosystem-adoption',
        navLabel: 'Adoption Scale',
        eyebrow: 'National Participation',
        title: 'Enterprises, SMEs, Indian Railways & Regional Forums',
        table: {
          headers: ['Adoption Dimension', 'Verified Scale'],
          rows: ABOUT_GREENCO_DATA.adoptionGrid.map((item) => [
            item.label,
            `${item.prefix ?? ''}${item.value.toLocaleString()}${item.suffix ?? ''}`,
          ]),
        },
      },
    ],
    cta: {
      eyebrow: 'Explore Facilities',
      title: 'Search Over 1,201 Certified Units in the GreenCo Directory',
      description: 'Filter verified plants by certification tier, state, city, and award period.',
      primaryAction: { label: 'Rated Company Directory', to: ROUTES.IMPACT_DIRECTORY },
      secondaryAction: { label: 'Sector-Wise Impact', to: ROUTES.IMPACT_SECTOR_WISE },
    },
  },

  successStories: {
    eyebrow: 'Industry Impact • Compendiums & Reports',
    title: 'Success Stories & Annual Reports',
    description:
      'Structured plant outcomes (Challenge → Intervention → Measurable Results → Business Value), Annual Reports (2018–2025), and downloadable case studies.',
    breadcrumbLabel: 'Success stories & annual reports',
    parentBreadcrumb: { label: 'Industry Impact', to: ROUTES.COMPANIES },
    headerAction: { label: 'Open Full Resource Archive', to: ROUTES.RESOURCES },
    sections: [
      {
        id: 'outcome-stories',
        navLabel: 'Verified Plant Outcomes',
        eyebrow: 'Proof-Driven Outcomes',
        title: 'Challenge → Intervention → Results → Business Value',
        description:
          'Documented sustainability transformations achieved by CII GreenCo Platinum and Platinum+ leaders across manufacturing and aviation.',
        structuredCaseStudies: STRUCTURED_CASE_STUDIES,
      },
      {
        id: 'annual-reports',
        navLabel: 'Annual Reports (2018–2025)',
        eyebrow: 'Official Publications',
        title: 'Annual Reports & Net Zero Compendiums',
        description:
          'Download official CII-GreenCo annual reports documenting collective industrial gains and policy milestones.',
        documents: RESOURCES_PAGE_DATA.publications.map((p) => ({
          tag: `${p.year} • ${p.tag}`,
          title: p.title,
          href: p.href,
        })),
      },
      {
        id: 'featured-stories',
        navLabel: 'Highlighted Case Studies',
        eyebrow: `${CASE_STUDIES_DATA.length} Verified Plant Case Studies`,
        title: 'Selected Industry Experience-Sharing Presentations',
        description:
          'Direct PDF presentations from rated plants; search all 128 case studies inside the Knowledge Centre.',
        documents: CASE_STUDIES_DATA.slice(0, 15).map((cs) => ({
          tag: cs.year,
          title: cs.title,
          href: cs.href,
        })),
      },
    ],
    cta: {
      eyebrow: 'Search Full Knowledge Hub',
      title: `Explore All ${CASE_STUDIES_DATA.length} Case Studies & Videos`,
      description:
        'Use keyword search across case studies, facilitators, and official video series.',
      primaryAction: { label: 'Browse All Case Studies', to: `${ROUTES.RESOURCES}#case-studies` },
      secondaryAction: { label: 'Apply for GreenCo Rating', href: EXTERNAL_PORTALS.PORTAL_LOGIN },
    },
  },
};
