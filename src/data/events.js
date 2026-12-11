import { EXTERNAL_PORTALS } from '@/constants/navigation';

/**
 * Verified 2026 CII-GreenCo national summits, leagues, environmental awards,
 * training portals, and triannual regional forums.
 */
export const EVENTS_PAGE_DATA = {
  eyebrow: 'Events, Summits & Recognition Platforms',
  title: '2026 National GreenCo Calendar.',
  description:
    'Flagship sustainability summits, national environmental award platforms, online leagues, and executive capability-building programs convened across India.',
  flagshipEvents: [
    {
      id: 'igcl-2026',
      month: 'APR — MAY',
      day: '23—23',
      year: '2026',
      tag: 'Sustainability Quiz',
      title: 'CII Indian Green Champions League (IGCL) 2026',
      venue: 'National Online Sustainability League • Pan-India Participation',
      dateRange: '23 Apr – 23 May 2026',
      description:
        'National team quiz & sustainability awareness competition mobilizing engineers, plant teams, and sustainability champions across manufacturing and service enterprises.',
      primaryHref: EXTERNAL_PORTALS.IGCL,
      primaryLabel: 'Visit IGCL Portal',
      external: true,
    },
    {
      id: 'summit-2026',
      month: 'JUNE',
      day: '18—19',
      year: '2026',
      tag: 'Flagship Event',
      isFlagship: true,
      title: 'CII GreenCo Summit 2026',
      venue: 'Bharat Mandapam, New Delhi • International Conference & Exhibition',
      dateRange: '18–19 June 2026',
      description:
        'India’s premier annual gathering on industrial ecological competitiveness—featuring GreenCo Rating Awards, CXO plenaries, Net Zero tracks, and clean technology exhibitions.',
      primaryHref: EXTERNAL_PORTALS.GREENCO_SUMMIT,
      primaryLabel: 'Visit Summit Microsite',
      external: true,
    },
    {
      id: 'env-award-2026',
      month: 'OCTOBER',
      day: '08—09',
      year: '2026',
      tag: 'Awards & Summit',
      title: 'CII National Award for Environmental Best Practices 2026 & Waste Management Summit',
      venue: 'Hotel Feathers, Chennai',
      dateRange: '8–9 October 2026',
      description:
        'Recognizing breakthrough industrial case studies in pollution abatement, circular economy, Zero Waste to Landfill, and sustainable waste management.',
      primaryHref: EXTERNAL_PORTALS.ENV_AWARD,
      primaryLabel: 'Environmental Award Portal',
      secondaryHref: EXTERNAL_PORTALS.WASTE_SUMMIT,
      secondaryLabel: 'Waste Summit Microsite',
      external: true,
    },
  ],
  ongoingPrograms: [
    {
      title: 'CII GreenCo E-Learning & Online Certification',
      frequency: 'Year-Round Self-Paced & Cohort Modules',
      description:
        'Structured online training modules on Energy Efficiency, Water Conservation, LCA, Scope 1–3 GHG accounting, and GreenCo v3 parameters.',
      href: EXTERNAL_PORTALS.ELEARNING,
      ctaLabel: 'Open CII E-Learning Portal',
      external: true,
    },
    {
      title: 'CII Certified GreenCo Facilitator Development Workshop',
      frequency: 'Annual Accreditation Cohort',
      description:
        'Capacity-building workshop and qualifying examination for environmental consultants and sustainability professionals seeking 3-year CII Facilitator accreditation.',
      to: '/resources#facilitators',
      ctaLabel: 'View Facilitator Criteria',
      external: false,
    },
    {
      title: 'Triannual GreenCo Regional Forums',
      frequency: '12 City Chapters • Every 4 Months',
      description:
        'Host-plant learning walkthroughs where member enterprises share implemented conservation projects and green supply-chain innovations.',
      to: '/companies#forum',
      ctaLabel: 'Explore GreenCo Forums',
      external: false,
    },
  ],
  eventLead: {
    name: 'DPV Suresh',
    role: 'Senior Manager — GreenCo E-Learning & Events, CII-Godrej GBC',
    email: 'suresh.dpv@cii.in',
    phone: '+91-9963883976',
  },
};
