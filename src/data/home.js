import { EXTERNAL_PORTALS } from '@/constants/navigation';
import { ROUTES } from '@/constants/routes';

/**
 * Verified GreenCo homepage hero, live announcements, and footprint data
 * sourced from https://greenco.in/index.php and https://greenco.in/aboutgreencorating.php.
 */
export const HERO_DATA = {
  eyebrow: 'CII GreenCo Council • Measure • Improve • Transform',
  headline: 'Transforming Industry. Advancing Sustainability.',
  subheadline:
    'Making Indian industry greener, smarter and more competitive through CII–Godrej GBC advisory, decarbonization pathways, circularity coalitions, regional forums, and flagship green benchmarks.',
  primaryCta: {
    label: 'Apply for GreenCo Rating',
    href: EXTERNAL_PORTALS.PORTAL_LOGIN,
    external: true,
  },
  secondaryCta: {
    label: 'Request a Consultation',
    to: ROUTES.GET_INVOLVED_CONSULTATION,
  },
  video: {
    src: '/media/greenco-hero.mp4',
    poster: '/images/hero-sustainable-facility.jpg',
    title: 'CII GreenCo Sustainability Ecosystem Overview',
    href: `${ROUTES.RESOURCES}#videos`,
    reel: [
      {
        id: 'solar',
        src: '/media/greenco-hero.mp4',
        label: 'Renewable Solar Energy',
      },
      {
        id: 'industry',
        src: '/media/greenco-industry.mp4',
        label: 'Clean Industrial Facilities',
      },
      {
        id: 'wind',
        src: '/media/greenco-wind.mp4',
        label: 'Zero-Carbon Wind Power',
      },
      {
        id: 'forest',
        src: '/media/greenco-forest.mp4',
        label: 'Green Ecology & Biodiversity',
      },
    ],
  },
  announcements: [
    {
      id: 'summit-2026',
      tag: 'Flagship Event',
      title: 'CII GreenCo Summit 2026',
      subtitle: 'International Conference & Exhibition • Bharat Mandapam, New Delhi',
      date: '18–19 June 2026',
      href: 'https://greenco.in/grncosummit/',
      external: true,
    },
    {
      id: 'igcl-2026',
      tag: 'Sustainability Quiz',
      title: 'CII Indian Green Champions League 2026',
      subtitle: 'National Online Quiz on Environmental Sustainability',
      date: '23 Apr – 23 May 2026',
      href: 'https://greenco.in/indexigclv3.php',
      external: true,
    },
    {
      id: 'env-award-2026',
      tag: 'Awards & Summit',
      title: 'CII National Award for Environmental Best Practices 2026',
      subtitle: '& Waste Management Summit • Hotel Feathers, Chennai',
      date: '8–9 October 2026',
      href: ROUTES.EVENTS,
      external: false,
    },
  ],
};

export const HERO_OVERLAY_CARDS = {
  centerScore: {
    eyebrow: 'National Ecosystem',
    value: '1,500+',
    unit: 'Engaged Units',
    sublabel: '1,500+ Companies Advancing GreenCo',
  },
  footprintBars: [
    { label: 'Engaged Units', value: '1,500+', barWidth: '94%', tone: 'bg-emerald-400' },
    { label: 'Rated Leaders', value: '1,000+', barWidth: '82%', tone: 'bg-emerald-400' },
    { label: 'SMEs Engaged', value: '150', barWidth: '58%', tone: 'bg-amber-300' },
    { label: 'Certified SMEs', value: '120', barWidth: '50%', tone: 'bg-emerald-300' },
    { label: 'Railway Units', value: '102', barWidth: '46%', tone: 'bg-lime-300' },
    { label: 'City Forums', value: '12', barWidth: '34%', tone: 'bg-teal-300' },
  ],
  certifications: {
    title: 'Transformation Focus',
    status: '3 Core Pathways Active',
    items: ['Zero Waste to Landfill', 'Water Neutrality', 'Net Zero Operational Carbon'],
  },
  benchmarkBadge: {
    label: 'CII-GreenCo Standard',
    value: 'Platinum+',
    subtitle: 'Flagship Life-Cycle Benchmark • Bronze to Platinum+',
  },
  savingsCallout: {
    label: 'Monetary Savings',
    value: '₹5,136 Cr',
    highlight: '20.4 GWp RE',
  },
  missionMini: {
    label: 'CII-Godrej GBC',
    value: 'Hyderabad CoE',
  },
};

