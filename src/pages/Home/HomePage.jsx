import { AboutGreenCoSection } from '@/components/sections/AboutGreenCoSection';
import { CertificationsAndServicesSection } from '@/components/sections/CertificationsAndServicesSection';
import { EventsAndResourcesSection } from '@/components/sections/EventsAndResourcesSection';
import { HeroSection } from '@/components/sections/HeroSection';
import { NationalFootprintSection } from '@/components/sections/NationalFootprintSection';
import { RatedCompaniesSection } from '@/components/sections/RatedCompaniesSection';
import { RatingFrameworkSection } from '@/components/sections/RatingFrameworkSection';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';

/**
 * Complete GreenCo Homepage assembling the approved bidirectional video hero
 * with all verified organizational, rating, impact, company, event, and CTA sections.
 */
export default function HomePage() {
  useDocumentTitle(
    'GreenCo Rating System',
    'CII GreenCo Rating System — Holistic environmental sustainability rating framework for manufacturing and service enterprises.'
  );

  return (
    <>
      <HeroSection />
      <AboutGreenCoSection />
      <RatingFrameworkSection />
      <NationalFootprintSection />
      <CertificationsAndServicesSection />
      <RatedCompaniesSection />
      <EventsAndResourcesSection />
    </>
  );
}
