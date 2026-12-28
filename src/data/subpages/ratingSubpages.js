import { EXTERNAL_PORTALS } from '@/constants/navigation';
import { ROUTES } from '@/constants/routes';
import { RATING_FRAMEWORK_DATA } from '@/data/home';
import { RATING_PAGE_DATA } from '@/data/rating';
import { RESOURCES_PAGE_DATA } from '@/data/resources';

export const RATING_SUBPAGES = {
  frameworkCriteria: {
    eyebrow: 'GreenCo Rating • Scoring Architecture',
    title: 'Framework & Criteria',
    description:
      'Holistic 1,000-point performance evaluation examining direct operational efficiency, life-cycle product stewardship, and green supply-chain impacts.',
    breadcrumbLabel: 'Framework & criteria',
    parentBreadcrumb: { label: 'GreenCo Rating', to: ROUTES.RATING },
    headerAction: {
      label: 'Download Version 3 Guide (PDF)',
      href: RESOURCES_PAGE_DATA.referenceGuides[0].href,
      external: true,
    },
    sections: [
      {
        id: 'parameters',
        navLabel: 'Parameter Breakdown',
        eyebrow: 'Performance Evaluation Matrix',
        title: 'Ecological Parameters & Point Weightage',
        description: RATING_FRAMEWORK_DATA.description,
        cards: RATING_FRAMEWORK_DATA.parameters.map((param, idx) => ({
          code: `P${String(idx + 1).padStart(2, '0')}`,
          tag: `${param.points} Points`,
          title: param.name,
          summary: param.focus,
        })),
      },
      {
        id: 'state-matrix',
        navLabel: 'Full Version Specification',
        eyebrow: 'Official Standard Matrix',
        title: '10-Parameter Point Allocation (Version Reference)',
        description:
          'Official 1,000-point distribution documented across CII–RSPCB guidelines, fine-tuned by sector applicability:',
        table: {
          headers: ['#', 'GreenCo Parameter', 'Max Points'],
          rows: [
            ['01', 'Energy Efficiency', '150'],
            ['02', 'Water Conservation', '100'],
            ['03', 'Renewable Energy', '100'],
            ['04', 'Greenhouse Gas (GHG) Mitigation', '100'],
            ['05', 'Waste Management', '100'],
            ['06', 'Material Conservation, Recycling & Recyclability', '100'],
            ['07', 'Green Supply Chain', '100'],
            ['08', 'Product Stewardship & Life Cycle Aspects', '125'],
            ['09', 'Innovation for Environment', '50'],
            ['10', 'Green Infrastructure & Ecology', '75'],
          ],
        },
        documents: [RESOURCES_PAGE_DATA.referenceGuides[0]],
      },
    ],
    cta: {
      eyebrow: 'Next Step',
      title: 'Explore Rating Tiers & Enterprise Benefits',
      description:
        'Understand Bronze to Platinum+ scoring bands, cost savings, and regulatory incentives.',
      primaryAction: { label: 'Rating Levels & Benefits', to: ROUTES.RATING_LEVELS },
      secondaryAction: { label: 'Process & Eligibility', to: ROUTES.RATING_PROCESS },
    },
  },

  levelsBenefits: {
    eyebrow: 'GreenCo Rating • Tiers & Business Case',
    title: 'Rating Levels & Benefits',
    description:
      'Five progressive recognition levels—from Bronze to Platinum+—rewarding measurable resource conservation, export competitiveness, and SPCB consent incentives.',
    breadcrumbLabel: 'Rating levels & benefits',
    parentBreadcrumb: { label: 'GreenCo Rating', to: ROUTES.RATING },
    sections: [
      {
        id: 'tiers',
        navLabel: 'Recognition Tiers',
        eyebrow: 'Score Bands (1,000 Points)',
        title: 'Bronze to Platinum+ Rating Hierarchy',
        description:
          'Ratings are valid for 3 years from award with annual sustenance reviews guiding continuous progression.',
        table: {
          headers: ['Rating Level', 'Score Band', 'Recognition Scope'],
          rows: RATING_PAGE_DATA.recognitionTiers.map((t) => [
            t.tier,
            t.threshold,
            t.tier === 'Platinum+'
              ? 'Highest distinction for world-class Indian sustainability leaders'
              : t.tier === 'Platinum'
                ? 'Benchmark holistic life-cycle environmental excellence'
                : t.tier === 'Gold'
                  ? 'Advanced resource, energy & GHG abatement performance'
                  : t.tier === 'Silver'
                    ? 'Strong environmental management and operational maturity'
                    : 'Foundational transition toward life-cycle environmental performance',
          ]),
        },
      },
      {
        id: 'benefits',
        navLabel: 'Corporate Benefits & Disciplines',
        eyebrow: 'Enterprise Value',
        title: 'Why Indian Industry Adopts GreenCo',
        checklist: RATING_PAGE_DATA.benefits.corporateBenefits,
        tags: RATING_PAGE_DATA.benefits.newDisciplines,
      },
      {
        id: 'spcb-incentives',
        navLabel: 'State SPCB Incentives',
        eyebrow: 'Regulatory Recognition (RSPCB & KSPCB)',
        title: 'Consent Fee Reductions & Auto-Renewal Privileges',
        description: RATING_PAGE_DATA.statePrograms.rspcb.summary,
        table: {
          headers: ['Green Rating', 'RSPCB Consent Fee Reduction', 'Consent Period Privilege'],
          rows: RATING_PAGE_DATA.statePrograms.rspcb.incentivesTable.map((r) => [
            r.level,
            r.feeReduction,
            r.consentExtension,
          ]),
        },
      },
    ],
    cta: {
      eyebrow: 'Start Certification',
      title: 'Review Eligibility & 6-Step Assessment Process',
      description: 'See operational prerequisites, timelines, and frequently asked questions.',
      primaryAction: { label: 'Process, Eligibility & FAQs', to: ROUTES.RATING_PROCESS },
      secondaryAction: { label: 'Apply / Register Now', to: ROUTES.RATING_APPLY },
    },
  },

  processEligibility: {
    eyebrow: 'GreenCo Rating • Assessment Workflow',
    title: 'Process, Eligibility & FAQs',
    description:
      'Complete 6-stage GreenCo certification cycle (3–5 months), minimum facility tenure rules, 27 covered sectors, and common questions.',
    breadcrumbLabel: 'Process, eligibility & FAQs',
    parentBreadcrumb: { label: 'GreenCo Rating', to: ROUTES.RATING },
    sections: [
      {
        id: 'process-steps',
        navLabel: '6-Stage Process',
        eyebrow: 'Assessment Timeline: 3–5 Months',
        title: 'Step-by-Step GreenCo Certification Process',
        cards: RATING_PAGE_DATA.process.steps.map((s) => ({
          code: `STEP ${s.step}`,
          title: s.title,
          summary: s.summary,
          bullets: s.details,
        })),
      },
      {
        id: 'eligibility',
        navLabel: 'Eligibility & Covered Sectors',
        eyebrow: 'Who Can Participate',
        title: 'Minimum Tenure & 24+ Eligible Sectors',
        stats: [
          {
            value: 'Min 3 Years',
            label: 'Existing Plants',
            helper: 'Operational data baseline required',
          },
          { value: 'Min 2 Years', label: 'New Setups', helper: 'Newly commissioned units' },
          {
            value: '10–25 CFT',
            label: 'Cross-Functional Team',
            helper: 'Led by senior plant coordinator',
          },
          { value: '3 Years', label: 'Rating Validity', helper: 'With annual sustenance reviews' },
        ],
        tags: RATING_PAGE_DATA.eligibleSectors,
      },
      {
        id: 'faqs',
        navLabel: 'Frequently Asked Questions',
        eyebrow: 'FAQs',
        title: 'Common Questions on GreenCo Certification',
        faqs: [
          {
            q: 'How long does it take to complete the GreenCo Rating process?',
            a: 'The typical implementation and assessment timeline is 3 to 5 months from registration (maximum 6-month cycle), depending on data readiness across your facility.',
          },
          {
            q: 'What team structure is recommended during GreenCo implementation?',
            a: 'GreenCo requires active top-management commitment alongside a Cross-Functional Team (CFT) of 10 to 25 members covering energy, utilities, environment, procurement, and operations, headed by a senior coordinator.',
          },
          {
            q: 'How long is the GreenCo rating valid and how do sustenance reviews work?',
            a: 'Once awarded by the Judges’ Panel, the GreenCo Rating is valid for 3 years. Annual sustenance reviews validate continued improvement; physical sustenance site visits carry additional charges of ₹30,000 + GST as applicable.',
          },
          {
            q: 'Which service and manufacturing facilities qualify?',
            a: 'Both manufacturing plants (minimum 3 years in operation, or 2 years for new setups) and service campuses including Railway Stations, Railway Workshops, Airports, and logistics hubs are eligible.',
          },
        ],
      },
    ],
    cta: {
      eyebrow: 'Ready to Apply?',
      title: 'Proceed to Facility Registration & Portal Onboarding',
      description:
        'Submit your unit online via the GreenCo Portal or download the official registration form.',
      primaryAction: { label: 'Apply / Register', to: ROUTES.RATING_APPLY },
      secondaryAction: { label: 'Explore GreenCo Lite (MSME)', to: ROUTES.RATING_LITE },
    },
  },

  greencoLite: {
    eyebrow: 'GreenCo Rating • Simplified MSME Pathway',
    title: 'GreenCo Lite',
    description:
      'Streamlined, accessible facility-level environmental rating tailored for SMEs, MSMEs, and units starting their formal sustainability journey.',
    breadcrumbLabel: 'GreenCo Lite',
    parentBreadcrumb: { label: 'GreenCo Rating', to: ROUTES.RATING },
    sections: [
      {
        id: 'lite-overview',
        navLabel: 'Simplified Standard',
        eyebrow: 'Tailored for SMEs & First-Time Entrants',
        title: 'Scaling Down Complexity Into Practical Shop-Floor Action',
        paragraphs: [
          'Micro, Small, and Medium Enterprises (MSMEs) and facilities early in their structured environmental journey often face constraints around specialized bandwidth and life-cycle documentation. GreenCo Lite offers a simplified, focused pathway that preserves GreenCo’s core rigor while keeping implementation practical and high-ROI.',
          'Units are assessed on simplified environmental parameters scaled to a 1,000-point benchmark—enabling progressive recognition from Bronze up to GreenCo Lite Platinum while preparing supplier units for larger OEM green procurement mandates.',
        ],
        stats: [
          {
            value: '150+',
            label: 'SMEs Working on Rating',
            helper: 'Verified national MSME adoption',
          },
          { value: '120+', label: 'GreenCo Rated SMEs', helper: 'Manufacturing & supplier units' },
          {
            value: '₹35M / yr',
            label: 'SME Annual Savings',
            helper: 'Recurring resource cost savings',
          },
          { value: '1,000 Pts', label: 'Scaled Score Basis', helper: 'Clear tier progression' },
        ],
      },
      {
        id: 'lite-focus',
        navLabel: 'Core Parameters & Benefits',
        eyebrow: 'Focus Areas',
        title: 'Core Evaluation Scope & MSME Advantage',
        cards: [
          {
            tag: 'Focus 01',
            title: 'Energy Efficiency & Utilities',
            summary:
              'Streamlined audit of motors, compressors, lighting, specific energy consumption, and clean power adoption.',
          },
          {
            tag: 'Focus 02',
            title: 'Water & Waste Stewardship',
            summary:
              'Practical water metering, rainwater harvesting, effluent recycling, and systematic solid waste segregation.',
          },
          {
            tag: 'Focus 03',
            title: 'GHG & Material Conservation',
            summary:
              'Baseline operational emissions tracking, scrap minimization, packaging optimization, and regulatory readiness.',
          },
        ],
        checklist: [
          'Lowers monthly electricity, fuel, water, and raw material utility bills.',
          'Qualifies tier-2 & tier-3 vendors for OEM green supply-chain sourcing criteria.',
          'Streamlines Pollution Control Board environmental compliance readiness.',
          'Builds internal technical capability through CII-Godrej GBC orientation and facilitation.',
        ],
      },
    ],
    cta: {
      eyebrow: 'Get Started With SME / Lite Rating',
      title: 'Enroll Your MSME Unit for GreenCo Lite Guidance',
      description:
        'Speak with our Hyderabad advisory desk or initiate facility registration today.',
      primaryAction: { label: 'Apply / Register Facility', to: ROUTES.RATING_APPLY },
      secondaryAction: {
        label: 'Contact Technical Desk',
        to: `${ROUTES.CONTACT}?service=GreenCo%20Lite%20Rating`,
      },
    },
  },

  applyRegister: {
    eyebrow: 'GreenCo Rating • Registration & Onboarding',
    title: 'Apply / Register for GreenCo Rating',
    description:
      'Submit your plant or service campus registration online through the official GreenCo Assessment Portal or via email enrollment form to CII-Godrej GBC.',
    breadcrumbLabel: 'Apply / register',
    parentBreadcrumb: { label: 'GreenCo Rating', to: ROUTES.RATING },
    headerAction: {
      label: 'Launch Portal Login',
      href: EXTERNAL_PORTALS.PORTAL_LOGIN,
      external: true,
    },
    sections: [
      {
        id: 'registration-modes',
        navLabel: '2 Ways to Register',
        eyebrow: 'Official Application Channels',
        title: 'Online Portal Registration or Email Form Submission',
        cards: [
          {
            code: 'OPTION 01',
            tag: 'Recommended • Fastest',
            title: 'Online Registration via GreenCo Portal',
            summary:
              'Create your enterprise account, submit plant profile details, and track assessment workflows online.',
            bullets: [
              'Accessible anytime at green-co.cubegtp.com',
              'Digital template uploads and milestone tracking',
              'Immediate CII-Godrej GBC validation confirmation',
            ],
            href: EXTERNAL_PORTALS.PORTAL_LOGIN,
            linkLabel: 'Open GreenCo Portal Login',
          },
          {
            code: 'OPTION 02',
            tag: 'Offline / State Program Form',
            title: 'Official PDF Enrollment Form via Email',
            summary:
              'Download the official CII / RSPCB GreenCo enrollment form, complete facility particulars, and email to CII-Godrej GBC.',
            bullets: [
              'Send completed forms to greenco.gbc@cii.in or a.sowjanya@cii.in',
              'Covers both regular facilities and RSPCB incentivized Rajasthan units',
              'Followed by official confirmation & 2-day workshop scheduling',
            ],
            href: RESOURCES_PAGE_DATA.referenceGuides[1].href,
            linkLabel: 'Download Enrollment Form (PDF)',
          },
        ],
      },
      {
        id: 'pre-checklist',
        navLabel: 'Pre-Registration Checklist',
        eyebrow: 'Readiness Check',
        title: 'Before You Submit Your Application',
        checklist: [
          'Confirm minimum operational track record (3 years for existing units; 2 years data for newly commissioned plants).',
          'Nominate a senior GreenCo Coordinator and 10–25 member Cross-Functional Team (CFT).',
          'Assemble 2–3 years of utility baselines (electricity, fuel, water, GHG, waste, and material balance).',
          'Download and review the Version 3 Manufacturing Guidelines handbook for documentation criteria.',
        ],
        contacts: [
          {
            area: 'GreenCo Rating Secretariat',
            name: 'A Sowjanya',
            role: 'CII Sohrabji Godrej Green Business Centre',
            email: 'a.sowjanya@cii.in',
            phone: '+91-98852-54516',
          },
        ],
      },
    ],
    cta: {
      eyebrow: 'Ready to Begin?',
      title: 'Proceed to the GreenCo Enterprise Portal',
      description: 'Log in or create a new plant application on CII’s GreenCo assessment platform.',
      primaryAction: { label: 'Open Portal Login', href: EXTERNAL_PORTALS.PORTAL_LOGIN },
      secondaryAction: {
        label: 'Contact Rating Desk',
        to: `${ROUTES.CONTACT}?service=GreenCo%20Rating%20Registration`,
      },
    },
  },
};