export const HERO_FOOTPRINT_METRICS = [
  {
    value: 1500,
    suffix: '+',
    label: 'Companies Working on GreenCo',
    helper: 'Manufacturing & service units',
  },
  {
    value: 1000,
    suffix: '+',
    label: 'GreenCo Rated Companies',
    helper: 'Verified life-cycle assessments',
  },
  {
    value: 102,
    suffix: '',
    label: 'Indian Railway Units',
    helper: 'Workshops, depots & stations',
  },
  {
    value: 5136,
    prefix: '₹',
    suffix: ' Cr',
    label: 'Savings Achieved',
    helper: 'Verified resource & cost gains',
  },
];

/**
 * About CII GreenCo institutional narrative, pillars, and ecosystem metrics from greenco.in.
 */
export const ABOUT_GREENCO_DATA = {
  eyebrow: 'Discover CII GreenCo',
  title: 'Advancing India’s Industrial Green Transition.',
  description:
    'Steered by CII–Sohrabji Godrej Green Business Centre (Hyderabad), GreenCo unites manufacturing leaders, service enterprises, policymakers, and domain specialists beyond regulatory compliance—driving life-cycle resource efficiency, net-zero carbon pathways, and circular growth.',
  pillars: [
    {
      key: 'purpose',
      label: 'Purpose',
      text: 'Make India one of the Global Leaders in Green Businesses.',
    },
    {
      key: 'vision',
      label: 'Vision',
      text: 'Position Indian industry as a global benchmark for ecological stewardship, circular growth, and climate competitiveness.',
    },
    {
      key: 'mission',
      label: 'Mission',
      text: 'Help Indian industry achieve substantial, measurable environmental performance—conserving both natural resources and financial capital.',
    },
    {
      key: 'strategy',
      label: 'Strategy',
      points: [
        'Build a nationwide industrial green movement spanning SMEs, large enterprises, railways, and PSUs.',
        'Accelerate decarbonization, technical advisory, green supply chains, and regional city forums.',
        'Champion voluntary life-cycle leadership and clean technology adoption across sectors.',
      ],
    },
  ],
  image: {
    src: '/images/hero-sustainable-facility.jpg',
    alt: 'Aerial view of CII-GreenCo benchmark green manufacturing and renewable energy facility',
  },
  showcaseVisuals: [
    {
      src: '/images/industry-collaboration-walkthrough.jpg',
      alt: 'Indian sustainability engineers inspecting clean-tech plant telemetry along factory walkway',
      caption: 'Shop-Floor Advisory & Audits',
    },
    {
      src: '/images/ecological-forest-canopy.jpg',
      alt: 'Protected native green canopy surrounding sustainable industrial operations',
      caption: 'Ecology & Biodiversity',
    },
  ],
  adoptionGrid: [
    { value: 1500, suffix: '+', label: 'Enterprises Engaged Across India' },
    { value: 1000, suffix: '+', label: 'Certified GreenCo Campuses' },
    { value: 102, suffix: '', label: 'Indian Railway Units Transformed' },
    { value: 12, suffix: '', label: 'City-Level GreenCo Forums' },
    { value: 16, suffix: '', label: 'Participating Firms Per Chapter' },
    { value: 5136, prefix: '₹', suffix: ' Cr', label: 'Cumulative Resource Savings' },
    { value: 150, suffix: '', label: 'MSMEs in Sustainability Transition' },
    { value: 120, suffix: '', label: 'MSMEs Achieving Green Benchmarks' },
    { value: 35, prefix: '₹', suffix: 'M / yr', label: 'Annual Cost Savings for MSMEs' },
  ],
};

/**
 * Nine core sustainability domains driving whole-enterprise ecological excellence
 * alongside the flagship voluntary 1,000-point benchmark.
 */
