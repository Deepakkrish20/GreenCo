import { EXTERNAL_PORTALS } from '@/constants/navigation';
import { siteConfig } from '@/config/site';

/**
 * Verified CII, CII-Godrej GBC, GreenCo Team, and Careers overview
 * sourced from https://greenco.in/aboutcii.php and https://greenco.in/career.php.
 */
export const ABOUT_PAGE_DATA = {
  eyebrow: 'About CII & GreenCo',
  title: 'About GreenCo',
  description:
    'Confederation of Indian Industry (CII) and CII–Sohrabji Godrej Green Business Centre (GBC): pioneering India’s voluntary industrial environmental rating movement since 2011.',
  ciiOverview: {
    title: 'Confederation of Indian Industry (CII)',
    theme:
      '2024–25 Theme: “Globally Competitive India: Partnerships for Sustainable and Inclusive Growth”',
    address:
      'The Mantosh Sondhi Centre, 23, Institutional Area, Lodi Road, New Delhi – 110 003 (India)',
    phone: '+91 11 45771000',
    email: 'info@cii.in',
    website: EXTERNAL_PORTALS.CII_HOME,
    metrics: [
      { value: '125+ Years', label: 'Shaping India’s Industrial Journey' },
      { value: '~9,000', label: 'Direct Private & Public Members' },
      { value: '365,000+', label: 'Indirect Enterprises Across 294 Bodies' },
      { value: '70 + 8', label: '70 India Offices & 8 Overseas Offices' },
    ],
    paragraphs: [
      'The Confederation of Indian Industry (CII) works to create and sustain an environment conducive to the development of India, partnering Industry, Government, and civil society through advisory and consultative processes.',
      'CII is a non-government, not-for-profit, industry-led and industry-managed organization with around 9,000 members from the private as well as public sectors, including SMEs and MNCs, and an indirect membership of over 365,000 enterprises from 294 national and regional sectoral industry bodies.',
      'Through its 12 dedicated Centres of Excellence—including CII-Sohrabji Godrej Green Business Centre (Hyderabad)—CII promotes innovation, clean technology adoption, and life-cycle sustainability across manufacturing and service enterprises.',
    ],
  },
  gbcSection: {
    eyebrow: 'The Institution Behind GreenCo',
    title: 'CII–Sohrabji Godrej Green Business Centre (GBC)',
    description:
      'Established in Hyderabad, CII-Godrej GBC is CII’s Centre of Excellence dedicated to green buildings, energy efficiency, renewable energy, water management, green manufacturing, and environmental sustainability.',
    highlights: [
      {
        title: 'First-of-its-Kind Life-Cycle Standard',
        text: 'Launched in 2011 after extensive consultation with 120 industry experts, GreenCo evaluates facilities across 10 ecological parameters over 1,000 points.',
      },
      {
        title: 'Voluntary & Performance-Driven',
        text: 'Guides manufacturing units, Indian Railways workshops, SMEs, and service campuses beyond compliance into measurable resource and financial savings.',
      },
      {
        title: 'National Collaborative Ecosystem',
        text: 'Operates 12 city-level GreenCo Forums, accredits CII Certified GreenCo Facilitators, and partners with State Pollution Control Boards (RSPCB & KSPCB).',
      },
    ],
  },
  careers: {
    eyebrow: 'Careers & Leadership Team',
    title: 'Work With CII-GreenCo Technical Leadership',
    description:
      'Join CII–Sohrabji Godrej Green Business Centre’s engineering, assessment, and sustainability advisory teams in Hyderabad or collaborate across India.',
    note: 'Direct inquiries for GreenCo engineering roles, rating assessments, and sustainability fellowships can be addressed to CII-Godrej GBC leadership below.',
    address: siteConfig.address,
    contacts: siteConfig.contacts,
    executiveDirector: {
      name: 'N Muthusezhiyan',
      role: 'Deputy Executive Director — CII Sohrabji Godrej Green Business Centre',
      email: 'n.muthu@cii.in',
      phone: '040 44185157 / 040 44185165',
    },
  },
};
