import ratedCompaniesDirectory from './generated/ratedCompaniesDirectory.json';

/**
 * Verified GreenCo Rated Companies Directory (1,201 facilities sourced from
 * https://greenco.in/ratedcomp.php) and GreenCo Regional Forums overview from
 * https://greenco.in/greencoforum.php.
 */
export const RATED_COMPANIES_DIRECTORY = ratedCompaniesDirectory;

export const COMPANIES_PAGE_DATA = {
  eyebrow: 'Rated Enterprises & Regional Forums',
  title: 'GreenCo Rated Companies Directory',
  description:
    'Search over 1,201 certified manufacturing plants, Indian Railways production units, airports, and service campuses verified under CII-GreenCo standards.',
  forums: {
    eyebrow: 'Peer Collaboration Platforms',
    title: 'GreenCo Regional Forums',
    description:
      'Catalysts for the GreenCo movement across India’s industrial corridors—enabling enterprises to learn directly from peer plants and adopt green technologies.',
    paragraphs: [
      'GreenCo Forums create a collaborative regional platform for rated and aspiring industries to share real-world project outcomes through one-to-one interactions, technical presentations, and guided plant walkthroughs.',
      'Each GreenCo Forum convenes on a triannual basis hosted at a GreenCo-rated facility, allowing participating delegates to inspect shop-floor resource efficiency initiatives firsthand and connect with accredited green solution providers.',
    ],
    stats: [
      { value: '12', label: 'Active Regional Forums' },
      { value: '16+', label: 'Core Companies per Forum' },
      { value: 'Triannual', label: 'Hosted Facility Walkthroughs' },
    ],
    contactLead: {
      name: 'A Sowjanya',
      role: 'GreenCo Forums Coordinator — CII-Godrej GBC',
      email: 'a.sowjanya@cii.in',
      phone: '+91-98852-54516',
    },
  },
};
