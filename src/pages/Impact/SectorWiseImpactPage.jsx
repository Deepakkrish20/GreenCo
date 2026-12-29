import { useMemo, useState } from 'react';
import { ArrowRight, CheckCircle2, ExternalLink, Factory } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'motion/react';
import { Container } from '@/components/layout/Container';
import { Reveal } from '@/components/animations/Reveal';
import { BotanicalWaveBackdrop } from '@/components/about/AboutVisualBlocks';
import { PortalShowcaseHero } from '@/components/shared/PortalShowcaseHero';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { EXTERNAL_PORTALS } from '@/constants/navigation';
import { MOTION_EASE } from '@/constants/motion';
import { ROUTES } from '@/constants/routes';
import { RATED_COMPANIES_DIRECTORY } from '@/data/companies';
import { RATING_PAGE_DATA } from '@/data/rating';
import { SECTOR_PROPOSITIONS_DATA } from '@/data/subpages/impactSubpages';
import { cn } from '@/utils/cn';

/**
 * Interactive Sector Propositions & Impact page in deep botanical forest & mint,
 * letting Auto, Pharma, Cement, Steel, FMCG, and Railways/Aviation teams inspect
 * tailored GreenCo propositions and live rated pioneer units.
 */
export default function SectorWiseImpactPage() {
  const [activeSectorId, setActiveSectorId] = useState(SECTOR_PROPOSITIONS_DATA[0].id);
  const prefersReducedMotion = useReducedMotion();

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
      <PortalShowcaseHero
        eyebrow="Industry Impact • Tailored Sector Propositions"
        title="Sector-Wise Impact"
        accentLine="Sector-specific decarbonisation, resource intensity & supply-chain benchmarks."
        description="Explore tailored GreenCo sustainability propositions, focus parameters, and rated pioneer facilities across India’s flagship industrial and service sectors."
        breadcrumbLabel="Sector-wise impact"
        anchors={[
          { label: 'Interactive Sector Propositions', href: '#sector-selector' },
          { label: 'All 24 Eligible Sectors', href: '#covered-sectors' },
        ]}
        actions={
          <>
            <Button
              asChild
              size="lg"
              className="rounded-full bg-[#C7F9DF] px-6 font-semibold text-[#082D1E] hover:bg-white"
            >
              <Link to={ROUTES.IMPACT_DIRECTORY}>Search Full 1,201-Unit Registry</Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="rounded-full border-white/25 bg-transparent px-6 text-white hover:border-[#55E6A0] hover:bg-white/10 hover:text-white"
            >
              <a href="#sector-selector">Browse Sector Tracks</a>
            </Button>
          </>
        }
        spotlightCard={
          <div className="space-y-3 p-3">
            <div className="relative overflow-hidden rounded-[22px]">
              <video
                autoPlay
                muted
                loop
                playsInline
                poster="/images/hero-sustainable-facility.jpg"
                aria-label="Clean industrial sector operations across India"
                className="h-44 w-full object-cover"
              >
                <source src="/media/greenco-industry.mp4" type="video/mp4" />
              </video>
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#052116] via-transparent to-transparent" />
              <span className="absolute bottom-3 left-3 rounded-full border border-white/20 bg-[#052116]/80 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-widest text-[#7AF0B6]">
                {RATING_PAGE_DATA.eligibleSectors.length} Sectors Covered
              </span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {SECTOR_PROPOSITIONS_DATA.map((sec) => (
                <span
                  key={sec.id}
                  className="rounded-full border border-white/10 bg-white/[0.05] px-2.5 py-1 font-mono text-[10px] font-semibold text-[#C7F9DF]"
                >
                  {sec.label}
                </span>
              ))}
            </div>
          </div>
        }
      />

      {/* Interactive Sector Selector & Tailored Proposition */}
      <section
        id="sector-selector"
        className="relative overflow-hidden bg-surface-natural py-20 sm:py-24"
      >
        <BotanicalWaveBackdrop variant="light" />
        <Container size="wide" className="relative z-10 space-y-10">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <Reveal className="max-w-2xl space-y-2">
              <span className="inline-block font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-primary">
                Select Your Industry
              </span>
              <h2 className="font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
                Sector-Specific GreenCo Propositions
              </h2>
              <p className="text-sm leading-relaxed text-foreground-secondary sm:text-base">
                Tailored decarbonisation, resource efficiency, and supply-chain imperatives
                benchmarked under Version 3 Guidelines.
              </p>
            </Reveal>

            <div
              role="tablist"
              aria-label="Filter sustainability proposition by industry sector"
              className="flex flex-wrap gap-1.5 rounded-2xl border border-border bg-white p-1.5 shadow-xs"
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
                    className={cn(
                      'relative rounded-xl px-4 py-2 text-xs font-semibold transition-colors',
                      isSelected ? 'text-white' : 'text-foreground-secondary hover:text-forest'
                    )}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="sectorTabPill"
                        transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                        className="absolute inset-0 rounded-xl bg-[#0A3A28]"
                      />
                    )}
                    <span className="relative z-10">{sector.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <motion.div
            key={activeSector.id}
            role="tabpanel"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, ease: MOTION_EASE.standard }}
            className="grid grid-cols-1 gap-8 rounded-3xl border border-border bg-white p-6 shadow-sm sm:p-8 lg:grid-cols-12"
          >
            {/* Left: Narrative, Priorities, Focus Parameters & Direct CTAs */}
            <div className="space-y-6 lg:col-span-7">
              <div>
                <Badge variant="forest">{activeSector.label} Sector Proposition</Badge>
                <h2 className="mt-3 font-display text-2xl font-extrabold text-forest sm:text-3xl">
                  {activeSector.title}
                </h2>
                <p className="mt-1.5 text-sm font-semibold text-primary">{activeSector.tagline}</p>
                <p className="mt-3 text-sm leading-relaxed text-foreground-secondary sm:text-base">
                  {activeSector.summary}
                </p>
              </div>

              <div className="space-y-2.5 rounded-2xl border border-border bg-surface-natural p-5">
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-primary">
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
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-muted-foreground">
                  Core GreenCo Version 3 Parameters Targeted
                </span>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {activeSector.focusParams.map((param) => (
                    <span
                      key={param}
                      className="rounded-full border border-primary/25 bg-surface-natural px-3.5 py-1 text-xs font-semibold text-forest"
                    >
                      {param}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <Button asChild size="lg" className="rounded-full bg-[#0A3A28] hover:bg-primary">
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
              <div className="rounded-3xl bg-[#082E20] p-6 text-white shadow-lg">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-wider text-[#55E6A0]">
                    <Factory className="h-4 w-4" aria-hidden="true" />
                    Directory Footprint
                  </span>
                  <span className="rounded-full bg-[#C7F9DF] px-3 py-0.5 font-mono text-[11px] font-bold text-[#082D1E]">
                    {matchingUnits.length} Matched Entries
                  </span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-white/80">
                  {activeSector.pioneerNote}
                </p>
              </div>

              <div className="space-y-3">
                <span className="block font-mono text-xs font-bold uppercase tracking-wider text-primary">
                  Verified Rated Facilities Sample ({activeSector.label})
                </span>
                {sampleUnits.map((unit) => (
                  <div
                    key={unit.id}
                    className="flex items-center justify-between gap-3 rounded-2xl border border-border bg-surface-natural p-4 transition-colors hover:border-primary/40 hover:bg-surface-mist/40"
                  >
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
          </motion.div>
        </Container>
      </section>

      {/* Deep Forest Complete Sector Coverage Tags */}
      <section
        id="covered-sectors"
        className="relative overflow-hidden bg-[#082E20] py-20 text-white sm:py-24"
      >
        <BotanicalWaveBackdrop variant="dark" />
        <Container size="wide" className="relative z-10 space-y-10">
          <Reveal className="max-w-2xl space-y-2">
            <span className="inline-block font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#55E6A0]">
              Full Applicability Matrix
            </span>
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              All {RATING_PAGE_DATA.eligibleSectors.length} Covered Industrial & Service Sectors
            </h2>
            <p className="text-sm leading-relaxed text-white/75 sm:text-base">
              GreenCo evaluation guidelines are adapted for discrete manufacturing, heavy process
              industries, utilities, and service campuses.
            </p>
          </Reveal>

          <div className="flex flex-wrap gap-2.5">
            {RATING_PAGE_DATA.eligibleSectors.map((sector) => (
              <span
                key={sector}
                className="rounded-full border border-white/15 bg-white/[0.06] px-4 py-2 text-xs font-semibold text-[#C7F9DF]"
              >
                {sector}
              </span>
            ))}
          </div>

          <div className="flex flex-col justify-between gap-6 rounded-3xl border border-white/15 bg-white/[0.05] p-8 backdrop-blur-md lg:flex-row lg:items-center lg:p-10">
            <div className="max-w-2xl space-y-2">
              <span className="inline-block font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#55E6A0]">
                Proven Sector Outcomes
              </span>
              <h2 className="font-display text-2xl font-extrabold text-white sm:text-3xl">
                Read Structured Plant Case Studies & Annual Reports
              </h2>
              <p className="text-sm text-white/75 sm:text-base">
                Inspect how certified facilities converted GreenCo goals into energy, water, and
                cost gains.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button
                asChild
                size="lg"
                className="rounded-full bg-[#C7F9DF] px-6 font-semibold text-[#082D1E] hover:bg-white"
              >
                <Link to={ROUTES.IMPACT_SUCCESS_STORIES}>Success Stories & Case Studies</Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="rounded-full border-white/30 bg-transparent px-6 text-white hover:border-[#55E6A0] hover:bg-white/10 hover:text-white"
              >
                <Link to={ROUTES.IMPACT_DIRECTORY}>Search All 1,201 Facilities</Link>
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
