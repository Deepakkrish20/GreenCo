import { ROUTES } from './routes';

/**
 * External official CII GreenCo portals preserved from the existing website.
 */
export const EXTERNAL_PORTALS = {
  PORTAL_LOGIN: 'https://portal.greenco.in/',
  ELEARNING: 'https://ciielearn.in/',
  ENV_AWARD: 'https://envaward.greenco.in/ciienv/envaward.php',
  CII_HOME: 'https://www.cii.in/',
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
      { label: 'Careers at CII-GBC', path: `${ROUTES.ABOUT}#careers` },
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
      { label: 'Publications & Case Studies', path: `${ROUTES.RESOURCES}#publications` },
      { label: 'GreenCo Facilitators', path: `${ROUTES.RESOURCES}#facilitators` },
      {
        label: 'GreenCo E-Learning',
        href: EXTERNAL_PORTALS.ELEARNING,
        external: true,
      },
    ],
  },
  { label: 'Events', path: ROUTES.EVENTS },
  { label: 'Contact', path: ROUTES.CONTACT },
];