export const RATING_FRAMEWORK_DATA = {
  eyebrow: 'Core Sustainability Scope',
  title: 'Nine Ecological Domains Guiding Industry.',
  description:
    'GreenCo empowers factories, infrastructure networks, and service campuses to measure and transform performance across nine life-cycle areas—anchored by a voluntary 1,000-point benchmark framework over a 6-month cycle.',
  levels: [
    { tier: 'Platinum+', note: 'Highest distinction for industry leaders' },
    { tier: 'Platinum', note: 'Benchmark holistic performance' },
    { tier: 'Gold', note: 'Advanced resource & GHG efficiency' },
    { tier: 'Silver', note: 'Strong system & life-cycle maturity' },
    { tier: 'Bronze / Certified', note: 'Foundational green transition' },
  ],
  parameters: [
    {
      name: 'Energy Management',
      points: 175,
      focus: 'Energy efficiency benchmarks, specific energy reduction, and renewable energy mix.',
    },
    {
      name: 'GHG Management',
      points: 150,
      focus: 'Scope 1 & 2 greenhouse gas inventory, reduction roadmaps, and decarbonization.',
    },
    {
      name: 'Water Management',
      points: 125,
      focus:
        'Specific water reduction, zero liquid discharge, rainwater harvesting, and water positivity.',
    },
    {
      name: 'Material Resource Management',
      points: 125,
      focus: 'Raw material conservation, circular economy integration, and waste diversion.',
    },
    {
      name: 'Product Stewardship & Life Cycle',
      points: 125,
      focus: 'Life Cycle Assessment (LCA), eco-design, packaging optimization, and recyclability.',
    },
    {
      name: 'Green Supply Chain',
      points: 100,
      focus: 'Supplier sustainability evaluation, green procurement, and scope-wide engagement.',
    },
    {
      name: 'Green Built Environment & Ecology',
      points: 100,
      focus: 'Site ecology, green buildings, biodiversity conservation, and zero-waste campus.',
    },
    {
      name: 'Management System',
      points: 75,
      focus:
        'Environmental governance, policy accountability, monitoring, and continuous improvement.',
    },
    {
      name: 'Innovation for Environment',
      points: 50,
      focus: 'Breakthrough process innovations, clean technologies, and sectoral leadership.',
    },
  ],
};

/**
 * Verified National Footprint environmental scorecard metrics from index.php lines 791–836.
 */
