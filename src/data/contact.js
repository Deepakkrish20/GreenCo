import { siteConfig } from '@/config/site';

/**
 * Verified CII-Sohrabji Godrej Green Business Centre contact desk, departmental
 * officer routing, and inquiry topic options mapped from greenco.in.
 */
export const CONTACT_PAGE_DATA = {
  eyebrow: 'Contact CII-Godrej GBC',
  title: 'Connect With the GreenCo Technical Desk.',
  description:
    'Reach our Hyderabad Centre of Excellence directly for GreenCo Rating registration, technical advisory engagements, Forum membership, or event queries.',
  headquarters: {
    title: 'CII — Sohrabji Godrej Green Business Centre',
    address: 'Survey No. 64, Kothaguda Post, Near HITEC City, Hyderabad – 500084, Telangana, India',
    generalEmail: 'greenco.gbc@cii.in',
    boardLines: '040 4418 5139 / 040 4418 5157 / 040 4418 5165',
  },
  inquiryTopics: [
    'GreenCo Rating Registration',
    'Life Cycle Assessment (LCA)',
    'Decarbonization & Net Zero',
    'Green Strategy and Roadmap',
    'Carbon Border Adjustment Mechanism (CBAM)',
    'GHG Inventorization',
    'Climate Risk Assessment',
    'GreenCo Forum Membership',
    'GreenCo Facilitator Accreditation',
    'GreenCo Summit & Events',
  ],
  departmentOfficers: [
    ...siteConfig.contacts,
    {
      area: 'Executive Leadership',
      name: 'N Muthusezhiyan',
      role: 'Deputy Executive Director, CII-Godrej GBC',
      email: 'n.muthu@cii.in',
      phone: '040 4418 5157 / 040 4418 5165',
    },
  ],
};
