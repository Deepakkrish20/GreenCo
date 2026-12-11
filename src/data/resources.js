import caseStudiesList from './generated/caseStudies.json';
import facilitatorsList from './generated/facilitatorsDirectory.json';

export const CASE_STUDIES_DATA = caseStudiesList;
export const FACILITATORS_DIRECTORY = facilitatorsList;

/**
 * Verified GreenCo Resources, Reference Guides, Publications (2018–2025),
 * CII Certified Facilitators, Video Archive, and Media mentions sourced from greenco.in.
 */
export const RESOURCES_PAGE_DATA = {
  eyebrow: 'Knowledge Hub & Official Downloads',
  title: 'Guides, Publications & Accredited Experts.',
  description:
    'Access official GreenCo Version 3 Reference Guides, Annual Reports, 128 verified plant Case Studies, 135 Accredited Facilitators, videos, and press coverage.',
  referenceGuides: [
    {
      title: 'GreenCo Rating System — Version 3 Guidelines for Manufacturing',
      format: 'Official PDF Handbook',
      description:
        'Complete technical specification, credit criteria, documentation templates, and scoring methodology for manufacturing plants.',
      href: 'https://greenco.in/pdf/GreenCo%20Rating%20system%20-%20Version%203%20Guidelines%20%20for%20Manufacturing%20(Available%20for%20download).pdf',
    },
    {
      title: 'GreenCo Enrollment Form (Standard & RSPCB Joint Initiative)',
      format: 'Official Application PDF',
      description:
        'Downloadable unit enrollment form for formal registration via email with CII-Sohrabji Godrej GBC.',
      href: 'https://greenco.in/pdf/Enrollment_form_for_GreenCo.pdf',
    },
    {
      title: 'GreenCo Facilitators’ Qualification Criteria (Oct 2023)',
      format: 'Accreditation Criteria PDF',
      description:
        'Eligibility standards, workshop requirements, and assessment rules for professionals and consulting firms.',
      href: 'https://greenco.in/pdf/GreenCoFacilitatorsQualificationCriteria_Web_Oct23.pdf',
    },
    {
      title: 'CII Certified GreenCo Facilitators for Oil Marketing Companies (May 2024)',
      format: 'Sector Directory PDF',
      description:
        'Approved list of certified GreenCo facilitators dedicated to Oil Marketing Company (OMC) facilities.',
      href: 'https://greenco.in/pdf/ListofCIICertifiedGreenCoFacilitatorsforOilMarketingCompanies_May24.pdf',
    },
  ],
  publications: [
    {
      title: 'GreenCo Annual Report 2025',
      year: '2025',
      tag: 'Latest Report',
      href: 'https://greenco.in/publication/GreenCo_AnnualReport2025.pdf',
    },
    {
      title: 'GreenCo: Powering the Path to Net Zero Carbon — Milestone 2030 & Beyond',
      year: '2024',
      tag: 'Net Zero Monograph',
      href: 'https://greenco.in/publication/GreenCoPoweringthePathtoNetZeroCarbon-Milestone2030andBeyond.pdf',
    },
    {
      title: 'GreenCo Annual Report (2023–2024)',
      year: '2024',
      tag: 'Annual Report',
      href: 'https://greenco.in/publication/GreenCo_Annual_Report_2023-24.pdf',
    },
    {
      title: 'GreenCo Corporate Brochure 2024',
      year: '2024',
      tag: 'Overview Brochure',
      href: 'https://greenco.in/publication/GreenCo_Brochure_2024.pdf',
    },
    {
      title: 'GreenCo Annual Report (2022–23)',
      year: '2023',
      tag: 'Annual Report',
      href: 'https://greenco.in/publication/GreenCo%20Annual%20Report%20(2022-23).pdf',
    },
    {
      title: 'GreenCo — An Enabler of Net Zero',
      year: '2022',
      tag: 'Special Publication',
      href: 'https://greenco.in/publication/GreenCo-An%20Enabler%20of%20Net%20Zero.pdf',
    },
    {
      title: 'GreenCo Annual Report (2020–21)',
      year: '2021',
      tag: 'Annual Report',
      href: 'https://greenco.in/publication/GreenCo%20Annual%20Report%20(2020-21).pdf',
    },
    {
      title: 'GreenCo Annual Report (2019–20)',
      year: '2020',
      tag: 'Annual Report',
      href: 'https://greenco.in/publication/GreenCo%20Annual%20Report%20(2019-20).pdf',
    },
    {
      title: 'GreenCo Transforming Goals to Gains 2019',
      year: '2019',
      tag: 'Compendium',
      href: 'https://greenco.in/publication/GreenCo%20Transforming%20Goals%20to%20Gains%202019.pdf',
    },
    {
      title: 'GreenCo Annual Report 2019',
      year: '2019',
      tag: 'Annual Report',
      href: 'https://greenco.in/publication/GreenCo%20Annual%20report%202019.pdf',
    },
    {
      title: 'GreenCo Annual Report 2018',
      year: '2018',
      tag: 'Annual Report',
      href: 'https://greenco.in/publication/GreenCo%20Annual%20Report%202018.pdf',
    },
  ],
  facilitatorRules: [
    'Professionals and consulting firms submit technical credentials to CII-GreenCo Assessment Committee for eligibility verification.',
    'Shortlisted candidates complete the annual “CII Certified GreenCo Facilitator Development Workshop” organized by CII-Godrej GBC.',
    'Upon qualifying the online examination, CII awards Course Completion Accreditation valid for 3 years.',
  ],
  videos: [
    {
      id: 'fbcSSq7lWu0',
      title: 'GreenCo Rating System — Overview & Vision',
      category: 'Institutional Film',
      href: 'https://www.youtube.com/watch?v=fbcSSq7lWu0',
    },
    {
      id: 'gjOBb4tTptE',
      title: 'CII-GreenCo Industry Transformation Journey',
      category: 'Industry Showcase',
      href: 'https://www.youtube.com/watch?v=gjOBb4tTptE',
    },
    {
      id: 'UnhK-GkOE_4',
      title: 'Resource Conservation & Circular Economy Practices',
      category: 'Best Practices',
      href: 'https://www.youtube.com/watch?v=UnhK-GkOE_4',
    },
    {
      id: 'WqOWRWs5-AA',
      title: 'Energy Efficiency & Renewable Transition in Indian Manufacturing',
      category: 'Decarbonization',
      href: 'https://www.youtube.com/watch?v=WqOWRWs5-AA',
    },
    {
      id: 'EgEU-Hy7h7k',
      title: 'Leadership Perspectives on GreenCo Certification',
      category: 'Leadership Series',
      href: 'https://www.youtube.com/watch?v=EgEU-Hy7h7k',
    },
    {
      id: 'IJhL5hxpYRw',
      title: 'GreenCo Platinum Facility Spotlight',
      category: 'Rated Leaders',
      href: 'https://www.youtube.com/watch?v=IJhL5hxpYRw',
    },
  ],
  mediaCoverage: [
    {
      outlet: 'The Hindu BusinessLine',
      title: 'Cement industry can boost India’s export trade with sustainable competitiveness',
      href: 'https://www.thehindubusinessline.com/economy/cement-industry-can-boost-indias-export-trade-cma-president/article31944028.ece',
    },
    {
      outlet: 'Tata Motors Press',
      title: 'Tata Motors Sanand Plant honoured with CII-GreenCo Star Performer Award',
      href: 'https://www.tatamotors.com/press/tata-motors-sanand-plant-honoured-with-greenco-star-performer-award-by-cii-green-building-council/',
    },
    {
      outlet: 'Tata Steel Newsroom',
      title: 'Tata Steel wins CII-GreenCo Star Performer Award for environmental leadership',
      href: 'https://www.tatasteel.com/media/newsroom/press-releases/india/2019/tata-steel-wins-the-cii-greenco-star-performer-award/',
    },
    {
      outlet: 'Times of India',
      title: 'Honda conferred with CII-GreenCo Award for eco-friendly initiatives',
      href: 'https://timesofindia.indiatimes.com/auto/honda-conferred-with-greenco-award-for-eco-friendly-initiatives/articleshow/70383857.cms',
    },
    {
      outlet: 'PrintWeek India',
      title: 'CII GreenCo Summit & Green Packaging Extended Producer Responsibility dialogue',
      href: 'https://www.printweek.in/News/cii-greenco-summit-2019-on-4-and-5-july-41769',
    },
    {
      outlet: 'Financial Express',
      title: 'Indian enterprises accelerate GreenCo voluntary rating adoption',
      href: 'http://www.financialexpress.com/industry/india-may-well-have-1000-firms-with-greenco-ratings-by-2022/731673/',
    },
  ],
};