export const NATIONAL_SCORECARD_DATA = {
  eyebrow: 'GreenCo at a Glance',
  title: 'Our National Environmental Footprint.',
  description:
    'Verified cumulative ecological and monetary gains delivered across rated Indian manufacturing units, railways, and service campuses.',
  highlightMetric: {
    value: '₹5,136 Crores',
    label: 'Cumulative Monetary Savings',
    sublabel:
      'Realized alongside 20.4 GWp Renewable Energy Addition & 5.7 Million MT CO₂ eq. GHG Reduction',
  },
  metrics: [
    {
      id: 'ghg',
      domain: 'climate',
      label: 'GHG Reductions',
      value: 5.7,
      decimals: 1,
      unit: 'Million MT CO₂ eq.',
    },
    {
      id: 'electricity',
      domain: 'energy',
      label: 'Electricity Savings',
      value: 604,
      decimals: 0,
      unit: 'Million Units',
    },
    {
      id: 're',
      domain: 'energy',
      label: 'RE Addition',
      value: 20.4,
      decimals: 1,
      unit: 'GWp Installed',
    },
    {
      id: 'thermal',
      domain: 'energy',
      label: 'Thermal Savings',
      value: 362,
      decimals: 0,
      unit: 'Million ToE',
    },
    {
      id: 'waste-reduction',
      domain: 'circularity',
      label: 'Waste Reduction',
      value: 0.1,
      decimals: 1,
      unit: 'Million MT',
    },
    {
      id: 'waste-diverted',
      domain: 'circularity',
      label: 'Waste Diverted',
      value: 0.25,
      decimals: 2,
      unit: 'Million MT',
    },
    {
      id: 'water',
      domain: 'water',
      label: 'Water Conservation',
      value: 194,
      decimals: 0,
      unit: 'Million kL',
    },
    {
      id: 'resource',
      domain: 'circularity',
      label: 'Resource Conservation',
      value: 22,
      decimals: 0,
      unit: 'Million MT',
    },
  ],
  programs: [
    {
      label: 'RSPCB CII GreenCo Program',
      to: `${ROUTES.RATING}#programs`,
      summary: 'Joint Rajasthan State Pollution Control Board & CII initiative',
    },
    {
      label: 'KSPCB CII-GreenCo MoU',
      to: `${ROUTES.RATING}#programs`,
      summary: 'Karnataka State Pollution Control Board green industry partnership',
    },
  ],
  chapters: [
    {
      id: 'climate',
      code: '01',
      title: 'Climate & Decarbonization',
      tagline: 'Measurable facility-level emissions abatement across Indian industry.',
      headlineMetric: {
        value: '5.7',
        unit: 'Million MT CO₂ eq.',
        label: 'Cumulative GHG Reductions',
      },
      supporting: [
        { label: 'Financial Value Unlocked', value: '₹5,136 Cr' },
        { label: 'Rated Campus Network', value: '1,000+ Units' },
      ],
      accentHex: '#15803D',
    },
    {
      id: 'energy',
      code: '02',
      title: 'Clean Power & Thermal',
      tagline: 'Scaling industrial renewable transition alongside specific energy savings.',
      headlineMetric: { value: '20.4', unit: 'GWp Installed', label: 'Renewable Energy Addition' },
      supporting: [
        { label: 'Electricity Savings', value: '604 Million Units' },
        { label: 'Thermal Savings', value: '362 Million ToE' },
      ],
      accentHex: '#B45309',
    },
    {
      id: 'water',
      code: '03',
      title: 'Water Stewardship',
      tagline: 'Closed-loop campus recovery, zero liquid discharge, and rainwater positive sites.',
      headlineMetric: { value: '194', unit: 'Million kL', label: 'Freshwater Conservation' },
      supporting: [
        { label: 'Dedicated Standard', value: 'Water Neutrality' },
        { label: 'State SPCB Alliances', value: 'RSPCB & KSPCB' },
      ],
      accentHex: '#0F766E',
    },
    {
      id: 'circularity',
      code: '04',
      title: 'Material Circularity',
      tagline: 'Diverting industrial waste from landfills into closed manufacturing loops.',
      headlineMetric: { value: '22', unit: 'Million MT', label: 'Natural Resource Conservation' },
      supporting: [
        { label: 'Waste Diverted', value: '0.25 Million MT' },
        { label: 'Waste Reduction', value: '0.1 Million MT' },
      ],
      accentHex: '#4D7C0F',
    },
  ],
};

/**
 * Verified specialized certifications & technical services from index.php lines 682–785.
 */
