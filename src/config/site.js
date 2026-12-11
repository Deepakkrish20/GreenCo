import { env } from './env';

/**
 * Site-level metadata, verified CII-Godrej GBC contacts, and official social handles
 * preserved from https://greenco.in/.
 */
export const siteConfig = {
  name: env.appName,
  fullName: 'CII GreenCo Rating System',
  description:
    'Holistic environmental sustainability rating framework for manufacturing and service enterprises by CII-Godrej Green Business Centre.',
  url: env.appUrl,
  organization: 'Confederation of Indian Industry (CII)',
  address: 'CII-Sohrabji Godrej Green Business Centre, Hyderabad',
  socialLinks: [
    {
      label: 'Facebook',
      href: 'https://www.facebook.com/www.greenco.in',
    },
    {
      label: 'X (Twitter)',
      href: 'https://x.com/CII_GreenCo',
    },
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/company/cii---greenco-rating-green-company-rating-sytem-/',
    },
  ],
  contacts: [
    {
      area: 'GreenCo Marketing',
      name: 'Madanmohan Reddy N',
      role: 'Senior Counsellor',
      email: 'madan.reddy@cii.in',
      phone: '+91-9963551344',
    },
    {
      area: 'GreenCo Forums',
      name: 'A Sowjanya',
      role: 'CII-Sohrabji Godrej GBC',
      email: 'a.sowjanya@cii.in',
      phone: '+91-98852-54516',
    },
    {
      area: 'GreenCo Projects & Services',
      name: 'Shiny Samuel',
      role: 'Senior Counsellor',
      email: 'shiny.samuel@cii.in',
      phone: '+91-73065-65122',
    },
    {
      area: 'GreenCo E-Learning & Events',
      name: 'DPV Suresh',
      role: 'Senior Manager',
      email: 'suresh.dpv@cii.in',
      phone: '+91-9963883976',
    },
  ],
};
