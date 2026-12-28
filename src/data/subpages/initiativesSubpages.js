import { EXTERNAL_PORTALS } from '@/constants/navigation';
import { ROUTES } from '@/constants/routes';
import { COMPANIES_PAGE_DATA } from '@/data/companies';
import { ABOUT_GREENCO_DATA } from '@/data/home';
import { RATING_PAGE_DATA } from '@/data/rating';

export const INITIATIVES_SUBPAGES = {
  autoCoalition: {
    eyebrow: 'Initiatives • Automotive Value Chain',
    title: 'Auto Supply Chain Coalition',
    description:
      'CII Green Supply Chain Coalition for the Automotive Sector: building a unified ESG & Scope 3 decarbonisation platform across Indian OEMs and Tier 1–3 suppliers.',
    breadcrumbLabel: 'Auto supply chain coalition',
    parentBreadcrumb: { label: 'Initiatives', to: ROUTES.INITIATIVES_FORUMS },
    sections: [
      {
        id: 'coalition-mandate',
        navLabel: 'Scope 3 & Common ESG Platform',
        eyebrow: 'CII GreenCo Automotive Ecosystem',
        title: 'Standardizing ESG Disclosures Across Automotive Suppliers',
        paragraphs: [
          'While automotive OEMs have made strong headway cutting direct operational emissions (Scope 1 and Scope 2), Scope 3 emissions embedded across multi-tier auto component suppliers remain a critical decarbonisation challenge.',
          'Operating under the CII Green Supply Chain Coalition, the GreenCo Council is spearheading a common ESG framework and unified digital disclosure platform specifically built for India’s automotive supply chain—eliminating fragmented customer-by-customer audits in favor of one standardized national disclosure structure.',
        ],
        cards: [
          {
            code: '01',
            tag: 'Scope 3 Alignment',
            title: 'Common Automotive ESG Platform',
            summary:
              'Unifies environmental, social, and governance disclosures across OEMs and Tier 1, Tier 2, and Tier 3 component manufacturers (targeted operational rollout by end of FY27).',
          },
          {
            code: '02',
            tag: 'Rated Auto Pioneers',
            title: 'OEM & Supplier GreenCo Adoption',
            summary:
              'Leading automotive plants—including Honda Motorcycle & Scooter India (Platinum+, Tapukara), Cummins India (Platinum, Pune), Brakes India, and Toyota Kirloskar ecosystems—anchor GreenCo supply-chain benchmarking.',
          },
          {
            code: '03',
            tag: 'OEM Vendor Uptake',
            title: 'Capability Building & EV Transition',
            summary:
              'Specialized automotive conclaves and GreenCo Forums equip MSME component suppliers for green procurement criteria and EV value-chain transitions.',
          },
        ],
      },
      {
        id: 'auto-metrics',
        navLabel: 'Verified Automotive Parameters',
        eyebrow: 'GreenCo Evaluation Scope',
        title: 'Supply Chain, Energy & Material Criteria in Auto Plants',
        checklist: [
          'Green Supply Chain evaluation (100 pts) assessing vendor environmental auditing and green procurement.',
          'Product Stewardship & Life Cycle Assessment (125 pts) covering lightweighting and end-of-life component recovery.',
          'Energy Efficiency (175 pts) and GHG Management (150 pts) targeting clean power PPAs across stamping, foundry, and paint-shop lines.',
          'Capacity-building support via 135 accredited GreenCo Facilitators and regional city forums.',
        ],
      },
    ],
    cta: {
      eyebrow: 'Join the Movement',
      title: 'Enroll Supplier Units Under GreenCo or GreenCo Lite',
      description:
        'Equip Tier-1 and Tier-2 automotive component facilities with verified green manufacturing credentials.',
      primaryAction: { label: 'Apply for a Rating', to: ROUTES.GET_INVOLVED_APPLY },
      secondaryAction: { label: 'Explore GreenCo Forums', to: ROUTES.INITIATIVES_FORUMS },
    },
  },

  materialsCircularity: {
    eyebrow: 'Initiatives • Circular Economy Guidelines',
    title: 'Materials Circularity',
    description:
      'CII GreenCo Circularity Guidelines and Zero Waste to Landfill verification helping Indian manufacturing move from linear consumption to closed-loop resource recovery.',
    breadcrumbLabel: 'Materials circularity',
    parentBreadcrumb: { label: 'Initiatives', to: ROUTES.INITIATIVES_FORUMS },
    sections: [
      {
        id: 'circularity-guidelines',
        navLabel: 'Circularity Framework',
        eyebrow: 'CII GreenCo Council Guidelines',
        title: 'Embedding Circular Resource Indices Across Indian Industry',
        paragraphs: [
          'The CII GreenCo Council introduced the CII GreenCo Circularity Guidelines to help manufacturing and process industries measure, benchmark, and optimize circularity across raw materials, industrial consumables, and secondary packaging.',
          'Paired with Material Resource Management (125 pts) in the core GreenCo Version 3 framework and standalone Zero Waste to Landfill (ZWTL) certification, participating units maintain full end-to-end Measurement, Reporting, and Verification (MRV) traceability.',
        ],
        stats: [
          {
            value: '22 MMT',
            label: 'Materials Conserved',
            helper: 'Verified national cumulative resource savings',
          },
          {
            value: '0.25 MMT',
            label: 'Waste Diverted',
            helper: 'Diverted from landfill via reuse & recycling',
          },
          {
            value: '0.1 MMT',
            label: 'Waste Reduction',
            helper: 'Process-level source minimization',
          },
          {
            value: '99.9%+',
            label: 'ZWL Diversion Target',
            helper: 'Standalone CII Zero Waste to Landfill benchmark',
          },
        ],
      },
      {
        id: 'circular-pillars',
        navLabel: 'Core Circular Levers',
        eyebrow: 'Implementation Levers',
        title: 'How Rated Facilities Drive Materials Circularity',
        cards: [
          {
            code: 'LEVER 01',
            title: 'Raw Material Substitution & Scrap Loop',
            summary:
              'Increases secondary/recycled feedstock ratios and closes internal process scrap loops across steel, cement, paperboards, and chemicals.',
          },
          {
            code: 'LEVER 02',
            title: 'Sustainable Packaging & Extended Producer Responsibility',
            summary:
              'Replaces single-use packaging with returnable pallets/totes, recyclable mono-materials, and light-weighted cartons (evidenced across ITC PSPD & Tetra Pak case studies).',
          },
          {
            code: 'LEVER 03',
            title: 'End-of-Life & By-Product Synergy',
            summary:
              'Co-processes high-calorific industrial wastes (AFR in cement kilns) and converts foundry/boiler by-products into construction or soil inputs.',
          },
        ],
      },
    ],
    cta: {
      eyebrow: 'Certify Circularity',
      title: 'Explore Zero Waste to Landfill & Circular Advisory',
      description:
        'Connect with CII-Godrej GBC engineers to initiate circularity benchmarking or ZWL certification.',
      primaryAction: { label: 'Water, Waste & Circularity', to: ROUTES.SOLUTIONS_WATER_WASTE },
      secondaryAction: { label: 'Request Consultation', to: ROUTES.GET_INVOLVED_CONSULTATION },
    },
  },

  greencoForums: {
    eyebrow: 'Initiatives • City Chapter Collaboration',
    title: 'GreenCo Forums',
    description: COMPANIES_PAGE_DATA.forums.description,
    breadcrumbLabel: 'GreenCo Forums',
    parentBreadcrumb: { label: 'Initiatives', to: ROUTES.INITIATIVES_FORUMS },
    sections: [
      {
        id: 'forum-overview',
        navLabel: 'Forum Model & Structure',
        eyebrow: 'Peer-to-Peer Catalysis',
        title: 'Triannual Plant Walkthroughs & Knowledge Replication',
        paragraphs: COMPANIES_PAGE_DATA.forums.paragraphs,
        stats: [
          { value: '12', label: 'Active City Forums', helper: 'Industrial clusters across India' },
          { value: '16+', label: 'Companies Per Forum', helper: 'Regular peer knowledge exchange' },
          {
            value: 'Triannual',
            label: 'Forum Cadence',
            helper: 'Hosted inside GreenCo-rated plants',
          },
          {
            value: '100%',
            label: 'Vendor Showcase Access',
            helper: 'Clean tech suppliers & distributors',
          },
        ],
      },
      {
        id: 'forum-activities',
        navLabel: 'What Happens at Forums',
        eyebrow: 'Core Activities',
        title: 'Key Forum Activities & Secretariat Desk',
        checklist: [
          'Guided shop-floor visits at host GreenCo Platinum/Gold certified industrial plants.',
          'One-to-one peer presentations showcasing verified energy, water, and circularity paybacks.',
          'Networking showcases connecting participating plants with vetted green technology providers.',
          'Hands-on orientation for aspiring plants preparing their Version 3 assessment submissions.',
        ],
        contacts: [
          {
            area: 'GreenCo Forums Coordinator',
            name: COMPANIES_PAGE_DATA.forums.contactLead.name,
            role: COMPANIES_PAGE_DATA.forums.contactLead.role,
            email: COMPANIES_PAGE_DATA.forums.contactLead.email,
            phone: COMPANIES_PAGE_DATA.forums.contactLead.phone,
          },
        ],
      },
    ],
    cta: {
      eyebrow: 'Become a Forum Member',
      title: 'Join a Regional GreenCo Chapter Near Your Plant',
      description:
        'Connect with our Hyderabad Forums coordinator to enroll your plant team in triannual walkthroughs.',
      primaryAction: {
        label: 'Inquire for Forum Membership',
        to: `${ROUTES.GET_INVOLVED_CONSULTATION}?service=${encodeURIComponent('GreenCo Forum Membership')}`,
      },
      secondaryAction: { label: 'Partner / Participate', to: ROUTES.GET_INVOLVED_PARTNER },
    },
  },

  msmeSectorProgrammes: {
    eyebrow: 'Initiatives • State Boards & SMEs',
    title: 'MSME & Sector Programmes',
    description:
      'State Pollution Control Board collaborations (RSPCB Rajasthan, KSPCB Karnataka), Indian Railways sector programmes, and dedicated MSME support.',
    breadcrumbLabel: 'MSME & sector programmes',
    parentBreadcrumb: { label: 'Initiatives', to: ROUTES.INITIATIVES_FORUMS },
    sections: [
      {
        id: 'msme-scale',
        navLabel: 'MSME & Railways Programmes',
        eyebrow: 'Sectoral & SME Transformation',
        title: 'Empowering MSMEs & Indian Railways Under GreenCo',
        paragraphs: [
          'Through streamlined frameworks like GreenCo Lite and dedicated sector adaptations, CII-Godrej GBC enables SMEs, MSMEs, Oil Marketing Companies (OMCs), and 102+ Indian Railway production workshops and stations to benchmark environmental performance affordably.',
          'Participating SMEs consistently report significant annual utility savings while unlocking OEM green supply-chain qualification and state regulatory incentives.',
        ],
        stats: [
          { value: '150+', label: 'SMEs Working on Rating', helper: 'Active pipeline' },
          { value: '120+', label: 'Rated SMEs', helper: 'Certified manufacturing MSMEs' },
          { value: '102+', label: 'Indian Railway Units', helper: 'Workshops, depots & stations' },
          {
            value: `₹${ABOUT_GREENCO_DATA.adoptionGrid[8].value}M/yr`,
            label: 'SME Annual Savings',
            helper: 'Verified recurring gains',
          },
        ],
      },
      {
        id: 'spcb-programmes',
        navLabel: 'RSPCB & KSPCB Incentives',
        eyebrow: 'State Regulatory Partnerships',
        title: 'Rajasthan (RSPCB) & Karnataka (KSPCB) Joint Programmes',
        cards: [
          {
            code: 'RAJASTHAN',
            tag: 'Up to 50% Fee Reduction',
            title: RATING_PAGE_DATA.statePrograms.rspcb.name,
            summary: RATING_PAGE_DATA.statePrograms.rspcb.summary,
            bullets: RATING_PAGE_DATA.statePrograms.rspcb.extraPrivileges,
            href: EXTERNAL_PORTALS.RSPCB_PROGRAM,
            linkLabel: 'View Official RSPCB Program Page',
          },
          {
            code: 'KARNATAKA',
            tag: RATING_PAGE_DATA.statePrograms.kspcb.signedDate,
            title: RATING_PAGE_DATA.statePrograms.kspcb.name,
            summary: RATING_PAGE_DATA.statePrograms.kspcb.summary,
            bullets: [
              `KSPCB Office: ${RATING_PAGE_DATA.statePrograms.kspcb.kspcbContact.address}`,
              `Email: ${RATING_PAGE_DATA.statePrograms.kspcb.kspcbContact.email}`,
            ],
            href: EXTERNAL_PORTALS.KSPCB_MOU,
            linkLabel: 'View Official KSPCB MoU Page',
          },
        ],
      },
    ],
    cta: {
      eyebrow: 'MSME & Sector Onboarding',
      title: 'Explore GreenCo Lite or Apply Under State Programmes',
      description: 'Review simplified MSME scoring or download the official RSPCB enrollment form.',
      primaryAction: { label: 'Explore GreenCo Lite', to: ROUTES.RATING_LITE },
      secondaryAction: { label: 'Apply / Register Facility', to: ROUTES.GET_INVOLVED_APPLY },
    },
  },
};