export const CERTIFICATIONS_AND_SERVICES_DATA = {
  certificationsEyebrow: 'Focused Transformation Pathways',
  certificationsTitle: 'Circularity, Water Positivity & Operational Net Zero.',
  certifications: [
    {
      tier: 'Zero Waste',
      title: 'Zero Waste to Landfill & Material Circularity',
      description:
        'Independent verification and advisory enabling industrial sites to achieve near-total landfill diversion through closed-loop recovery and reuse.',
      to: ROUTES.SOLUTIONS_WATER_WASTE,
      image: '/images/clean-industrial-plant.jpg',
    },
    {
      tier: 'Water Stewardship',
      title: 'Water Neutrality & Smart Watershed Practice',
      description:
        'Validates watershed stewardship, closed-loop recycling, zero liquid discharge (ZLD), and water-positive operations across industrial campuses.',
      to: ROUTES.SOLUTIONS_WATER_WASTE,
      image: '/images/ecological-forest-canopy.jpg',
    },
    {
      tier: 'Decarbonization',
      title: 'Operational Net Zero & Clean Power Transition',
      description:
        'Accelerates verified deep decarbonization across Scope 1 and Scope 2 operational emissions and industrial renewable power integration.',
      to: ROUTES.SOLUTIONS_NET_ZERO,
      image: '/images/zero-carbon-wind.jpg',
    },
  ],
  servicesEyebrow: 'Advisory & Technical Services',
  servicesTitle: 'Expert Sustainability Practice.',
  servicesDescription:
    'Alongside facility-level ratings, CII-Godrej GBC partners directly with organizations to operationalize net-zero and regulatory readiness.',
  services: [
    {
      code: '01',
      title: 'Life Cycle Assessment (LCA)',
      summary:
        'Cradle-to-gate and cradle-to-grave environmental footprint quantification aligned with ISO standards.',
    },
    {
      code: '02',
      title: 'Net Zero Roadmap',
      summary:
        'Long-term Science Based Targets and multi-horizon decarbonization engineering pathways.',
    },
    {
      code: '03',
      title: 'Green Strategy and Roadmap',
      summary: 'Corporate-wide resource efficiency blueprints and capital allocation frameworks.',
    },
    {
      code: '04',
      title: 'Carbon Border Adjustment Mechanism (CBAM)',
      summary:
        'Export compliance readiness, embedded emissions accounting, and reporting methodologies.',
    },
    {
      code: '05',
      title: 'GHG Inventorization',
      summary:
        'Comprehensive Scope 1, 2, and 3 corporate greenhouse gas baseline auditing and verification.',
    },
    {
      code: '06',
      title: 'Climate Risk Assessment',
      summary:
        'Physical and transition climate risk modeling across manufacturing plants and supply chains.',
    },
  ],
};

export const INDUSTRY_LEADERS_META = {
  eyebrow: 'Sectoral Transformation Stories',
  title: 'Industry Pioneers Advancing Sustainability.',
  description:
    'Manufacturing plants, engineering centers, and industrial campuses collaborating with CII-GreenCo across automotive, steel, energy, pharmaceuticals, and paperboards.',
  walkthroughVisual: {
    src: '/images/industry-collaboration-walkthrough.jpg',
    alt: 'Sustainability engineers and executives inspecting plant clean-tech performance telemetry',
    tag: 'Shop-Floor Benchmarking',
    caption: 'Cross-Industry Replication Across 1,000+ Campuses',
  },
};

/**
 * Recent GreenCo Rated Companies verified from https://greenco.in/index.php
 * (public/images/rated/1.jpg through 9.jpg).
 */
export const RECENT_RATED_COMPANIES = [
  {
    id: 1,
    company: 'Honda Motorcycle & Scooter India Pvt Ltd',
    location: 'Tapukara, Rajasthan',
    sector: 'Automotive',
    tier: 'Platinum+',
    image: '/images/rated/1.jpg',
    website: 'https://www.honda2wheelersindia.com/',
  },
  {
    id: 2,
    company: 'ITC Bhadrachalam',
    location: 'Telangana',
    sector: 'Paperboards & Packaging',
    tier: 'Platinum+',
    image: '/images/rated/2.jpg',
    website: 'https://www.itcpspd.com/',
  },
  {
    id: 3,
    company: 'Godrej & Boyce Appliance Division',
    location: 'Shirwal, Maharashtra',
    sector: 'Appliances & Manufacturing',
    tier: 'Platinum+',
    image: '/images/rated/3.jpg',
    website: 'https://www.godrejandboyce.com/',
  },
  {
    id: 4,
    company: 'Cummins Technology India Pvt Ltd (CTCI)',
    location: 'Pune, Maharashtra',
    sector: 'Engineering & Technology',
    tier: 'Platinum',
    image: '/images/rated/4.jpg',
    website: 'https://www.cummins.com/en/in/global-presence/india',
  },
  {
    id: 5,
    company: 'JSW Steel Limited',
    location: 'Vijayanagar Works, Karnataka',
    sector: 'Iron & Steel',
    tier: 'Platinum',
    image: '/images/rated/5.jpg',
    website: 'https://www.jswsteel.in/',
  },
  {
    id: 6,
    company: 'Indian Oil Corporation Ltd — Indane LPG Plant',
    location: 'Vizag, Andhra Pradesh',
    sector: 'Energy & LPG Bottling',
    tier: 'Platinum',
    image: '/images/rated/6.jpg',
    website: 'https://www.iocl.com/',
  },
  {
    id: 7,
    company: 'IOCL Indane LPG Bottling Plant',
    location: 'Vijayawada, Andhra Pradesh',
    sector: 'Energy & LPG Bottling',
    tier: 'Gold',
    image: '/images/rated/7.jpg',
    website: 'https://www.iocl.com/',
  },
  {
    id: 8,
    company: 'Natco Pharma Limited — Chemical Division',
    location: 'Mekaguda Unit, Telangana',
    sector: 'Pharmaceuticals',
    tier: 'Gold',
    image: '/images/rated/8.jpg',
    website: 'https://www.natcopharma.co.in/',
  },
  {
    id: 9,
    company: 'Bharat Heavy Electricals Limited (BHEL HPEP)',
    location: 'Hyderabad, Telangana',
    sector: 'Heavy Electricals',
    tier: 'Silver',
    image: '/images/rated/9.jpg',
    website: 'https://www.bhel.com/',
  },
];

