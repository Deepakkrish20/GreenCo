import { useState } from 'react';
import { Award, CheckCircle2, Compass, Eye, Flag, Layers } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Container } from '@/components/layout/Container';
import { ParallaxFrame } from '@/components/animations/ParallaxFrame';
import { Reveal } from '@/components/animations/Reveal';
import { AboutVisualHero } from '@/components/about/AboutVisualHero';
import {
  AboutNextBanner,
  BotanicalWaveBackdrop,
  VisualStatRing,
} from '@/components/about/AboutVisualBlocks';
import { MOTION_EASE, MOTION_VIEWPORT } from '@/constants/motion';
import { ROUTES } from '@/constants/routes';
import { ABOUT_GREENCO_DATA } from '@/data/home';
import { ABOUT_SUBPAGES } from '@/data/subpages/aboutSubpages';
import { cn } from '@/utils/cn';

const JOURNEY_ERAS = [
  {
    id: '2011',
    era: '2011',
    badge: 'Founding Genesis',
    title: 'World-First Facility Life-Cycle Standard Launched',
    detail:
      'Launched CII GreenCo Rating System by CII–Godrej GBC after extensive consultation with 120 industry and environmental domain experts.',
    image: '/images/hero-sustainable-facility.jpg',
    metrics: [
      { label: 'Consulted Experts', value: '120 Specialists' },
      { label: 'Framework Scale', value: '10 Ecological Domains' },
    ],
  },
  {
    id: '2012-2016',
    era: '2012–2016',
    badge: 'Industrial Pioneers',
    title: 'Cross-Sector Adoption Across Flagship Facilities',
    detail:
      'First wave of landmark industrial and aviation leaders achieved top ratings: Kempegowda International Airport, ITC PSPD, Godrej & Boyce, Brakes India, HUL, and ACC Cement.',
    image: '/images/rated/1.jpg',
    metrics: [
      { label: 'Pioneer Sectors', value: 'Manufacturing & Aviation' },
      { label: 'Benchmark Tier', value: 'Gold to Platinum' },
    ],
  },
  {
    id: '2018-2021',
    era: '2018–2021',
    badge: 'National Expansion',
    title: '102+ Indian Railways Units, Version 3 & State MoUs',
    detail:
      'Expanded nationwide across Indian Railway workshops & production units, released Version 3 Reference Guidelines, and formalized KSPCB & RSPCB regulatory partnerships.',
    image: '/images/rated/3.jpg',
    metrics: [
      { label: 'Railway Units Certified', value: '102+ Facilities' },
      { label: 'State Alliances', value: 'RSPCB & KSPCB MoUs' },
    ],
  },
  {
    id: '2022-2026',
    era: '2022–2026',
    badge: 'Net-Zero Horizon',
    title: 'Specialized Decarbonization & 1,201+ Rated Entries',
    detail:
      'Introduced specialized Net Zero Operational Carbon, Water Neutrality, and Zero Waste to Landfill certifications alongside 1,201+ recorded facility entries and ₹5,136 Cr savings.',
    image: '/images/rated/9.jpg',
    metrics: [
      { label: 'Directory Record', value: '1,201+ Entries' },
      { label: 'Verified Savings', value: '₹5,136 Cr Cumulative' },
    ],
  },
];

