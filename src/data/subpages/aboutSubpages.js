import { EXTERNAL_PORTALS } from '@/constants/navigation';
import { ROUTES } from '@/constants/routes';
import { ABOUT_PAGE_DATA } from '@/data/about';
import { ABOUT_GREENCO_DATA } from '@/data/home';

export const ABOUT_SUBPAGES = {
  councilOverview: {
    eyebrow: 'About Us • CII & GreenCo Council',
    title: 'Council Overview & Purpose',
    description:
      'Understanding the Confederation of Indian Industry (CII) and the apex CII GreenCo Council steering India’s voluntary industrial sustainability movement since 2011.',
    breadcrumbLabel: 'Council overview & purpose',
    parentBreadcrumb: { label: 'About Us', to: ROUTES.ABOUT },
    headerAction: {
      label: 'Visit CII Official Website',
      href: EXTERNAL_PORTALS.CII_HOME,
      external: true,
    },
    sections: [
      {
        id: 'overview',
        navLabel: 'CII & Council Purpose',
        eyebrow: 'Institutional Mandate',
        title: 'Building Globally Competitive Green Industry',
        paragraphs: [
          ...ABOUT_PAGE_DATA.ciiOverview.paragraphs,
          'Launched in 2011 by CII–Sohrabji Godrej Green Business Centre after extensive stakeholder consultations involving 120 industry experts, the CII GreenCo Council serves as the apex advisory and governance platform shaping India’s voluntary green rating standard.',
        ],
        stats: ABOUT_PAGE_DATA.ciiOverview.metrics,
      },
      {
        id: 'core-purpose',
        navLabel: 'Strategic Theme & Purpose',
        eyebrow: 'Core Purpose',
        title: 'Make India One of the Global Leaders in Green Businesses',
        description: ABOUT_PAGE_DATA.ciiOverview.theme,
        checklist: [
          'Evaluate facilities holistically using a life-cycle approach rather than end-of-pipe compliance alone.',
          'Enable manufacturing plants, Indian Railways units, and service campuses to achieve measurable ecological and financial gains.',
          'Foster industry–government–regulatory collaboration via Pollution Control Board MoUs (RSPCB & KSPCB).',
          'Accelerate net-zero readiness, renewable transition, water stewardship, and circular resource efficiency across India.',
        ],
      },
    ],
    cta: {
      eyebrow: 'Continue Exploring',
      title: 'Discover GreenCo Vision, Mission & 2011–2026 Journey',
      description:
        'Read how CII GreenCo evolved from its founding stakeholder framework to over 1,000+ rated facilities.',
      primaryAction: { label: 'Vision, Mission & Journey', to: ROUTES.ABOUT_VISION_MISSION },
      secondaryAction: { label: 'Leadership & Governance', to: ROUTES.ABOUT_LEADERSHIP },
    },
  },

  visionMission: {
    eyebrow: 'About Us • Institutional Direction',
    title: 'Vision, Mission & Journey',
    description:
      'GreenCo’s founding philosophy, strategic direction, and verified milestones from inception in 2011 through national industrial transformation.',
    breadcrumbLabel: 'Vision, mission & journey',
    parentBreadcrumb: { label: 'About Us', to: ROUTES.ABOUT },
    sections: [
      {
        id: 'pillars',
        navLabel: 'Purpose, Vision & Mission',
        eyebrow: 'Guiding Pillars',
        title: 'Purpose, Vision, Mission & Strategy',
        cards: ABOUT_GREENCO_DATA.pillars.map((pillar) => ({
          tag: pillar.label,
          title: pillar.label,
          summary:
            pillar.text ||
            'Three-pronged strategic mission across Indian manufacturing and service sectors:',
          bullets: pillar.points,
        })),
      },
      {
        id: 'milestones',
        navLabel: 'Institutional Journey',
        eyebrow: 'Verified Footprint Milestones',
        title: 'From 2011 Launch to National Standard',
        description:
          'Key institutional milestones achieved across manufacturing, railways, SMEs, and city forums.',
        stats: [
          { value: '2011', label: 'GreenCo Rating Launched', helper: 'CII–Godrej GBC, Hyderabad' },
          {
            value: '1,500+',
            label: 'Companies Working on GreenCo',
            helper: 'Active pipeline & assessments',
          },
          {
            value: '1,000+',
            label: 'GreenCo Rated Companies',
            helper: 'Bronze to Platinum+ certified',
          },
          {
            value: '₹5,136 Cr',
            label: 'Verified Cumulative Savings',
            helper: 'Achieved by GreenCo companies',
          },
        ],
        table: {
          headers: ['Milestone Era', 'Key Initiative / Framework Evolution'],
          rows: [
            [
              '2011',
              'Launch of CII GreenCo Rating System ("first of its kind in the World" facility life-cycle framework) after consultation with 120 domain experts.',
            ],
            [
              '2012–2016',
              'Early pioneer ratings across Kempegowda International Airport, ITC PSPD, Godrej & Boyce, Brakes India, HUL, and ACC Cement.',
            ],
            [
              '2018–2021',
              'Expansion to 102+ Indian Railway workshops & stations, GreenCo Version 3 Guidelines, and KSPCB / RSPCB state regulatory MoUs.',
            ],
            [
              '2022–2026',
              'Launch of specialized Net Zero Operational Carbon, Water Neutrality & Zero Waste certifications; 1,201+ total rated entries recorded.',
            ],
          ],
        },
      },
    ],
    cta: {
      eyebrow: 'Framework Specifications',
      title: 'Inspect the 1,000-Point GreenCo Evaluation Criteria',
      description:
        'Review how GreenCo translates environmental vision into measurable facility scoring.',
      primaryAction: { label: 'Framework & Criteria', to: ROUTES.RATING_FRAMEWORK },
      secondaryAction: { label: 'Impact Dashboard', to: ROUTES.IMPACT_DASHBOARD },
    },
  },

  leadershipGovernance: {
    eyebrow: 'About Us • Governance & Contacts',
    title: 'Leadership & Governance',
    description:
      'Governance by the CII GreenCo Council, independent assessment Judges’ Panel oversight, and CII–Godrej GBC technical secretariat leadership.',
    breadcrumbLabel: 'Leadership & governance',
    parentBreadcrumb: { label: 'About Us', to: ROUTES.ABOUT },
    sections: [
      {
        id: 'council-governance',
        navLabel: 'Council & Assessment Integrity',
        eyebrow: 'Apex Oversight',
        title: 'CII GreenCo Council & Independent Assessment Governance',
        paragraphs: [
          'The CII GreenCo Council brings together senior industrial leaders, policymakers, and sustainability experts to steer framework policy, sector adaptation, and national net-zero milestones. Mr. Vikram Kasbekar serves as Chairman of the CII GreenCo Council, continuing the founding institutional legacy stewarded from 2011 by Mr. Pradeep Bhargava.',
          'Every facility assessment follows an independent multi-stage verification model: data submission under Version 3 guidelines, site validation by independent assessors and CII representatives, final scoring review by an independent Judges’ Panel, and annual sustenance reviews over each 3-year certification cycle.',
        ],
        cards: [
          {
            tag: 'Apex Body',
            title: 'CII GreenCo Council',
            summary:
              'Guides national roadmap, net-zero targets, state board partnerships, and policy advocacy for green business.',
          },
          {
            tag: 'Independent Review',
            title: 'Assessors & Judges’ Panel',
            summary:
              'Independent subject-matter assessors verify plant telemetry prior to impartial Judges’ Panel rating award.',
          },
          {
            tag: 'Accredited Network',
            title: '135 CII Certified Facilitators',
            summary:
              'Vetted sustainability engineers accredited for 3-year terms under strict ethical & confidentiality codes.',
            to: `${ROUTES.RESOURCES}#facilitators`,
            linkLabel: 'Browse Accredited Facilitators',
          },
        ],
      },
      {
        id: 'team-directory',
        navLabel: 'Technical Secretariat',
        eyebrow: 'CII–Sohrabji Godrej GBC Secretariat',
        title: 'GreenCo Leadership & Program Contacts',
        contacts: [
          {
            area: 'Executive Leadership',
            name: ABOUT_PAGE_DATA.careers.executiveDirector.name,
            role: ABOUT_PAGE_DATA.careers.executiveDirector.role,
            email: ABOUT_PAGE_DATA.careers.executiveDirector.email,
            phone: ABOUT_PAGE_DATA.careers.executiveDirector.phone,
          },
          ...ABOUT_PAGE_DATA.careers.contacts,
        ],
      },
    ],
    cta: {
      eyebrow: 'Connect Directly',
      title: 'Reach CII-Godrej GBC Technical Leadership',
      description:
        'Inquire regarding facility assessments, council initiatives, or careers at CII-Godrej GBC.',
      primaryAction: { label: 'Visit Contact Desk', to: ROUTES.CONTACT },
      secondaryAction: { label: 'CII Green Business Centre', to: ROUTES.ABOUT_CII_GBC },
    },
  },

  ciiGbc: {
    eyebrow: 'About Us • Centre of Excellence',
    title: 'CII Green Business Centre',
    description:
      'CII — Sohrabji Godrej Green Business Centre (Hyderabad), CII’s premier Centre of Excellence anchoring GreenCo Rating, clean technology, and advisory practice.',
    breadcrumbLabel: 'CII Green Business Centre',
    parentBreadcrumb: { label: 'About Us', to: ROUTES.ABOUT },
    headerAction: { label: 'Contact Hyderabad HQ', to: ROUTES.CONTACT },
    sections: [
      {
        id: 'gbc-role',
        navLabel: 'Centre Overview',
        eyebrow: 'Hyderabad Hub',
        title: 'Advancing Green Buildings, Clean Energy & Industrial Sustainability',
        paragraphs: [
          ABOUT_PAGE_DATA.gbcSection.description,
          'Operating from Survey No. 64, Kothaguda Post, Near HITEC City, Hyderabad – 500084, CII–Sohrabji Godrej GBC administers the national GreenCo Rating System, manages 12 regional city forums, conducts the 2-day advanced capacity training programs, and delivers specialized advisory services in LCA, Net Zero, CBAM readiness, and GHG inventorization.',
        ],
        cards: ABOUT_PAGE_DATA.gbcSection.highlights.map((h, idx) => ({
          code: `0${idx + 1}`,
          title: h.title,
          summary: h.text,
        })),
      },
      {
        id: 'ecosystem-links',
        navLabel: 'Headquarters & Portals',
        eyebrow: 'Campus & Portals',
        title: 'Institutional Ecosystem & Official Portals',
        table: {
          headers: ['Campus / Platform', 'Purpose & Access Details'],
          rows: [
            [
              'CII–Sohrabji Godrej GBC Campus',
              'Survey No. 64, Kothaguda Post, Near Hitec City, Hyderabad – 500084 • Email: greenco.gbc@cii.in',
            ],
            [
              'CII National Headquarters',
              'The Mantosh Sondhi Centre, 23 Institutional Area, Lodi Road, New Delhi – 110 003 • Tel: +91 11 45771000',
            ],
            [
              'GreenCo Assessment Portal',
              'Official online enterprise registration, document submission & portal workspace (green-co.cubegtp.com)',
            ],
            [
              'CII GreenCo E-Learning Portal',
              'Online sustainability & GreenCo training modules (ciielearn.in)',
            ],
          ],
        },
      },
    ],
    cta: {
      eyebrow: 'Advisory & Enrollment',
      title: 'Work With CII-Godrej GBC Specialists',
      description:
        'Connect with our Hyderabad team for plant rating onboarding or advisory mandates.',
      primaryAction: { label: 'Apply / Register Facility', to: ROUTES.RATING_APPLY },
      secondaryAction: { label: 'Contact Technical Desk', to: ROUTES.CONTACT },
    },
  },
};
