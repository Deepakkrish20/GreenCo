import { EXTERNAL_PORTALS } from '@/constants/navigation';
import { ROUTES } from '@/constants/routes';
import { siteConfig } from '@/config/site';
import { RESOURCES_PAGE_DATA } from '@/data/resources';

export const GET_INVOLVED_SUBPAGES = {
  partnerParticipate: {
    eyebrow: 'Get Involved • Ecosystem Partnerships',
    title: 'Partner / Participate',
    description:
      'Collaborate with CII-Godrej GBC as a GreenCo Forum member, Accredited Facilitator, State Pollution Control Board partner, or GreenCo Summit exhibitor.',
    breadcrumbLabel: 'Partner / participate',
    parentBreadcrumb: { label: 'Get Involved', to: ROUTES.CONTACT },
    sections: [
      {
        id: 'participation-ways',
        navLabel: 'Partnership Pathways',
        eyebrow: 'Ways to Collaborate',
        title: 'Four Ways Organizations Partner With GreenCo',
        cards: [
          {
            code: '01 • FORUMS',
            title: 'Join a Regional GreenCo Forum',
            summary:
              'Participate in triannual plant-visit chapters across 12 industrial cities or host peer teams at your rated facility.',
            to: ROUTES.INITIATIVES_FORUMS,
            linkLabel: 'Explore GreenCo Forums',
          },
          {
            code: '02 • FACILITATORS',
            title: 'Become a CII Certified GreenCo Facilitator',
            summary:
              'Consultants and technical specialists can apply for the annual CII Certified GreenCo Facilitator Development Workshop & 3-year accreditation.',
            href: RESOURCES_PAGE_DATA.referenceGuides[2].href,
            linkLabel: 'Download Qualification Criteria (PDF)',
          },
          {
            code: '03 • SUPPLIERS & TECH',
            title: 'Showcase Green Technologies & Solutions',
            summary:
              'Clean-tech providers and energy/water solution firms present proven technologies at GreenCo Forums and the annual GreenCo Summit Exhibition.',
            href: EXTERNAL_PORTALS.GREENCO_SUMMIT,
            linkLabel: 'Visit GreenCo Summit Microsite',
          },
          {
            code: '04 • CONSULTATION',
            title: 'Commission Technical Advisory Mandates',
            summary:
              'Partner with CII-Godrej GBC engineers on corporate Net Zero roadmaps, LCA studies, Scope 1–3 GHG audits, or EU CBAM compliance.',
            to: ROUTES.GET_INVOLVED_CONSULTATION,
            linkLabel: 'Request Technical Consultation',
          },
        ],
      },
    ],
    cta: {
      eyebrow: 'Connect With Us',
      title: 'Speak Directly With the GreenCo Secretariat',
      description:
        'Reach department leads for Forums, Marketing, Projects, or Summit partnerships.',
      primaryAction: { label: 'Contact the GreenCo Team', to: ROUTES.GET_INVOLVED_CONTACT },
      secondaryAction: { label: 'Apply for a Rating', to: ROUTES.GET_INVOLVED_APPLY },
    },
  },

  contactTeam: {
    eyebrow: 'Get Involved • Direct Team Directory',
    title: 'Contact the GreenCo Team',
    description:
      'Direct departmental contacts at CII — Sohrabji Godrej Green Business Centre (Hyderabad) and CII National Headquarters (New Delhi).',
    breadcrumbLabel: 'Contact the GreenCo team',
    parentBreadcrumb: { label: 'Get Involved', to: ROUTES.CONTACT },
    headerAction: { label: 'Open Inquiry Composer', to: ROUTES.GET_INVOLVED_CONSULTATION },
    sections: [
      {
        id: 'team-contacts',
        navLabel: 'Departmental Officers',
        eyebrow: 'CII–Sohrabji Godrej Green Business Centre',
        title: 'Official GreenCo Department Contacts',
        description: `Campus Address: ${siteConfig.address}`,
        contacts: [
          {
            area: 'Executive Leadership',
            name: 'N Muthusezhiyan',
            role: 'Deputy Executive Director, CII-Godrej GBC',
            email: 'n.muthu@cii.in',
            phone: '040 44185157 / 040 44185165',
          },
          ...siteConfig.contacts,
        ],
      },
      {
        id: 'campus-addresses',
        navLabel: 'Offices & Portals',
        eyebrow: 'National Desks',
        title: 'Hyderabad Centre of Excellence & Delhi HQ',
        table: {
          headers: ['Office / Desk', 'Address & Contact'],
          rows: [
            [
              'CII–Sohrabji Godrej GBC (GreenCo Desk)',
              'Survey No. 64, Kothaguda Post, Near HITEC City, Hyderabad – 500084 • greenco.gbc@cii.in',
            ],
            [
              'CII National Headquarters',
              'The Mantosh Sondhi Centre, 23 Institutional Area, Lodi Road, New Delhi – 110 003 • +91 11 45771000 • info@cii.in',
            ],
            ['GreenCo Portal Login', 'green-co.cubegtp.com'],
            ['CII E-Learning Portal', 'ciielearn.in'],
          ],
        },
      },
    ],
    cta: {
      eyebrow: 'Send a Structured Inquiry',
      title: 'Need a Custom Proposal or Rating Orientation?',
      description:
        'Use our interactive inquiry form to prepare a direct dispatch to CII-Godrej GBC.',
      primaryAction: { label: 'Request Consultation', to: ROUTES.GET_INVOLVED_CONSULTATION },
      secondaryAction: { label: 'Apply for a Rating', to: ROUTES.GET_INVOLVED_APPLY },
    },
  },
};
