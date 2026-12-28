import { lazy, Suspense } from 'react';
import { Route, Routes } from 'react-router-dom';
import { RootLayout } from '@/layouts/RootLayout';
import { PageLoader } from '@/components/shared/PageLoader';
import { ROUTES } from '@/constants/routes';

const HomePage = lazy(() => import('@/pages/Home/HomePage'));
const AboutPage = lazy(() => import('@/pages/About/AboutPage'));
const CouncilOverviewPage = lazy(() => import('@/pages/About/CouncilOverviewPage'));
const VisionMissionPage = lazy(() => import('@/pages/About/VisionMissionPage'));
const LeadershipGovernancePage = lazy(() => import('@/pages/About/LeadershipGovernancePage'));
const CiiGbcPage = lazy(() => import('@/pages/About/CiiGbcPage'));
const RatingPage = lazy(() => import('@/pages/Rating/RatingPage'));
const FrameworkCriteriaPage = lazy(() => import('@/pages/Rating/FrameworkCriteriaPage'));
const LevelsBenefitsPage = lazy(() => import('@/pages/Rating/LevelsBenefitsPage'));
const ProcessEligibilityPage = lazy(() => import('@/pages/Rating/ProcessEligibilityPage'));
const GreenCoLitePage = lazy(() => import('@/pages/Rating/GreenCoLitePage'));
const ApplyRegisterPage = lazy(() => import('@/pages/Rating/ApplyRegisterPage'));
const SustainabilityStrategyPage = lazy(() => import('@/pages/Solutions/SustainabilityStrategyPage'));
const NetZeroDecarbonisationPage = lazy(() => import('@/pages/Solutions/NetZeroDecarbonisationPage'));
const WaterWasteCircularityPage = lazy(() => import('@/pages/Solutions/WaterWasteCircularityPage'));
const LcaCarbonSupplyChainPage = lazy(() => import('@/pages/Solutions/LcaCarbonSupplyChainPage'));
const TrainingImplementationPage = lazy(() => import('@/pages/Solutions/TrainingImplementationPage'));
const CompaniesPage = lazy(() => import('@/pages/Companies/CompaniesPage'));
const ImpactDashboardPage = lazy(() => import('@/pages/Impact/ImpactDashboardPage'));
const RatedDirectoryPage = lazy(() => import('@/pages/Impact/RatedDirectoryPage'));
const SectorWiseImpactPage = lazy(() => import('@/pages/Impact/SectorWiseImpactPage'));
const SuccessStoriesPage = lazy(() => import('@/pages/Impact/SuccessStoriesPage'));
const AutoSupplyChainPage = lazy(() => import('@/pages/Initiatives/AutoSupplyChainPage'));
const MaterialsCircularityPage = lazy(() => import('@/pages/Initiatives/MaterialsCircularityPage'));
const GreenCoForumsPage = lazy(() => import('@/pages/Initiatives/GreenCoForumsPage'));
const MsmeSectorProgrammesPage = lazy(() => import('@/pages/Initiatives/MsmeSectorProgrammesPage'));
const ReportsGuidelinesPage = lazy(() => import('@/pages/Knowledge/ReportsGuidelinesPage'));
const CaseStudiesToolkitsPage = lazy(() => import('@/pages/Knowledge/CaseStudiesToolkitsPage'));
const BlogsExpertArticlesPage = lazy(() => import('@/pages/Knowledge/BlogsExpertArticlesPage'));
const VideosMediaPage = lazy(() => import('@/pages/Knowledge/VideosMediaPage'));
const SummitsAwardsPage = lazy(() => import('@/pages/Events/SummitsAwardsPage'));
const WorkshopsWebinarsPage = lazy(() => import('@/pages/Events/WorkshopsWebinarsPage'));
const TrainingCalendarPage = lazy(() => import('@/pages/Events/TrainingCalendarPage'));
const PastHighlightsPage = lazy(() => import('@/pages/Events/PastHighlightsPage'));
const ApplyRatingInvolvedPage = lazy(() => import('@/pages/GetInvolved/ApplyRatingInvolvedPage'));
const RequestConsultationPage = lazy(() => import('@/pages/GetInvolved/RequestConsultationPage'));
const PartnerParticipatePage = lazy(() => import('@/pages/GetInvolved/PartnerParticipatePage'));
const ContactTeamPage = lazy(() => import('@/pages/GetInvolved/ContactTeamPage'));
const ResourcesPage = lazy(() => import('@/pages/Resources/ResourcesPage'));
const EventsPage = lazy(() => import('@/pages/Events/EventsPage'));
const ContactPage = lazy(() => import('@/pages/Contact/ContactPage'));
const NotFoundPage = lazy(() => import('@/pages/NotFound/NotFoundPage'));

