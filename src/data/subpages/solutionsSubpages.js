import { EXTERNAL_PORTALS } from '@/constants/navigation';
import { ROUTES } from '@/constants/routes';
import { CERTIFICATIONS_AND_SERVICES_DATA } from '@/data/home';
import { RATING_PAGE_DATA } from '@/data/rating';

export const SOLUTIONS_SUBPAGES = {
  sustainabilityStrategy: {
    eyebrow: 'Solutions & Services • Corporate Roadmaps',
    title: 'Sustainability Strategy',
    description:
      'Green Strategy & corporate sustainability roadmaps translating environmental imperatives into structured capital allocation and operational KPIs.',
    breadcrumbLabel: 'Sustainability strategy',
    parentBreadcrumb: { label: 'Solutions & Services', to: `${ROUTES.RATING}#certifications` },
    headerAction: {
      label: 'Request Strategy Consultation',
      to: `${ROUTES.CONTACT}?service=${encodeURIComponent('Green Strategy and Roadmap')}`,
    },
    sections: [
      {
        id: 'strategy-scope',
        navLabel: 'Strategy Practice',
        eyebrow: 'Enterprise Advisory',
        title: 'Structured Green Strategy & Multi-Year Roadmap',
        paragraphs: [
          'CII–Godrej GBC partners directly with industrial boards and plant leadership to design actionable, company-wide sustainability blueprints aligned with India’s nationally determined contributions (INDC) and global ESG benchmarks.',
          'Rather than isolated compliance projects, Green Strategy engagements unify resource productivity, capital expenditure planning, peer competitiveness benchmarking, and cross-functional governance.',
        ],
        cards: [
          {
            code: '01',
            title: 'Baseline Diagnostic & Gap Assessment',
            summary:
              'Comprehensive facility and multi-site audit against GreenCo Version 3 and global sectoral top-decile benchmarks.',
          },
          {
            code: '02',
            title: 'Strategic Roadmap & Capex Prioritization',
            summary:
              'Prioritizes quick-win operational measures alongside capital-intensive clean technology upgrades by payback and ROI.',
          },
          {
            code: '03',
            title: 'Governance & ESG Disclosure Alignment',
            summary:
              'Establishes plant KPIs, management review cadence, and investor/stakeholder sustainability reporting transparency.',
          },
        ],
      },
      {
        id: 'climate-risk',
        navLabel: 'Climate Risk & Resilience',
        eyebrow: 'Risk Assessment',
        title: 'Climate Risk Assessment & Operational Continuity',
        checklist: [
          'Physical climate risk mapping across manufacturing campuses, water-stressed basins, and inbound logistics.',
          'Transition risk modeling for carbon pricing, stricter emission regulations, and export market mandates.',
          'Supplier resilience diagnostics integrated with corporate procurement policy.',
          'Management dashboarding to track long-term ecologically sustainable business growth.',
        ],
      },
    ],
    cta: {
      eyebrow: 'Partner With CII-GBC',
      title: 'Design Your Organization’s Green Strategy Roadmap',
      description:
        'Connect with our Hyderabad advisory counsellors for a scoped enterprise engagement.',
      primaryAction: {
        label: 'Request Advisory Consultation',
        to: `${ROUTES.CONTACT}?service=${encodeURIComponent('Green Strategy and Roadmap')}`,
      },
      secondaryAction: {
        label: 'Explore Net Zero & Decarbonisation',
        to: ROUTES.SOLUTIONS_NET_ZERO,
      },
    },
  },

  netZeroDecarbonisation: {
    eyebrow: 'Solutions & Services • Deep Decarbonisation',
    title: 'Net Zero & Decarbonisation',
    description:
      'CII GreenCo Net Zero Operational Carbon Certification, Science Based Targets (SBTi) roadmaps, and deep industrial decarbonisation pathways.',
    breadcrumbLabel: 'Net zero & decarbonisation',
    parentBreadcrumb: { label: 'Solutions & Services', to: `${ROUTES.RATING}#certifications` },
    headerAction: {
      label: 'Inquire About Net Zero Roadmap',
      to: `${ROUTES.CONTACT}?service=${encodeURIComponent('Decarbonization & Net Zero')}`,
    },
    sections: [
      {
        id: 'certification',
        navLabel: 'Net Zero Carbon Standard',
        eyebrow: 'Specialized Recognition',
        title: 'CII GreenCo Net Zero Operational Carbon Certification',
        description:
          CERTIFICATIONS_AND_SERVICES_DATA.certifications[2].summary ||
          CERTIFICATIONS_AND_SERVICES_DATA.certifications[2].description,
        stats: [
          { value: '5.7 MMT', label: 'CO₂ eq. Abated', helper: 'Verified across rated companies' },
          {
            value: '20.4 GWp',
            label: 'Renewable Energy Added',
            helper: 'Solar, wind & hybrid capacity',
          },
          { value: '604M Units', label: 'Electricity Saved', helper: 'Cumulative kWh efficiency' },
          { value: '362M ToE', label: 'Thermal Savings', helper: 'Process fuel optimization' },
        ],
      },
      {
        id: 'pathways',
        navLabel: 'Engineering Pathways',
        eyebrow: 'Multi-Horizon Execution',
        title: 'Decarbonisation & Net Zero Engineering Levers',
        cards: [
          {
            code: '01',
            title: 'Energy Efficiency First',
            summary:
              'Process heat recovery, motor/pump/HVAC optimization, and digital energy telemetry to cut baseline loads.',
          },
          {
            code: '02',
            title: '100% Clean Power Transition',
            summary:
              'Rooftop solar, open-access renewable PPAs, wind-solar hybrids, and green tariff procurement strategies.',
          },
          {
            code: '03',
            title: 'Fuel Switching & Electrification',
            summary:
              'Transitioning boilers and furnaces to biomass, AFR co-processing, green fuels, and industrial heat pumps.',
          },
        ],
      },
    ],
    cta: {
      eyebrow: 'Net Zero Advisory',
      title: 'Accelerate Scope 1 & Scope 2 Decarbonisation',
      description:
        'Schedule an assessment or advisory scoping session with CII-Godrej GBC decarbonisation specialists.',
      primaryAction: {
        label: 'Consult Net Zero Team',
        to: `${ROUTES.CONTACT}?service=${encodeURIComponent('Decarbonization & Net Zero')}`,
      },
      secondaryAction: { label: 'Apply for Net Zero Certification', to: ROUTES.RATING_APPLY },
    },
  },

  waterWasteCircularity: {
    eyebrow: 'Solutions & Services • Circular Stewardship',
    title: 'Water, Waste & Circularity',
    description:
      'CII GreenCo Water Neutrality and Zero Waste to Landfill Certifications driving closed-loop water recovery and circular resource utilization.',
    breadcrumbLabel: 'Water, waste & circularity',
    parentBreadcrumb: { label: 'Solutions & Services', to: `${ROUTES.RATING}#certifications` },
    sections: [
      {
        id: 'certifications',
        navLabel: 'Specialized Certifications',
        eyebrow: 'Third-Party Facility Verification',
        title: 'Water Neutrality & Zero Waste to Landfill Certifications',
        cards: [
          {
            code: 'CERT 01',
            tag: CERTIFICATIONS_AND_SERVICES_DATA.certifications[0].tier,
            title: CERTIFICATIONS_AND_SERVICES_DATA.certifications[0].title,
            summary: CERTIFICATIONS_AND_SERVICES_DATA.certifications[0].description,
            bullets: [
              'Diverts >99% of operational waste via reuse, recycling, co-processing & composting',
              'Verified national impact: 0.25 Million MT waste diverted & 0.1 Million MT waste reduced',
            ],
            to: `${ROUTES.CONTACT}?service=${encodeURIComponent(CERTIFICATIONS_AND_SERVICES_DATA.certifications[0].title)}`,
            linkLabel: 'Inquire for Zero Waste Certification',
          },
          {
            code: 'CERT 02',
            tag: CERTIFICATIONS_AND_SERVICES_DATA.certifications[1].tier,
            title: CERTIFICATIONS_AND_SERVICES_DATA.certifications[1].title,
            summary: CERTIFICATIONS_AND_SERVICES_DATA.certifications[1].description,
            bullets: [
              'Encompasses ZLD systems, cooling-tower optimization & watershed rainwater harvesting',
              'Verified national impact: 194 Million kL cumulative water conserved across India',
            ],
            to: `${ROUTES.CONTACT}?service=${encodeURIComponent(CERTIFICATIONS_AND_SERVICES_DATA.certifications[1].title)}`,
            linkLabel: 'Inquire for Water Neutrality Certification',
          },
          {
            code: 'CIRCULARITY',
            tag: '22 Million MT Conserved',
            title: 'Material Conservation & Recyclability',
            summary:
              'Reduces virgin raw material intensity through recycled inputs, by-product synergy, and circular end-of-life recovery.',
            bullets: [
              'Verified national impact: 22 Million MT raw materials conserved',
              'Core pillar inside GreenCo Version 3 Evaluation Criteria (225+ combined pts)',
            ],
          },
        ],
      },
    ],
    cta: {
      eyebrow: 'Circular Transformation',
      title: 'Certify Zero Waste or Water Neutrality at Your Plant',
      description:
        'Connect with CII-Godrej GBC engineers to scope standalone water or waste verification.',
      primaryAction: {
        label: 'Request Certification Consultation',
        to: `${ROUTES.CONTACT}?service=${encodeURIComponent('CII GreenCo Zero Waste to Landfill Certification')}`,
      },
      secondaryAction: { label: 'View National Impact Scorecard', to: ROUTES.IMPACT_DASHBOARD },
    },
  },

  lcaCarbonSupplyChain: {
    eyebrow: 'Solutions & Services • Life-Cycle & Trade Compliance',
    title: 'LCA, Carbon & Supply Chain',
    description:
      'Specialized technical practice covering Life Cycle Assessment (LCA), GHG Inventorization (Scope 1–3), Green Supply Chain, and EU CBAM compliance readiness.',
    breadcrumbLabel: 'LCA, carbon & supply chain',
    parentBreadcrumb: { label: 'Solutions & Services', to: `${ROUTES.RATING}#certifications` },
    sections: [
      {
        id: 'advisory-modules',
        navLabel: 'Technical Practice Areas',
        eyebrow: 'Analytical Services',
        title: 'Product Life-Cycle, Carbon Accounting & Export Readiness',
        cards: [
          {
            code: '01',
            tag: 'Product & Process',
            title: 'Life Cycle Assessment (LCA)',
            summary:
              'Cradle-to-gate and cradle-to-grave environmental impact quantification supporting Eco-Design, EPDs, and sustainable packaging.',
            to: `${ROUTES.CONTACT}?service=${encodeURIComponent('Life Cycle Assessment (LCA)')}`,
            linkLabel: 'Request LCA Study',
          },
          {
            code: '02',
            tag: 'Export Compliance',
            title: 'Carbon Border Adjustment Mechanism (CBAM)',
            summary:
              'Embedded product emissions calculation, EU importer reporting methodologies, and decarbonisation cost mitigation for exporters (steel, cement, aluminium, engineering).',
            to: `${ROUTES.CONTACT}?service=${encodeURIComponent('Carbon Border Adjustment Mechanism (CBAM)')}`,
            linkLabel: 'Request CBAM Support',
          },
          {
            code: '03',
            tag: 'Scope 1, 2 & 3',
            title: 'GHG Inventorization',
            summary:
              'Corporate-wide greenhouse gas baseline auditing, boundary setting, and third-party assurance preparation across Scopes 1, 2, and 3.',
            to: `${ROUTES.CONTACT}?service=${encodeURIComponent('GHG Inventorization')}`,
            linkLabel: 'Schedule GHG Audit',
          },
        ],
      },
      {
        id: 'supply-chain',
        navLabel: 'Green Supply Chain',
        eyebrow: 'Value-Chain Stewardship',
        title: 'Green Vendor Management & Sustainable Procurement',
        checklist: RATING_PAGE_DATA.benefits.newDisciplines,
      },
    ],
    cta: {
      eyebrow: 'Technical Advisory',
      title: 'Speak With LCA & CBAM Specialists',
      description:
        'Get practical support for Scope 3 vendor engagement, EPDs, or European CBAM submissions.',
      primaryAction: {
        label: 'Request Advisory Consultation',
        to: `${ROUTES.CONTACT}?service=${encodeURIComponent('Carbon Border Adjustment Mechanism (CBAM)')}`,
      },
      secondaryAction: { label: 'Training & Implementation', to: ROUTES.SOLUTIONS_TRAINING },
    },
  },

  trainingImplementation: {
    eyebrow: 'Solutions & Services • Capability Building',
    title: 'Training & Implementation',
    description:
      'CII-Godrej GBC 2-day advanced workshops, CII E-Learning courses, plant handholding visits, and 135 Accredited GreenCo Facilitators.',
    breadcrumbLabel: 'Training & implementation',
    parentBreadcrumb: { label: 'Solutions & Services', to: `${ROUTES.RATING}#certifications` },
    headerAction: {
      label: 'Open CII E-Learning',
      href: EXTERNAL_PORTALS.ELEARNING,
      external: true,
    },
    sections: [
      {
        id: 'training-modules',
        navLabel: '11 Curriculum Modules',
        eyebrow: 'Post-Registration Capacity Building',
        title: '2-Day GreenCo Training Program & Modules',
        description:
          'Conducted for cross-functional enterprise teams immediately following GreenCo registration to calibrate baseline performance and identify improvement gaps.',
        tags: RATING_PAGE_DATA.process.trainingModules,
      },
      {
        id: 'handholding-support',
        navLabel: 'Implementation & Facilitators',
        eyebrow: 'On-Site & Digital Execution',
        title: 'Handholding Support, E-Learning & Facilitator Ecosystem',
        cards: [
          {
            code: 'SUPPORT 01',
            title: 'CII Handholding Site Visits',
            summary:
              'CII engineers visit plant sites to validate data adequacy, guide short-term improvements, and network technology vendors.',
          },
          {
            code: 'SUPPORT 02',
            title: 'GreenCo Online E-Learning Portal',
            summary:
              'Self-paced & cohort digital modules hosted at ciielearn.in covering sustainability concepts and GreenCo methodology.',
            href: EXTERNAL_PORTALS.ELEARNING,
            linkLabel: 'Open CII E-Learning Portal',
          },
          {
            code: 'SUPPORT 03',
            title: '135 Accredited GreenCo Facilitators',
            summary:
              'Independent CII-certified professionals guiding plants from gap analysis through assessment award.',
            to: `${ROUTES.RESOURCES}#facilitators`,
            linkLabel: 'View Facilitator Directory',
          },
        ],
      },
    ],
    cta: {
      eyebrow: 'Capacity Building Inquiry',
      title: 'Schedule an In-Plant GreenCo Training Workshop',
      description:
        'Connect with CII-Godrej GBC Education & Events leads for enterprise training cohorts.',
      primaryAction: {
        label: 'Request Training Program',
        to: `${ROUTES.CONTACT}?service=${encodeURIComponent('GreenCo Rating Registration')}`,
      },
      secondaryAction: { label: 'View All Process Steps', to: ROUTES.RATING_PROCESS },
    },
  },
};
