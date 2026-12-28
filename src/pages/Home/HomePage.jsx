import { AboutGreenCoSection } from '@/components/sections/AboutGreenCoSection';
import { CertificationsAndServicesSection } from '@/components/sections/CertificationsAndServicesSection';
import { CollectiveActionSection } from '@/components/sections/CollectiveActionSection';
import { EventsAndResourcesSection } from '@/components/sections/EventsAndResourcesSection';
import { HeroSection } from '@/components/sections/HeroSection';
import { NationalFootprintSection } from '@/components/sections/NationalFootprintSection';
import { RatedCompaniesSection } from '@/components/sections/RatedCompaniesSection';
import { RatingFrameworkSection } from '@/components/sections/RatingFrameworkSection';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';

/**
 * Complete GreenCo Homepage ordered strictly to the 8-step conversion strategy:
 * 01 Hero -> 02 GreenCo at a Glance -> 03 Discover GreenCo -> 04 Our Solutions
 * -> 05 Collective Action -> 06 Success Stories -> 07/08 Knowledge, Events & Conversion.
 */
export default function HomePage() {
  useDocumentTitle(
    'CII GreenCo Rating System',
    'Making Indian industry greener, smarter and more competitive — CII GreenCo Council & GreenCo Rating System.'
  );

  return (
    <>
      <HeroSection />
      <NationalFootprintSection />
      <AboutGreenCoSection />
      <RatingFrameworkSection />
      <CertificationsAndServicesSection />
      <CollectiveActionSection />
      <RatedCompaniesSection />
      <EventsAndResourcesSection />
    </>
  );
}
