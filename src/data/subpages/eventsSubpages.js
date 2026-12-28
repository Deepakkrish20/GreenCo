import { EXTERNAL_PORTALS } from '@/constants/navigation';
import { ROUTES } from '@/constants/routes';
import { EVENTS_PAGE_DATA } from '@/data/events';
import { RATING_PAGE_DATA } from '@/data/rating';

export const EVENTS_SUBPAGES = {
  summitsAwards: {
    eyebrow: 'Events & Engagement • National Platforms',
    title: 'Summits & Awards',
    description:
      'Flagship CII-GreenCo summits, national environmental best practice awards, Waste Management Summit, and Indian Green Champions League.',
    breadcrumbLabel: 'Summits & awards',
    parentBreadcrumb: { label: 'Events & Engagement', to: ROUTES.EVENTS },
    headerAction: {
      label: 'CII GreenCo Summit Microsite',
      href: EXTERNAL_PORTALS.GREENCO_SUMMIT,
      external: true,
    },
    sections: [
      {
        id: 'flagship-summits',
        navLabel: '2026 Flagship Summits & Awards',
        eyebrow: 'Official Microsites & Portals',
        title: '2026 National Calendar: Summits, Leagues & Awards',
        cards: [
          ...EVENTS_PAGE_DATA.flagshipEvents.map((ev) => ({
            code: `${ev.month} ${ev.year}`,
            tag: ev.tag,
            title: ev.title,
            summary: `${ev.dateRange} • ${ev.venue}. ${ev.description}`,
            href: ev.primaryHref,
            linkLabel: ev.primaryLabel,
          })),
          {
            code: 'OCTOBER 2026',
            tag: 'Circularity Summit',
            title: 'Waste Management Summit 2026',
            summary:
              'Co-hosted in Chennai alongside the Environmental Best Practices Award—spotlighting circular economy, industrial waste recovery, and zero-landfill breakthroughs.',
            href: EXTERNAL_PORTALS.WASTE_SUMMIT,
            linkLabel: 'Visit Waste Summit Microsite',
          },
        ],
      },
    ],
    cta: {
      eyebrow: 'Delegate & Nomination Inquiries',
      title: 'Connect With the CII-GreenCo Events Secretariat',
      description:
        'Inquire regarding Summit passes, exhibition booths, or Environmental Best Practices Award entries.',
      primaryAction: { label: 'Contact Events Desk', to: ROUTES.GET_INVOLVED_CONTACT },
      secondaryAction: { label: 'View Past Highlights', to: ROUTES.EVENTS_HIGHLIGHTS },
    },
  },

  workshopsWebinars: {
    eyebrow: 'Events & Engagement • Interactive Sessions',
    title: 'Workshops & Webinars',
    description:
      'Accredited GreenCo Facilitator Development Workshops, IGCL sustainability webinars, and triannual GreenCo Forum plant walkthroughs.',
    breadcrumbLabel: 'Workshops & webinars',
    parentBreadcrumb: { label: 'Events & Engagement', to: ROUTES.EVENTS },
    sections: [
      {
        id: 'live-formats',
        navLabel: 'Workshop & Webinar Formats',
        eyebrow: 'Capacity & Peer Learning',
        title: 'Structured Workshops, Regional Forums & Webinar Series',
        cards: [
          {
            code: 'WORKSHOP 01',
            tag: 'Annual Accreditation Cohort',
            title: 'CII Certified GreenCo Facilitator Development Workshop',
            summary:
              'Annual technical workshop qualifying independent sustainability consultants and industry engineers (valid for 3 years upon qualifying examination).',
            to: `${ROUTES.RESOURCES}#facilitators`,
            linkLabel: 'View 135 Accredited Facilitators',
          },
          {
            code: 'FORUMS 02',
            tag: '12 City Chapters',
            title: 'Triannual GreenCo Forum Plant Workshops',
            summary:
              'Three times per year per chapter, member teams gather inside a GreenCo-rated host facility for technical presentations and shop-floor walkthroughs.',
            to: ROUTES.INITIATIVES_FORUMS,
            linkLabel: 'Explore GreenCo Forums',
          },
          {
            code: 'WEBINARS 03',
            tag: 'National Online Series',
            title: 'IGCL & Technical Sustainability Webinars',
            summary:
              'Live and interactive webinars covering ESG, Net Zero (Carbon, Water & Waste), green supply chains, LCA, and product stewardship.',
            href: EXTERNAL_PORTALS.IGCL,
            linkLabel: 'Open IGCL Portal',
          },
        ],
      },
    ],
    cta: {
      eyebrow: 'Host or Attend',
      title: 'Request an Enterprise Workshop or Join a Chapter',
      description: 'Reach out to coordinate dedicated training or forum participation.',
      primaryAction: { label: 'Training Calendar', to: ROUTES.EVENTS_TRAINING },
      secondaryAction: { label: 'Contact GreenCo Team', to: ROUTES.GET_INVOLVED_CONTACT },
    },
  },

  trainingCalendar: {
    eyebrow: 'Events & Engagement • Schedule & E-Learning',
    title: 'Training Calendar',
    description:
      'In-plant 2-day advanced GreenCo training modules, CII E-Learning self-paced courses, and the 3–5 month certification assessment cadence.',
    breadcrumbLabel: 'Training calendar',
    parentBreadcrumb: { label: 'Events & Engagement', to: ROUTES.EVENTS },
    headerAction: {
      label: 'Open CII E-Learning Portal',
      href: EXTERNAL_PORTALS.ELEARNING,
      external: true,
    },
    sections: [
      {
        id: 'annual-cadence',
        navLabel: '2026 Events & Training Schedule',
        eyebrow: 'Program Timetable',
        title: 'Annual Engagement & Certification Training Calendar',
        table: {
          headers: ['Program / Engagement Track', 'Schedule / Cadence', 'Mode & Target Audience'],
          rows: [
            [
              '2-Day Advanced GreenCo Training Program',
              'Scheduled post-registration',
              'In-plant / Virtual • 10–25 member CFT',
            ],
            [
              'CII GreenCo E-Learning Certification Modules',
              'Year-round open enrollment',
              'Online via ciielearn.in • Engineers & Sustainability Leads',
            ],
            [
              'CII Indian Green Champions League (IGCL) 2026',
              '23 Apr – 23 May 2026',
              'National Online Sustainability League',
            ],
            [
              'CII GreenCo Summit 2026',
              '18–19 June 2026',
              'Bharat Mandapam, New Delhi • Conference & Exhibition',
            ],
            [
              'Environmental Best Practices Award & Waste Summit',
              '8–9 October 2026',
              'Hotel Feathers, Chennai • Awards & Technical Summit',
            ],
            [
              'GreenCo Facilitator Development Workshop',
              'Annual accreditation batch',
              'Workshop + Online Exam • Consultants & Assessors',
            ],
          ],
        },
      },
      {
        id: 'curriculum',
        navLabel: '11 Core Training Modules',
        eyebrow: 'Post-Registration Curriculum',
        title: 'Topics Covered in the 2-Day GreenCo Workshop',
        tags: RATING_PAGE_DATA.process.trainingModules,
      },
    ],
    cta: {
      eyebrow: 'Schedule Training',
      title: 'Book an In-Plant GreenCo Training Session',
      description:
        'Coordinate training dates directly with CII-Godrej GBC Education & Events leads.',
      primaryAction: { label: 'Training & Implementation', to: ROUTES.SOLUTIONS_TRAINING },
      secondaryAction: { label: 'Contact Events Lead', to: ROUTES.GET_INVOLVED_CONTACT },
    },
  },

  pastHighlights: {
    eyebrow: 'Events & Engagement • Archive & Milestones',
    title: 'Past Event Highlights',
    description:
      'Key presentations, award winners, and national conference takeaways from previous CII GreenCo Summits and Environmental Award editions.',
    breadcrumbLabel: 'Past event highlights',
    parentBreadcrumb: { label: 'Events & Engagement', to: ROUTES.EVENTS },
    sections: [
      {
        id: 'summit-highlights',
        navLabel: 'Summit Archives & Award Winners',
        eyebrow: 'Recognized Industry Leaders',
        title: 'Highlights From Past GreenCo Summits & Star Performer Awards',
        cards: [
          {
            code: 'SUMMIT PRESENTATIONS',
            title: 'Infosys, Wipro, HUL & ITC Summit Sessions',
            summary:
              'Flagship GreenCo Summit presentations covering Sustainability Branding (Infosys), Urban Biodiversity (Wipro), Green Supply Chain (HUL), and Sustainable Packaging (ITC PSPD).',
            to: ROUTES.KNOWLEDGE_CASE_STUDIES,
            linkLabel: 'Open Case Studies Archive',
          },
          {
            code: 'AWARD RECOGNITION',
            title: 'GreenCo Star Performer Award Recipients',
            summary:
              'National media recognition celebrating Honda Motorcycle & Scooter India, Tata Motors (Sanand), and Tata Steel for exemplary environmental stewardship.',
            to: ROUTES.KNOWLEDGE_VIDEOS,
            linkLabel: 'View Press & Video Archive',
          },
          {
            code: 'MILESTONE REPORTS',
            title: 'GreenCo Annual Reports (2018–2025)',
            summary:
              'Eight consecutive years of annual progress reports documenting cumulative emission cuts, RE additions, and rated enterprise growth.',
            to: ROUTES.KNOWLEDGE_REPORTS,
            linkLabel: 'Download Annual Reports',
          },
        ],
      },
    ],
    cta: {
      eyebrow: 'Upcoming 2026 Calendar',
      title: 'Register for 2026 GreenCo Summits & Leagues',
      description:
        'Visit the 2026 National Calendar for upcoming events in New Delhi, Chennai, and online.',
      primaryAction: { label: '2026 Summits & Awards', to: ROUTES.EVENTS_SUMMITS },
      secondaryAction: { label: 'Apply for a Rating', to: ROUTES.GET_INVOLVED_APPLY },
    },
  },
};