/**
 * Centralized application routing with route-level code splitting.
 */
export function AppRoutes() {
  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
        <Route element={<RootLayout />}>
          <Route path={ROUTES.HOME} element={<HomePage />} />
          <Route path={ROUTES.ABOUT} element={<AboutPage />} />
          <Route path={ROUTES.ABOUT_COUNCIL} element={<CouncilOverviewPage />} />
          <Route path={ROUTES.ABOUT_VISION_MISSION} element={<VisionMissionPage />} />
          <Route path={ROUTES.ABOUT_LEADERSHIP} element={<LeadershipGovernancePage />} />
          <Route path={ROUTES.ABOUT_CII_GBC} element={<CiiGbcPage />} />
          <Route path={ROUTES.RATING} element={<RatingPage />} />
          <Route path={ROUTES.RATING_FRAMEWORK} element={<FrameworkCriteriaPage />} />
          <Route path={ROUTES.RATING_LEVELS} element={<LevelsBenefitsPage />} />
          <Route path={ROUTES.RATING_PROCESS} element={<ProcessEligibilityPage />} />
          <Route path={ROUTES.RATING_LITE} element={<GreenCoLitePage />} />
          <Route path={ROUTES.RATING_APPLY} element={<ApplyRegisterPage />} />
          <Route path={ROUTES.SOLUTIONS_STRATEGY} element={<SustainabilityStrategyPage />} />
          <Route path={ROUTES.SOLUTIONS_NET_ZERO} element={<NetZeroDecarbonisationPage />} />
          <Route path={ROUTES.SOLUTIONS_WATER_WASTE} element={<WaterWasteCircularityPage />} />
          <Route path={ROUTES.SOLUTIONS_LCA_CARBON} element={<LcaCarbonSupplyChainPage />} />
          <Route path={ROUTES.SOLUTIONS_TRAINING} element={<TrainingImplementationPage />} />
          <Route path={ROUTES.COMPANIES} element={<CompaniesPage />} />
          <Route path={ROUTES.IMPACT_DASHBOARD} element={<ImpactDashboardPage />} />
          <Route path={ROUTES.IMPACT_DIRECTORY} element={<RatedDirectoryPage />} />
          <Route path={ROUTES.IMPACT_SECTOR_WISE} element={<SectorWiseImpactPage />} />
          <Route path={ROUTES.IMPACT_SUCCESS_STORIES} element={<SuccessStoriesPage />} />
          <Route path={ROUTES.INITIATIVES_AUTO_COALITION} element={<AutoSupplyChainPage />} />
          <Route path={ROUTES.INITIATIVES_CIRCULARITY} element={<MaterialsCircularityPage />} />
          <Route path={ROUTES.INITIATIVES_FORUMS} element={<GreenCoForumsPage />} />
          <Route path={ROUTES.INITIATIVES_MSME} element={<MsmeSectorProgrammesPage />} />
          <Route path={ROUTES.KNOWLEDGE_REPORTS} element={<ReportsGuidelinesPage />} />
          <Route path={ROUTES.KNOWLEDGE_CASE_STUDIES} element={<CaseStudiesToolkitsPage />} />
          <Route path={ROUTES.KNOWLEDGE_BLOGS} element={<BlogsExpertArticlesPage />} />
          <Route path={ROUTES.KNOWLEDGE_VIDEOS} element={<VideosMediaPage />} />
          <Route path={ROUTES.EVENTS_SUMMITS} element={<SummitsAwardsPage />} />
          <Route path={ROUTES.EVENTS_WORKSHOPS} element={<WorkshopsWebinarsPage />} />
          <Route path={ROUTES.EVENTS_TRAINING} element={<TrainingCalendarPage />} />
          <Route path={ROUTES.EVENTS_HIGHLIGHTS} element={<PastHighlightsPage />} />
          <Route path={ROUTES.GET_INVOLVED_APPLY} element={<ApplyRatingInvolvedPage />} />
          <Route path={ROUTES.GET_INVOLVED_CONSULTATION} element={<RequestConsultationPage />} />
          <Route path={ROUTES.GET_INVOLVED_PARTNER} element={<PartnerParticipatePage />} />
          <Route path={ROUTES.GET_INVOLVED_CONTACT} element={<ContactTeamPage />} />
          <Route path={ROUTES.RESOURCES} element={<ResourcesPage />} />
          <Route path={ROUTES.EVENTS} element={<EventsPage />} />
          <Route path={ROUTES.CONTACT} element={<ContactPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </Suspense>
  );
}
