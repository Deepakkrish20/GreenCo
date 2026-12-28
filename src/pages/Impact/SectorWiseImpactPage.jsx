import { useMemo, useState } from 'react';
import { ArrowRight, CheckCircle2, ExternalLink, Factory } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Container } from '@/components/layout/Container';
import { Section } from '@/components/layout/Section';
import { CTABanner } from '@/components/sections/CTABanner';
import { SectionHeading } from '@/components/sections/SectionHeading';
import { PageHeader } from '@/components/shared/PageHeader';
import { WaveHoverLayer } from '@/components/shared/WaveHoverLayer';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { EXTERNAL_PORTALS } from '@/constants/navigation';
import { ROUTES } from '@/constants/routes';
import { RATED_COMPANIES_DIRECTORY } from '@/data/companies';
import { RATING_PAGE_DATA } from '@/data/rating';
import { SECTOR_PROPOSITIONS_DATA } from '@/data/subpages/impactSubpages';

/**
 * Interactive Sector Propositions & Impact page allowing industry teams across
 * Auto, Pharma, Cement, Steel, FMCG & Paper, and Railways/Aviation to inspect
 * tailored GreenCo value propositions and live rated units in their sector.
 */
export default function SectorWiseImpactPage() {
  const [activeSectorId, setActiveSectorId] = useState(SECTOR_PROPOSITIONS_DATA[0].id);

  const activeSector =
    SECTOR_PROPOSITIONS_DATA.find((sec) => sec.id === activeSectorId) ||
    SECTOR_PROPOSITIONS_DATA[0];

  const matchingUnits = useMemo(() => {
    return RATED_COMPANIES_DIRECTORY.filter((row) => {
      const text = row.company.toLowerCase();
      return activeSector.directoryKeywords.some((kw) => text.includes(kw));
    });
  }, [activeSector]);

  const sampleUnits = matchingUnits.slice(0, 6);

  return (
    <>
      <PageHeader
        eyebrow="Industry Impact • Tailored Sector Propositions"
        title="Sector-Wise Impact"
        description="Explore tailored GreenCo sustainability propositions, focus parameters, and rated pioneer facilities across India’s flagship industrial and service sectors."
        breadcrumbLabel="Sector-wise impact"
        parentBreadcrumb={{ label: 'Industry Impact', to: ROUTES.COMPANIES }}
        anchors={[
          { label: 'Interactive Sector Propositions', href: '#sector-selector' },
          { label: 'All 24 Eligible Sectors', href: '#covered-sectors' },
        ]}
        actions={
          <Button asChild size="lg" variant="secondary" className="rounded-full">
            <Link to={ROUTES.IMPACT_DIRECTORY}>Search Full 1,201-Unit Registry</Link>
          </Button>
        }
      />

      {/* Interactive Sector Selector & Tailored Proposition */}
      <Section id="sector-selector" surface="white" spacing="lg">
        <Container size="wide" className="space-y-10">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeading
              eyebrow="Select Your Industry"
              title="Sector-Specific GreenCo Propositions"
              description="Tailored decarbonisation, resource efficiency, and supply-chain imperatives benchmarked under Version 3 Guidelines."
            />

            <div
              role="tablist"
              aria-label="Filter sustainability proposition by industry sector"
              className="flex flex-wrap gap-2"
            >
              {SECTOR_PROPOSITIONS_DATA.map((sector) => {
                const isSelected = sector.id === activeSector.id;
                return (
                  <button
                    key={sector.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveSectorId(sector.id)}
                    className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                      isSelected
                        ? 'bg-forest text-white shadow-xs'
                        : 'border border-border bg-surface-natural text-foreground-secondary hover:border-primary/40 hover:text-forest'
                    }`}
                  >
                    {sector.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div
            role="tabpanel"
            className="grid grid-cols-1 gap-8 rounded-3xl border border-border bg-surface-natural p-6 sm:p-8 lg:grid-cols-12"
          >
            {/* Left: Narrative, Priorities, Focus Parameters & Direct CTAs */}
            <div className="space-y-6 lg:col-span-7">
              <div>
                <Badge variant="forest">{activeSector.label} Sector Proposition</Badge>
                <h2 className="mt-3 font-display text-2xl font-bold text-forest sm:text-3xl">
                  {activeSector.title}
                </h2>
                <p className="mt-1.5 text-sm font-semibold text-primary">{activeSector.tagline}</p>
                <p className="mt-3 text-sm leading-relaxed text-foreground-secondary sm:text-base">
                  {activeSector.summary}
                </p>
              </div>

              <div className="space-y-2.5 rounded-2xl border border-border bg-white p-5">
                <span className="text-xs font-bold uppercase tracking-wider text-primary">
                  Key Environmental Priorities
                </span>
                <ul className="space-y-2">
                  {activeSector.priorities.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-foreground-secondary"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-foreground-muted">
                  Core GreenCo Version 3 Parameters Targeted
                </span>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {activeSector.focusParams.map((param) => (
                    <span
                      key={param}
                      className="rounded-full border border-primary/25 bg-white px-3.5 py-1 text-xs font-semibold text-forest"
                    >
                      {param}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <Button asChild size="lg" className="rounded-full">
                  <Link
                    to={`${ROUTES.GET_INVOLVED_CONSULTATION}?service=${encodeURIComponent(activeSector.consultationTopic)}`}
                  >
                    <span>Request {activeSector.label} Consultation</span>
                    <ArrowRight className="ml-1.5 h-4 w-4" aria-hidden="true" />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="rounded-full bg-white">
                  <a href={EXTERNAL_PORTALS.PORTAL_LOGIN} target="_blank" rel="noopener noreferrer">
                    <span>Apply for GreenCo Rating</span>
                    <ExternalLink className="ml-1.5 h-4 w-4" aria-hidden="true" />
                  </a>
                </Button>
              </div>
            </div>

            {/* Right: Verified Directory Matches & Pioneer Note */}
            <div className="space-y-5 lg:col-span-5">
              <div className="rounded-2xl border border-border bg-[#12261A] p-6 text-white">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#4ADE80]">
                    <Factory className="h-4 w-4" aria-hidden="true" />
                    Directory Footprint
                  </span>
                  <Badge variant="emerald">{matchingUnits.length} Matched Entries</Badge>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-white/85">
                  {activeSector.pioneerNote}
                </p>
              </div>

              <div className="space-y-3">
                <span className="block text-xs font-bold uppercase tracking-wider text-primary">
                  Verified Rated Facilities Sample ({activeSector.label})
                </span>
                {sampleUnits.map((unit) => (
                  <div
                    key={unit.id}
                    className="group wave-hover-card relative flex items-center justify-between gap-3 overflow-hidden rounded-2xl border border-border bg-white p-4 shadow-xs"
                  >
                    <WaveHoverLayer />
                    <div className="min-w-0">
                      <p className="truncate font-display text-sm font-bold text-forest">
                        {unit.company}
                      </p>
                      <p className="text-xs text-foreground-secondary">
                        {unit.location} {unit.state ? `• ${unit.state}` : ''} ({unit.awardDate})
                      </p>
                    </div>
                    <Badge variant="mint" className="shrink-0">
                      {unit.level}
                    </Badge>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* Complete Sector Coverage Tags */}
      <Section
        id="covered-sectors"
        surface="natural"
        spacing="lg"
        className="border-t border-border"
      >
        <Container size="wide" className="space-y-10">
          <SectionHeading
            eyebrow="Full Applicability Matrix"
            title={`All ${RATING_PAGE_DATA.eligibleSectors.length} Covered Industrial & Service Sectors`}
            description="GreenCo evaluation guidelines are adapted for discrete manufacturing, heavy process industries, utilities, and service campuses."
          />

          <div className="flex flex-wrap gap-2.5">
            {RATING_PAGE_DATA.eligibleSectors.map((sector) => (
              <span
                key={sector}
                className="rounded-full border border-border bg-white px-4 py-2 text-xs font-semibold text-forest shadow-xs"
              >
                {sector}
              </span>
            ))}
          </div>

          <CTABanner
            variant="forest"
            eyebrow="Proven Sector Outcomes"
            title="Read Structured Plant Case Studies & Annual Reports"
            description="Inspect how certified facilities converted GreenCo goals into energy, water, and cost gains."
            primaryAction={{
              label: 'Success Stories & Case Studies',
              to: ROUTES.IMPACT_SUCCESS_STORIES,
            }}
            secondaryAction={{
              label: 'Search All 1,201 Facilities',
              to: ROUTES.IMPACT_DIRECTORY,
            }}
          />
        </Container>
      </Section>
    </>
  );
}
