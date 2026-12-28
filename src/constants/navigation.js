import { ROUTES } from './routes';

/**
 * External official CII GreenCo portals preserved from the existing website.
 */
export const EXTERNAL_PORTALS = {
  PORTAL_LOGIN: 'https://green-co.cubegtp.com',
  ELEARNING: 'https://ciielearn.in/',
  ENV_AWARD: 'https://envaward.greenco.in/ciienv/envaward.php',
  CII_HOME: 'https://www.cii.in/',
  GREENCO_HOME: 'https://greenco.in/',
  GREENCO_SUMMIT: 'https://greenco.in/grncosummit/',
  IGCL: 'https://greenco.in/indexigclv3.php',
  WASTE_SUMMIT: 'https://greenco.in/wasteindex.php',
  RATED_COMPANIES_LIVE: 'https://greenco.in/ratedcomp.php',
  RSPCB_PROGRAM: 'https://greenco.in/rspcbgreenco.php',
  KSPCB_MOU: 'https://greenco.in/moukspcb.php',
};

/**
 * Primary navigation items matching the 8 approved GreenCo navbar labels
 * and verified dropdown sub-pages.
 */
export const PRIMARY_NAV_ITEMS = [
  { label: 'HOME', path: ROUTES.HOME },
  {
    label: 'ABOUT US',
    path: ROUTES.ABOUT,
    description: 'Confederation of Indian Industry & CII-Godrej GBC overview.',
    children: [
      { label: 'Council overview & purpose', path: ROUTES.ABOUT_COUNCIL },
      { label: 'Vision, mission & journey', path: ROUTES.ABOUT_VISION_MISSION },
      { label: 'Leadership & governance', path: ROUTES.ABOUT_LEADERSHIP },
      { label: 'CII Green Business Centre', path: ROUTES.ABOUT_CII_GBC },
    ],
  },
  {
    label: 'GREENCO RATING',
    path: ROUTES.RATING,
    description: 'Life-cycle framework, criteria, rating levels, and registration.',
    children: [
      { label: 'Framework & criteria', path: ROUTES.RATING_FRAMEWORK },
      { label: 'Rating levels & benefits', path: ROUTES.RATING_LEVELS },
      { label: 'Process, eligibility & FAQs', path: ROUTES.RATING_PROCESS },
      { label: 'GreenCo Lite', path: ROUTES.RATING_LITE },
      { label: 'Apply / register', href: EXTERNAL_PORTALS.PORTAL_LOGIN, external: true },
    ],
  },
  {
    label: 'SOLUTIONS & SERVICES',
    path: `${ROUTES.RATING}#certifications`,
    description: 'Targeted certifications, technical advisory, and implementation.',
    children: [
      { label: 'Sustainability strategy', path: ROUTES.SOLUTIONS_STRATEGY },
      { label: 'Net zero & decarbonisation', path: ROUTES.SOLUTIONS_NET_ZERO },
      { label: 'Water, waste & circularity', path: ROUTES.SOLUTIONS_WATER_WASTE },
      { label: 'LCA, carbon & supply chain', path: ROUTES.SOLUTIONS_LCA_CARBON },
      { label: 'Training & implementation', path: ROUTES.SOLUTIONS_TRAINING },
    ],
  },
  {
    label: 'INDUSTRY IMPACT',
    path: ROUTES.COMPANIES,
    description: 'National impact metrics, rated directory, and sector reports.',
    children: [
      { label: 'Impact dashboard', path: ROUTES.IMPACT_DASHBOARD },
      { label: 'Rated company directory', path: ROUTES.IMPACT_DIRECTORY },
      { label: 'Sector-wise impact', path: ROUTES.IMPACT_SECTOR_WISE },
      { label: 'Success stories & annual reports', path: ROUTES.IMPACT_SUCCESS_STORIES },
    ],
  },
  {
    label: 'INITIATIVES',
    path: ROUTES.INITIATIVES_FORUMS,
    description: 'Industry coalitions, materials circularity, regional forums, and MSME programs.',
    children: [
      { label: 'Auto supply chain coalition', path: ROUTES.INITIATIVES_AUTO_COALITION },
      { label: 'Materials circularity', path: ROUTES.INITIATIVES_CIRCULARITY },
      { label: 'GreenCo Forums', path: ROUTES.INITIATIVES_FORUMS },
      { label: 'MSME & sector programmes', path: ROUTES.INITIATIVES_MSME },
    ],
  },
  {
    label: 'KNOWLEDGE CENTRE',
    path: ROUTES.RESOURCES,
    description: 'Reports, guidelines, toolkits, articles, and video coverage.',
    children: [
      { label: 'Reports & guidelines', path: ROUTES.KNOWLEDGE_REPORTS },
      { label: 'Case studies & toolkits', path: ROUTES.KNOWLEDGE_CASE_STUDIES },
      { label: 'Blogs and Expert articles', path: ROUTES.KNOWLEDGE_BLOGS },
      { label: 'Videos & media coverage', path: ROUTES.KNOWLEDGE_VIDEOS },
    ],
  },
  {
    label: 'EVENTS & ENGAGEMENT',
    path: ROUTES.EVENTS,
    alignRight: true,
    description: 'National summits, workshops, webinars, and training calendars.',
    children: [
      { label: 'Summits & awards', path: ROUTES.EVENTS_SUMMITS },
      { label: 'Workshops & webinars', path: ROUTES.EVENTS_WORKSHOPS },
      { label: 'Training calendar', path: ROUTES.EVENTS_TRAINING },
      { label: 'Past event highlights', path: ROUTES.EVENTS_HIGHLIGHTS },
    ],
  },
  {
    label: 'GET INVOLVED',
    path: ROUTES.CONTACT,
    alignRight: true,
    description: 'Apply for rating, request technical advisory, or partner with CII-GreenCo.',
    children: [
      { label: 'Apply for a rating', href: EXTERNAL_PORTALS.PORTAL_LOGIN, external: true },
      { label: 'Request consultation', path: ROUTES.GET_INVOLVED_CONSULTATION },
      { label: 'Partner / participate', path: ROUTES.GET_INVOLVED_PARTNER },
      { label: 'Contact the GreenCo team', path: ROUTES.GET_INVOLVED_CONTACT },
    ],
  },
];
