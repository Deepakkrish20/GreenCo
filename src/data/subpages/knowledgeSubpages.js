import { EXTERNAL_PORTALS } from '@/constants/navigation';
import { ROUTES } from '@/constants/routes';
import { STRUCTURED_CASE_STUDIES } from '@/data/subpages/impactSubpages';
import { CASE_STUDIES_DATA, RESOURCES_PAGE_DATA } from '@/data/resources';

export const KNOWLEDGE_SUBPAGES = {
  reportsGuidelines: {
    eyebrow: 'Knowledge Centre • Technical Specifications',
    title: 'Reports & Guidelines',
    description:
      'Official GreenCo Version 3 Reference Guides, facilitator qualification criteria, OMC sector lists, and Annual Reports (2018–2025).',
    breadcrumbLabel: 'Reports & guidelines',
    parentBreadcrumb: { label: 'Knowledge Centre', to: ROUTES.RESOURCES },
    headerAction: {
      label: 'Download Version 3 Guide (PDF)',
      href: RESOURCES_PAGE_DATA.referenceGuides[0].href,
      external: true,
    },
    sections: [
      {
        id: 'reference-guides',
        navLabel: 'Technical Guides & Criteria',
        eyebrow: 'Official Handbooks (PDF)',
        title: 'Reference Guides & Accreditation Standards',
        cards: RESOURCES_PAGE_DATA.referenceGuides.map((g, idx) => ({
          code: `GUIDE 0${idx + 1}`,
          tag: g.format,
          title: g.title,
          summary: g.description,
          href: g.href,
          linkLabel: 'Download Official PDF',
        })),
      },
      {
        id: 'annual-reports',
        navLabel: 'Annual Reports (2018–2025)',
        eyebrow: 'Institutional Publications',
        title: 'GreenCo Annual Reports & Net Zero Brochures',
        documents: RESOURCES_PAGE_DATA.publications.map((pub) => ({
          tag: `${pub.year} • ${pub.tag}`,
          title: pub.title,
          href: pub.href,
        })),
      },
    ],
    cta: {
      eyebrow: 'Need Case Examples?',
      title: 'Explore Plant Case Studies & Toolkits',
      description:
        'Inspect 128 plant presentations covering energy, water, packaging, and green supply chains.',
      primaryAction: { label: 'Case Studies & Toolkits', to: ROUTES.KNOWLEDGE_CASE_STUDIES },
      secondaryAction: { label: 'Framework & Criteria', to: ROUTES.RATING_FRAMEWORK },
    },
  },

  caseStudiesToolkits: {
    eyebrow: 'Knowledge Centre • Applied Implementation',
    title: 'Case Studies & Toolkits',
    description: `Library of ${CASE_STUDIES_DATA.length} verified plant experience-sharing presentations, implementation booklets, and GreenCo toolkits.`,
    breadcrumbLabel: 'Case studies & toolkits',
    parentBreadcrumb: { label: 'Knowledge Centre', to: ROUTES.RESOURCES },
    headerAction: {
      label: 'Search Interactive Archive',
      to: `${ROUTES.RESOURCES}#case-studies`,
    },
    sections: [
      {
        id: 'structured-proof',
        navLabel: 'Proof-Driven Outcomes',
        eyebrow: 'Challenge • Intervention • Results • Value',
        title: 'Featured Transformation Case Studies',
        description:
          'Documented facility outcomes illustrating how GreenCo delivers measurable ecological and financial value.',
        structuredCaseStudies: STRUCTURED_CASE_STUDIES,
      },
      {
        id: 'featured-case-studies',
        navLabel: 'Landmark Case Studies',
        eyebrow: 'Industry Proof Points (PDF)',
        title: 'Selected GreenCo Rated Company Case Studies',
        description:
          'Official PDF presentations shared at CII GreenCo Summits by pioneering cement, aviation, FMCG, and IT facilities.',
        documents: CASE_STUDIES_DATA.slice(0, 21).map((cs) => ({
          tag: cs.year,
          title: cs.title,
          href: cs.href,
        })),
      },
      {
        id: 'implementation-toolkits',
        navLabel: 'Assessment Toolkits',
        eyebrow: 'Enterprise Implementation Support',
        title: 'Data Templates, Compendiums & Facilitator Support',
        cards: [
          {
            code: 'TOOLKIT 01',
            title: 'Version 3 Uniform Data Templates',
            summary:
              'Standardized worksheets supplied upon GreenCo registration covering utility telemetry, GHG baselines, and material balance.',
            href: RESOURCES_PAGE_DATA.referenceGuides[0].href,
            linkLabel: 'View Version 3 Guidelines',
          },
          {
            code: 'TOOLKIT 02',
            title: 'GreenCo Case Study Booklet & Innovation Compendiums',
            summary:
              'Cross-sectoral compendium highlighting breakthrough energy-saving, daylight harvesting, and waste recovery projects.',
            to: `${ROUTES.RESOURCES}#case-studies`,
            linkLabel: `Search All ${CASE_STUDIES_DATA.length} Case Studies`,
          },
          {
            code: 'TOOLKIT 03',
            title: 'CII E-Learning Training Modules',
            summary:
              'Self-paced online curriculum helping cross-functional plant teams master Version 3 calculation methods.',
            href: EXTERNAL_PORTALS.ELEARNING,
            linkLabel: 'Launch CII E-Learning',
          },
        ],
      },
    ],
    cta: {
      eyebrow: 'Explore More Knowledge',
      title: 'Browse All 128 Searchable Case Studies or Contact Facilitators',
      description: 'Filter case studies by company or topic inside the full Resources Hub.',
      primaryAction: {
        label: 'Search All 128 Case Studies',
        to: `${ROUTES.RESOURCES}#case-studies`,
      },
      secondaryAction: { label: 'Blogs & Expert Articles', to: ROUTES.KNOWLEDGE_BLOGS },
    },
  },

  blogsArticles: {
    eyebrow: 'Knowledge Centre • Thought Leadership',
    title: 'Blogs and Expert Articles',
    description:
      'GreenCo chapter newsletters, technical insights, net-zero perspectives, and expert briefings published by CII-Godrej GBC.',
    breadcrumbLabel: 'Blogs and Expert articles',
    parentBreadcrumb: { label: 'Knowledge Centre', to: ROUTES.RESOURCES },
    sections: [
      {
        id: 'expert-briefings',
        navLabel: 'Net Zero & Policy Briefings',
        eyebrow: 'Featured Compendiums & Briefings',
        title: 'Technical Perspectives on Net Zero, LCA & Circular Growth',
        cards: [
          {
            code: 'BRIEFING 01',
            tag: 'Net Zero Milestone',
            title: 'GreenCo: Powering the Path to Net Zero Carbon — Milestone 2030 & Beyond',
            summary:
              'Outlines how facility-level GreenCo benchmarking integrates renewable transition, energy efficiency, and Scope 1–2 decarbonisation toward 2030 targets.',
            href: RESOURCES_PAGE_DATA.publications[1].href,
            linkLabel: 'Read Monograph (PDF)',
          },
          {
            code: 'BRIEFING 02',
            tag: 'Strategic Paper',
            title: 'GreenCo — An Enabler of Net Zero',
            summary:
              'Examines how life-cycle environmental assessment equips Indian manufacturing exporters for carbon pricing and global ESG disclosure.',
            href: RESOURCES_PAGE_DATA.publications[5].href,
            linkLabel: 'Read Publication (PDF)',
          },
          {
            code: 'BRIEFING 03',
            tag: 'Goals to Gains',
            title: 'Transforming Environmental Goals into Measurable Financial Gains',
            summary:
              'Technical review of resource conservation paybacks, green chemistry, and vendor sustainability ecosystems.',
            href: RESOURCES_PAGE_DATA.publications[8].href,
            linkLabel: 'Read Compendium (PDF)',
          },
        ],
      },
      {
        id: 'newsletters-archive',
        navLabel: 'Chapter Newsletters & Articles',
        eyebrow: 'GreenCo Forum Newsletters & Insights',
        title: 'Official Forum Newsletters & Sector Technical Articles',
        description:
          'Archived CII-GreenCo newsletters and expert articles documenting regional chapter breakthroughs:',
        documents: CASE_STUDIES_DATA.filter((item) =>
          /newsletter|lca|life cycle|chemistry|led|bio diversity|end of life|supply chain/i.test(
            item.title
          )
        )
          .slice(0, 12)
          .map((item) => ({
            tag: item.year,
            title: item.title,
            href: item.href,
          })),
      },
    ],
    cta: {
      eyebrow: 'Visual & Press Archive',
      title: 'Explore GreenCo Videos & National Media Coverage',
      description: 'Watch institutional films and read national business press highlights.',
      primaryAction: { label: 'Videos & Media Coverage', to: ROUTES.KNOWLEDGE_VIDEOS },
      secondaryAction: { label: 'Request Consultation', to: ROUTES.GET_INVOLVED_CONSULTATION },
    },
  },

  videosMedia: {
    eyebrow: 'Knowledge Centre • Multimedia & Press',
    title: 'Videos & Media Coverage',
    description:
      'Official CII-GreenCo institutional films, industry transformation spotlights, and national press coverage across business & trade media.',
    breadcrumbLabel: 'Videos & media coverage',
    parentBreadcrumb: { label: 'Knowledge Centre', to: ROUTES.RESOURCES },
    headerAction: { label: 'Watch in Multimedia Library', to: `${ROUTES.RESOURCES}#videos` },
    sections: [
      {
        id: 'video-series',
        navLabel: 'Official Video Series',
        eyebrow: 'YouTube Showcase',
        title: 'CII-GreenCo Documentary & Leadership Video Series',
        cards: RESOURCES_PAGE_DATA.videos.map((v, idx) => ({
          code: `VIDEO 0${idx + 1}`,
          tag: v.category,
          title: v.title,
          summary: `Official GreenCo video resource hosted on YouTube (ID: ${v.id}).`,
          href: v.href,
          linkLabel: 'Watch on YouTube',
        })),
      },
      {
        id: 'press-coverage',
        navLabel: 'GreenCo in News',
        eyebrow: 'National Press & Trade Media',
        title: 'Published Press Coverage & Award Announcements',
        cards: RESOURCES_PAGE_DATA.mediaCoverage.map((m) => ({
          tag: m.outlet,
          title: m.title,
          href: m.href,
          linkLabel: 'Read Press Article',
        })),
      },
    ],
    cta: {
      eyebrow: 'Connect With Events & Media Desk',
      title: 'Explore 2026 Summits, Awards & Past Highlights',
      description:
        'Discover upcoming national GreenCo gatherings and environmental award platforms.',
      primaryAction: { label: 'Summits & Awards', to: ROUTES.EVENTS_SUMMITS },
      secondaryAction: { label: 'Past Event Highlights', to: ROUTES.EVENTS_HIGHLIGHTS },
    },
  },
};
