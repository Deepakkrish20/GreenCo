/**
 * Complete GreenCo Rating System, Process, Benefits, State MoUs (RSPCB & KSPCB),
 * and Eligible Sectors sourced directly from greenco.in/process.php, benefits.php,
 * rspcbgreenco.php, and moukspcb.php.
 */
export const RATING_PAGE_DATA = {
  eyebrow: 'CII-GreenCo Rating System',
  title: 'Holistic 1,000-Point Environmental Framework.',
  description:
    'A voluntary, performance-based life-cycle assessment guiding manufacturing facilities, railways, and service campuses toward world-class sustainability.',
  recognitionTiers: [
    {
      tier: 'Bronze',
      threshold: '350 – 449 pts',
      badge: 'bg-amber-700/15 text-amber-900 border-amber-700/30',
    },
    {
      tier: 'Silver',
      threshold: '450 – 549 pts',
      badge: 'bg-slate-200 text-slate-800 border-slate-400/40',
    },
    {
      tier: 'Gold',
      threshold: '550 – 649 pts',
      badge: 'bg-amber-100 text-amber-800 border-amber-400/50',
    },
    {
      tier: 'Platinum',
      threshold: '650 – 749 pts',
      badge: 'bg-emerald-100 text-emerald-900 border-emerald-500/40',
    },
    { tier: 'Platinum+', threshold: '750+ pts', badge: 'bg-[#14532D] text-white border-[#14532D]' },
  ],
  process: {
    eyebrow: 'Step-by-Step Pathway',
    title: '6-Stage GreenCo Certification Process',
    timeline: '3–5 Months Typical Completion Cycle',
    teamRequirement: '10–25 Member Cross-Functional Team (CFT) led by a senior coordinator',
    validity: 'Valid for 3 Years with Annual Sustenance Reviews',
    steps: [
      {
        step: '01',
        title: 'Registration for GreenCo Rating',
        summary:
          'Units submit online registration via portal.greenco.in or send the official registration form via email to CII-Godrej GBC.',
        details: [
          'Minimum eligibility: 3 years in operation for existing units (2 years of operational data for new setups).',
          'CII-Godrej GBC issues formal confirmation validating official rating registration.',
        ],
      },
      {
        step: '02',
        title: '2-Day Advanced Training Program',
        summary:
          'CII-Godrej GBC conducts an intensive 2-day capacity-building workshop covering all GreenCo parameters and global case studies.',
        details: [
          'Aligns cross-functional plant teams on measurement templates and benchmarks.',
          'Jointly identifies baseline performance, quick wins, and long-term improvement gaps.',
        ],
      },
      {
        step: '03',
        title: 'Handholding Site Visits',
        summary:
          'CII engineers visit the facility to validate data adequacy under GreenCo guidelines and guide implementation.',
        details: [
          'Supports offline data structuring across energy, water, GHG, waste, and supply chain.',
          'Connects units with clean technology and service providers where needed.',
        ],
      },
      {
        step: '04',
        title: 'Final Site Visit & Assessment',
        summary:
          'Independent domain experts and CII representatives conduct an on-site audit to verify submitted evidence and operational performance.',
        details: [
          'Validates documented metrics against Version 3 parameter weightages.',
          'Documents standout initiatives alongside next-level engineering opportunities.',
        ],
      },
      {
        step: '05',
        title: 'Certification & Judges’ Panel Award',
        summary:
          'An independent Judges’ Panel reviews assessment findings and awards the GreenCo rating level (Bronze through Platinum+).',
        details: [
          'Official GreenCo Plaque & Certificate awarded; rating remains valid for 3 years.',
          'Organizations may display the GreenCo Rating logo per CII brand guidelines.',
        ],
      },
      {
        step: '06',
        title: 'Feedback Report & Sustenance Review',
        summary:
          'Rated facilities receive a detailed benchmarking Feedback Report and undergo annual sustenance reviews.',
        details: [
          'Includes current best practices, gap opportunities, and peer comparison.',
          'Annual physical sustenance review fee note: ₹30,000 + GST as applicable.',
        ],
      },
    ],
    trainingModules: [
      'GreenCo Rating Introduction & Methodology',
      'Energy Efficiency',
      'Water Conservation',
      'Renewable Energy',
      'GHG Mitigation',
      'Waste Management',
      'Material Conservation & Recyclability',
      'Green Supply Chain',
      'Product Stewardship',
      'Life Cycle Assessment (LCA)',
      'Ecofriendly Environment & Innovation',
    ],
  },
  benefits: {
    eyebrow: 'Enterprise Impact & Scorecard',
    title: 'Why Leading Facilities Adopt GreenCo',
    corporateBenefits: [
      'Provides multiple energy, environmental, and resource conservation benefits',
      'Builds world-class competitiveness and creates recurring cost-reduction opportunities',
      'Enhances corporate green brand equity and transparency among stakeholders',
      'Implements global life-cycle sustainability concepts and best practices',
      'Prepares facilities for stricter regulatory and export norms (such as CBAM)',
      'Drives cross-functional innovation and builds internal employee capability',
      'Enables peer benchmarking against top-performing rated Indian units',
      'Equips leadership with a structured long-term roadmap for green growth',
    ],
    newDisciplines: [
      'Green Vendor Management',
      'Sustainable Procurement, Logistics & Packaging',
      'Design for Environment',
      'End-of-Life Product Management',
      'Life Cycle Environmental Impact Assessment (LCA)',
      'Product Stewardship & Toxicity Reduction',
      'Green Building & Campus Biodiversity',
    ],
  },
  eligibleSectors: [
    'Agro-Based Industry',
    'Automobile & Auto Components',
    'Basic Drugs & Pharmaceuticals',
    'Breweries',
    'Cement & Cement Grinding',
    'Ceramics',
    'Chemical Manufacturing',
    'Coal-Fired Power Plants',
    'Dairy Processing',
    'Engineering & Manufacturing',
    'Fertilizers',
    'FMCG',
    'Food Processing',
    'Gems & Jewellery',
    'Indian Railway Stations',
    'Railway Workshops & Production Units',
    'Leather',
    'Mineral Processing',
    'Non-Ferrous Metals',
    'Oil & Gas / Petroleum',
    'Steel & Iron',
    'Textiles',
    'Tyre Manufacturing',
    'Airports & Aviation Campuses',
  ],
  statePrograms: {
    eyebrow: 'State Regulatory Collaborations',
    title: 'SPCB & CII-GreenCo Incentives & MoUs',
    rspcb: {
      name: 'RSPCB — CII GreenCo Program (Rajasthan)',
      summary:
        'A joint initiative of Rajasthan State Pollution Control Board (RSPCB) and CII promoting voluntary GreenCo adoption across Rajasthan industries with financial consent fee reductions and auto-renewal privileges.',
      incentivesTable: [
        { level: 'Certified', feeReduction: '—', consentExtension: 'Standard recognition' },
        { level: 'Bronze', feeReduction: '5%', consentExtension: '+1 Year with Auto-Renewal*' },
        { level: 'Silver', feeReduction: '10%', consentExtension: '+1 Year with Auto-Renewal*' },
        { level: 'Gold', feeReduction: '25%', consentExtension: '+1 Year with Auto-Renewal*' },
        { level: 'Platinum', feeReduction: '50%', consentExtension: '+1 Year with Auto-Renewal*' },
      ],
      extraPrivileges: [
        'Annual State-level Swarna Patra, Rajat Patra & Tamra Patra recognition for top 3 units in each category.',
        'Authorized use of GreenCo Rating Logo for product/service communications and promotional visibility on RSPCB & CII portals.',
      ],
      pdfs: [
        {
          label: 'Download RSPCB Enrollment Form (PDF)',
          href: 'https://greenco.in/pdf/Enrollment_form_for_GreenCo.pdf',
        },
        {
          label: 'Download RSPCB Program Document (July 2021 PDF)',
          href: 'https://greenco.in/pdf/Green_Rating_of_Industries-Joint_Initiative_of_RSPCB&CII-Program_Document-July2021.pdf',
        },
      ],
      footnote: '*Provided no non-compliance is reported within the consented period.',
    },
    kspcb: {
      name: 'KSPCB — CII GreenCo MoU (Karnataka)',
      signedDate: 'Signed December 11, 2020',
      summary:
        'Karnataka State Pollution Control Board (KSPCB) and CII signed a landmark MoU to promote voluntary adoption of GreenCo Rating across Karnataka industries—helping transform Karnataka into a low-carbon, resource-efficient industrial hub.',
      kspcbContact: {
        office: 'The Member Secretary, Karnataka State Pollution Control Board (KSPCB)',
        address: 'Parisara Bhavan, #49, Church St, Bengaluru, Karnataka – 560001',
        phone: '080 2558 9112',
        email: 'ms@kspcb.gov.in',
      },
      ciiContact: {
        office: 'Confederation of Indian Industry — CII-Sohrabji Godrej GBC',
        address: 'Survey No. 64, Kothaguda Post, Near Hitec City, Hyderabad – 500084',
        phone: '040 44185139 / +91-98852-54516',
        email: 'greenco.gbc@cii.in',
      },
    },
  },
};
