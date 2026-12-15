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
 * Primary navigation items aligned with the verified greenco.in sitemap.
 */
export const PRIMARY_NAV_ITEMS = [
  { label: 'Home', path: ROUTES.HOME },
  {
    label: 'About',
    path: ROUTES.ABOUT,
    description: 'Confederation of Indian Industry & CII-Godrej GBC overview.',
    children: [
      { label: 'About CII & GreenCo', path: ROUTES.ABOUT },
      { label: 'Careers & GreenCo Team', path: `${ROUTES.ABOUT}#careers` },
      { label: 'CII Official Portal', href: EXTERNAL_PORTALS.CII_HOME, external: true },
    ],
  },
  {
    label: 'Rating System',
    path: ROUTES.RATING,
    description: 'Life-cycle framework, certification workflow, and state MoUs.',
    children: [
      { label: 'Framework & 10 Parameters', path: ROUTES.RATING },
      { label: 'Certification Process', path: `${ROUTES.RATING}#process` },
      { label: 'Benefits & Scorecard', path: `${ROUTES.RATING}#scorecard` },
      { label: 'State Programs (RSPCB / KSPCB)', path: `${ROUTES.RATING}#programs` },
      {
        label: 'Apply for GreenCo Rating',
        href: EXTERNAL_PORTALS.PORTAL_LOGIN,
        external: true,
      },
    ],
  },
  {
    label: 'Rated Companies',
    path: ROUTES.COMPANIES,
    description: 'Certified enterprise directory and GreenCo Forums.',
    children: [
      { label: 'Rated Companies Directory', path: ROUTES.COMPANIES },
      { label: 'GreenCo Forums', path: `${ROUTES.COMPANIES}#forum` },
    ],
  },
  {
    label: 'Resources',
    path: ROUTES.RESOURCES,
    description: 'Reference guides, annual reports, case studies, and facilitators.',
    children: [
      { label: 'Reference Guides (v3)', path: ROUTES.RESOURCES },
      { label: 'Publications & Annual Reports', path: `${ROUTES.RESOURCES}#publications` },
      { label: 'GreenCo Case Studies', path: `${ROUTES.RESOURCES}#case-studies` },
      { label: 'GreenCo Facilitators', path: `${ROUTES.RESOURCES}#facilitators` },
      { label: 'GreenCo Videos & Media', path: `${ROUTES.RESOURCES}#videos` },
      {
        label: 'GreenCo E-Learning',
        href: EXTERNAL_PORTALS.ELEARNING,
        external: true,
      },
    ],
  },
  {
    label: 'Events',
    path: ROUTES.EVENTS,
    description: 'National summits, sustainability leagues, and best practice awards.',
    children: [
      { label: '2026 Events Calendar', path: ROUTES.EVENTS },
      { label: 'CII GreenCo Summit', href: EXTERNAL_PORTALS.GREENCO_SUMMIT, external: true },
      { label: 'Indian Green Champions League', href: EXTERNAL_PORTALS.IGCL, external: true },
      { label: 'Environmental Best Practices Award', href: EXTERNAL_PORTALS.ENV_AWARD, external: true },
      { label: 'Waste Management Summit', href: EXTERNAL_PORTALS.WASTE_SUMMIT, external: true },
    ],
  },
  { label: 'Contact', path: ROUTES.CONTACT },
];