export default function VisionMissionPage() {
  const pageData = ABOUT_SUBPAGES.visionMission;
  const pillars = ABOUT_GREENCO_DATA.pillars;
  const purpose = pillars.find((p) => p.key === 'purpose');
  const vision = pillars.find((p) => p.key === 'vision');
  const mission = pillars.find((p) => p.key === 'mission');
  const strategy = pillars.find((p) => p.key === 'strategy');

  const [selectedEraId, setSelectedEraId] = useState(JOURNEY_ERAS[0].id);
  const prefersReducedMotion = useReducedMotion();

  const currentEra = JOURNEY_ERAS.find((e) => e.id === selectedEraId) || JOURNEY_ERAS[0];

  return (
    <>
      <AboutVisualHero
        eyebrow={pageData.eyebrow}
        title={pageData.title}
        accentLine="Make India one of the Global Leaders in Green Businesses."
        description={pageData.description}
        breadcrumbLabel={pageData.breadcrumbLabel}
        parentBreadcrumb={pageData.parentBreadcrumb}
        vignettes={[
          {
            type: 'video',
            src: '/media/greenco-wind.mp4',
            alt: 'Zero-carbon renewable wind power generation',
          },
          {
            type: 'video',
            src: '/media/greenco-hero.mp4',
            alt: 'Utility-scale solar energy infrastructure',
          },
          {
            src: '/images/hero-sustainable-facility.jpg',
            alt: 'GreenCo sustainable manufacturing campus overview',
            caption: '2011 → 2026',
          },
        ]}
      />

      {/* Visual Stage 1: Guiding Compass Architectural Bento (Purpose, Vision, Mission, Strategy) */}
      <section id="about-stage" className="relative overflow-hidden bg-white py-20 sm:py-24">
        <Container size="wide" className="space-y-12">
          <Reveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="inline-block font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-primary">
                Guiding Pillars
              </span>
              <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
                Purpose, Vision, Mission & Strategy
              </h2>
            </div>
            <p className="max-w-md text-sm text-foreground-secondary">
              Measure • Improve • Transform — uniting ecological stewardship with competitive
              industrial performance.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Hero Purpose Tile with Photography & Geometric Compass */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={MOTION_VIEWPORT}
              transition={{ duration: 0.5, ease: MOTION_EASE.standard }}
              className="relative overflow-hidden rounded-[28px] bg-[#0A3A28] p-8 text-white shadow-xl lg:col-span-5 lg:p-10"
            >
              <ParallaxFrame
                distancePercent={8}
                className="pointer-events-none absolute inset-0 opacity-30"
              >
                <img
                  src="/images/hero-sustainable-facility.jpg"
                  alt=""
                  className="h-full w-full object-cover"
                />
              </ParallaxFrame>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#062417] via-[#0A3A28]/80 to-[#0A3A28]/60"
              />
              <div className="relative z-10 flex h-full flex-col justify-between gap-10">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 rounded-full border border-[#55E6A0]/35 bg-[#55E6A0]/15 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-widest text-[#7AF0B6]">
                    <Compass className="h-3.5 w-3.5" aria-hidden="true" />
                    North Star Purpose
                  </span>
                  <span className="font-mono text-xs text-white/50">01</span>
                </div>

                <div>
                  <h3 className="font-display text-2xl font-extrabold leading-tight text-white sm:text-3xl">
                    {purpose?.text}
                  </h3>
                  <div className="mt-6 rounded-2xl border border-white/15 bg-white/[0.08] p-4 backdrop-blur-md">
                    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#55E6A0]">
                      <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                      {vision?.label}
                    </div>
                    <p className="mt-1.5 text-sm leading-relaxed text-white/90">{vision?.text}</p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right Column: Mission Card + 3-Pronged Strategy Grid */}
            <div className="flex flex-col gap-6 lg:col-span-7">
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={MOTION_VIEWPORT}
                transition={{ duration: 0.5, delay: 0.08, ease: MOTION_EASE.standard }}
                className="rounded-[26px] border border-border bg-surface-natural p-7 shadow-xs sm:p-8"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-widest text-primary">
                    <Flag className="h-3.5 w-3.5" aria-hidden="true" />
                    {mission?.label}
                  </span>
                  <span className="font-mono text-xs font-semibold text-muted-foreground">02</span>
                </div>
                <p className="mt-3 font-display text-xl font-bold leading-snug text-foreground sm:text-2xl">
                  {mission?.text}
                </p>
              </motion.div>

              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={MOTION_VIEWPORT}
                transition={{ duration: 0.5, delay: 0.14, ease: MOTION_EASE.standard }}
                className="flex-1 rounded-[26px] border border-border bg-white p-7 shadow-sm sm:p-8"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-widest text-primary">
                    <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                    Three-Pronged Strategic Action
                  </span>
                  <span className="font-mono text-xs font-semibold text-muted-foreground">03</span>
                </div>
                <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
                  {(strategy?.points || []).map((pt, idx) => (
                    <div
                      key={pt}
                      className="rounded-2xl border border-border bg-surface-natural p-4 transition-all hover:border-primary/40 hover:bg-surface-mist"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-xs font-bold text-primary">0{idx + 1}</span>
                        <CheckCircle2 className="h-4 w-4 text-primary" aria-hidden="true" />
                      </div>
                      <p className="mt-3 text-sm font-medium leading-snug text-foreground">{pt}</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </Container>
      </section>

      {/* Visual Stage 2: Verified National Footprint Rings */}
      <section className="relative overflow-hidden bg-surface-natural py-16 sm:py-20">
        <BotanicalWaveBackdrop variant="light" />
        <Container size="wide" className="relative z-10 space-y-8">
          <Reveal className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <span className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-primary">
                Verified Footprint Milestones
              </span>
              <h2 className="mt-1 font-display text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
                Quantified Industrial Scale Across India
              </h2>
            </div>
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-white px-4 py-1.5 text-xs font-semibold text-forest">
              <Award className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
              Verified CII GreenCo Registry
            </div>
          </Reveal>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                value: '2011',
                label: 'GreenCo Rating Launched',
                helper: 'CII–Godrej GBC, Hyderabad',
                pct: 72,
              },
              {
                value: '1,500+',
                label: 'Companies Working on GreenCo',
                helper: 'Active pipeline & assessments',
                pct: 92,
              },
              {
                value: '1,000+',
                label: 'GreenCo Rated Companies',
                helper: 'Bronze to Platinum+ certified',
                pct: 84,
              },
              {
                value: '₹5,136 Cr',
                label: 'Verified Cumulative Savings',
                helper: 'Achieved by GreenCo companies',
                pct: 95,
              },
            ].map((stat, idx) => (
              <VisualStatRing
                key={stat.label}
                value={stat.value}
                label={stat.label}
                helper={stat.helper}
                percent={stat.pct}
                index={idx}
              />
            ))}
          </div>
        </Container>
      </section>

      {/* Visual Stage 3: Deep Forest Interactive Milestone Timeline */}
      <section className="relative overflow-hidden bg-[#082D1E] py-20 text-white sm:py-24">
        <BotanicalWaveBackdrop variant="dark" />
        <Container size="wide" className="relative z-10 space-y-10">
          <Reveal className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <span className="inline-block font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#55E6A0]">
                Institutional Journey
              </span>
              <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                From 2011 Launch to National Standard
              </h2>
            </div>

            {/* Era Stepper Pills */}
            <div
              role="tablist"
              aria-label="GreenCo historical timeline"
              className="flex flex-wrap gap-2 rounded-2xl border border-white/15 bg-white/[0.05] p-1.5 backdrop-blur-md"
            >
              {JOURNEY_ERAS.map((item) => {
                const active = item.id === selectedEraId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedEraId(item.id)}
                    className={cn(
                      'relative rounded-xl px-4 py-2 font-mono text-xs font-bold transition-colors',
                      active ? 'text-[#082D1E]' : 'text-white/75 hover:text-white'
                    )}
                  >
                    {active && (
                      <motion.span
                        layoutId="journeyEraTab"
                        transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                        className="absolute inset-0 rounded-xl bg-[#C7F9DF]"
                      />
                    )}
                    <span className="relative z-10">{item.era}</span>
                  </button>
                );
              })}
            </div>
          </Reveal>

          <AnimatePresence mode="wait">
            <motion.div
              key={currentEra.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: -12 }}
              transition={{ duration: 0.3, ease: MOTION_EASE.standard }}
              className="grid grid-cols-1 items-center gap-8 rounded-[32px] border border-white/15 bg-white/[0.06] p-6 backdrop-blur-md lg:grid-cols-12 lg:p-10"
            >
              <div className="overflow-hidden rounded-2xl border border-white/15 lg:col-span-5">
                <img
                  src={currentEra.image}
                  alt={currentEra.title}
                  className="h-64 w-full object-cover sm:h-72"
                />
              </div>

              <div className="space-y-6 lg:col-span-7">
                <div className="flex items-center gap-3">
                  <span className="rounded-full bg-[#55E6A0]/20 px-3 py-1 font-mono text-xs font-bold text-[#7AF0B6]">
                    {currentEra.era}
                  </span>
                  <span className="text-xs font-semibold uppercase tracking-widest text-white/60">
                    {currentEra.badge}
                  </span>
                </div>

                <h3 className="font-display text-2xl font-extrabold text-white sm:text-3xl">
                  {currentEra.title}
                </h3>

                <p className="text-sm leading-relaxed text-white/80 sm:text-base">
                  {currentEra.detail}
                </p>

                <div className="grid grid-cols-1 gap-4 pt-2 sm:grid-cols-2">
                  {currentEra.metrics.map((m) => (
                    <div
                      key={m.label}
                      className="rounded-2xl border border-white/10 bg-[#052116]/70 px-5 py-4"
                    >
                      <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#55E6A0]">
                        {m.label}
                      </div>
                      <div className="mt-1 font-display text-lg font-bold text-white">
                        {m.value}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </Container>
      </section>

      <AboutNextBanner
        eyebrow={pageData.cta.eyebrow}
        title={pageData.cta.title}
        description={pageData.cta.description}
        primaryAction={{ label: 'Framework & Criteria', to: ROUTES.RATING_FRAMEWORK }}
        secondaryAction={{ label: 'Impact Dashboard', to: ROUTES.IMPACT_DASHBOARD }}
      />
    </>
  );
}