export const COLLECTIVE_ACTION_DATA = {
  eyebrow: 'Collective Action',
  title: 'Coalitions, Forums & National Initiatives.',
  description:
    'Guided by the CII GreenCo Council umbrella, Indian enterprises collaborate across supply chains, city chapters, and state regulatory programmes.',
  items: [
    {
      code: '01',
      tag: 'Scope 3 Value Chain',
      title: 'Auto Supply Chain Coalition',
      summary:
        'Unifying OEMs and Tier 1–3 automotive component suppliers under a common ESG framework and Scope 3 decarbonisation platform.',
      to: ROUTES.INITIATIVES_AUTO_COALITION,
      ctaLabel: 'Explore Coalition',
    },
    {
      code: '02',
      tag: '22 MMT Conserved',
      title: 'Materials Circularity & Zero Waste',
      summary:
        'Structured CII GreenCo Circularity Guidelines and Zero Waste to Landfill verification shifting factories to closed-loop recovery.',
      to: ROUTES.INITIATIVES_CIRCULARITY,
      ctaLabel: 'View Circularity',
    },
    {
      code: '03',
      tag: '12 City Chapters',
      title: 'GreenCo Regional Forums',
      summary:
        'Triannual host-plant walkthroughs connecting 16+ companies per chapter to replicate proven energy, water, and cost savings.',
      to: ROUTES.INITIATIVES_FORUMS,
      ctaLabel: 'Join Regional Forum',
    },
    {
      code: '04',
      tag: 'State MoUs & MSMEs',
      title: 'MSME & Sector Programmes',
      summary:
        'GreenCo Lite for SMEs, 102+ Indian Railway units, RSPCB Rajasthan consent fee rebates (up to 50%), and the KSPCB Karnataka MoU.',
      to: ROUTES.INITIATIVES_MSME,
      ctaLabel: 'View Programmes',
    },
  ],
};

export const HOME_RESOURCES_LINKS = [
  {
    label: 'Reports & Guidelines (v3)',
    description: 'Guidelines for Manufacturing, Reference Guides & Annual Reports.',
    to: ROUTES.KNOWLEDGE_REPORTS,
  },
  {
    label: 'Case Studies & Toolkits',
    description: '128 verified plant journeys across cement, aviation, FMCG & IT.',
    to: ROUTES.KNOWLEDGE_CASE_STUDIES,
  },
  {
    label: 'Blogs & Expert Articles',
    description: 'Net Zero milestones, chapter newsletters & sectoral briefings.',
    to: ROUTES.KNOWLEDGE_BLOGS,
  },
  {
    label: 'Videos & Media Coverage',
    description: 'Official CII-GreenCo films and national press coverage archive.',
    to: ROUTES.KNOWLEDGE_VIDEOS,
  },
  {
    label: 'GreenCo E-Learning Portal',
    description: 'Online sustainability & rating training modules by CII.',
    href: EXTERNAL_PORTALS.ELEARNING,
    external: true,
  },
];
