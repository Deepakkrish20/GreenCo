import { CheckCircle2, Droplets, Factory, Leaf, TrendingUp, Zap } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { Container } from '@/components/layout/Container';
import { Reveal } from '@/components/animations/Reveal';
import { BotanicalWaveBackdrop, VisualStatRing } from '@/components/about/AboutVisualBlocks';
import { RatingEditorialHero, RatingNextBanner } from '@/components/rating/RatingVisualBlocks';
import { EXTERNAL_PORTALS } from '@/constants/navigation';
import { MOTION_EASE, MOTION_VIEWPORT } from '@/constants/motion';
import { ROUTES } from '@/constants/routes';
import { RATING_SUBPAGES } from '@/data/subpages/ratingSubpages';

const LITE_PILLARS = [
  {
    code: 'FOCUS 01',
    icon: Zap,
    title: 'Energy Efficiency & Utilities',
    summary:
      'Streamlined audit of motors, compressors, lighting, specific energy consumption, and clean power adoption.',
  },
  {
    code: 'FOCUS 02',
    icon: Droplets,
    title: 'Water & Waste Stewardship',
    summary:
      'Practical water metering, rainwater harvesting, effluent recycling, and systematic solid waste segregation.',
  },
  {
    code: 'FOCUS 03',
    icon: Leaf,
    title: 'GHG & Material Conservation',
    summary:
      'Baseline operational emissions tracking, scrap minimization, packaging optimization, and regulatory readiness.',
  },
];

const MSME_ADVANTAGES = [
  'Lowers monthly electricity, fuel, water, and raw material utility bills.',
  'Qualifies tier-2 & tier-3 vendors for OEM green supply-chain sourcing criteria.',
  'Streamlines Pollution Control Board environmental compliance readiness.',
  'Builds internal technical capability through CII-Godrej GBC orientation and facilitation.',
];

export default function GreenCoLitePage() {
  const pageData = RATING_SUBPAGES.greencoLite;
  const prefersReducedMotion = useReducedMotion();

  return (
    <>
      <RatingEditorialHero
        eyebrow={pageData.eyebrow}
        title={pageData.title}
        accentLine="Streamlined 1,000-point sustainability pathway engineered for Indian MSMEs."
        description={pageData.description}
        breadcrumbLabel={pageData.breadcrumbLabel}
        parentBreadcrumb={pageData.parentBreadcrumb}
        action={{
          label: 'Apply / Register Facility',
          href: EXTERNAL_PORTALS.PORTAL_LOGIN,
          external: true,
        }}
        secondaryAction={{
          label: 'Request SME Consultation',
          to: `${ROUTES.CONTACT}?service=GreenCo%20Lite%20Rating`,
          external: false,
        }}
        metrics={[
          { value: '150+', label: 'SMEs Working on Rating' },
          { value: '120+', label: 'GreenCo Rated SMEs' },
          { value: '₹35M / yr', label: 'Annual SME Savings' },
        ]}
        showcaseTitle="MSME Progression Track"
        showcaseBadge="Bronze → Platinum"
      >
        <div className="space-y-3">
          {[
            { label: 'Active MSME Pipeline', pct: '88%', value: '150+ Units' },
            { label: 'Certified GreenCo SMEs', pct: '78%', value: '120+ Units' },
            { label: 'Scaled Benchmark Score', pct: '100%', value: '1,000 Pts' },
          ].map((bar) => (
            <div key={bar.label} className="space-y-1.5 text-xs">
              <div className="flex items-center justify-between text-white/90">
                <span>{bar.label}</span>
                <span className="font-mono font-bold text-[#55E6A0]">{bar.value}</span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-white/10">
                <div className="h-full rounded-full bg-[#4FE39C]" style={{ width: bar.pct }} />
              </div>
            </div>
          ))}
        </div>
      </RatingEditorialHero>

      {/* Visual Stage 1: Shop-Floor Action Reel & 4 Verified MSME Gauges */}
      <section className="relative overflow-hidden bg-surface-natural py-20 sm:py-24">
        <BotanicalWaveBackdrop variant="light" />
        <Container size="wide" className="relative z-10 space-y-12">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            {/* Left Live Shop-Floor Video Card */}
            <Reveal className="lg:col-span-5">
              <div className="overflow-hidden rounded-[28px] border border-border bg-[#0A3A28] p-4 text-white shadow-xl">
                <div className="relative overflow-hidden rounded-2xl">
                  <video
                    autoPlay
                    muted
                    loop
                    playsInline
                    poster="/images/hero-sustainable-facility.jpg"
                    aria-label="Clean MSME industrial manufacturing operations"
                    className="h-64 w-full object-cover sm:h-72"
                  >
                    <source src="/media/greenco-industry.mp4" type="video/mp4" />
                  </video>
                  <div className="absolute inset-0 bg-gradient-to-t from-[#062417] via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                    <span className="inline-flex items-center gap-2 rounded-full bg-[#062417]/85 px-3 py-1 font-mono text-[10px] font-bold text-[#7AF0B6]">
                      <Factory className="h-3.5 w-3.5" aria-hidden="true" />
                      PRACTICAL MSME IMPLEMENTATION
                    </span>
                  </div>
                </div>

                <div className="mt-4 rounded-2xl border border-white/10 bg-white/[0.05] p-4 text-xs leading-relaxed text-white/80">
                  Engineered for Micro, Small & Medium Enterprises to unlock shop-floor ROI while
                  meeting Tier-1 OEM green supply chain standards.
                </div>
              </div>
            </Reveal>

            {/* Right Crisp Copy + 4 Animated Gauges */}
            <div className="space-y-8 lg:col-span-7">
              <Reveal className="space-y-2">
                <span className="inline-block font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-primary">
                  Simplified Standard
                </span>
                <h2 className="font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
                  Scaling Down Complexity Into Practical Shop-Floor Action
                </h2>
                <p className="text-sm leading-relaxed text-foreground-secondary sm:text-base">
                  Preserves GreenCo’s structured rigor while keeping resource tracking practical for
                  first-time entrants and Tier-2/Tier-3 industrial suppliers.
                </p>
              </Reveal>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {[
                  {
                    value: '150+',
                    label: 'SMEs Working on Rating',
                    helper: 'Verified national MSME adoption',
                    pct: 86,
                  },
                  {
                    value: '120+',
                    label: 'GreenCo Rated SMEs',
                    helper: 'Manufacturing & supplier units',
                    pct: 76,
                  },
                  {
                    value: '₹35M / yr',
                    label: 'SME Annual Savings',
                    helper: 'Recurring resource cost savings',
                    pct: 92,
                  },
                  {
                    value: '1,000 Pts',
                    label: 'Scaled Score Basis',
                    helper: 'Bronze up to Lite Platinum',
                    pct: 100,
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
            </div>
          </div>
        </Container>
      </section>

      {/* Visual Stage 2: Deep Forest Focus Pillars & Shop-Floor Advantage Strip */}
      <section className="relative overflow-hidden bg-[#083121] py-20 text-white sm:py-24">
        <BotanicalWaveBackdrop variant="dark" />
        <Container size="wide" className="relative z-10 space-y-12">
          <Reveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="inline-block font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#55E6A0]">
                Core Focus Areas
              </span>
              <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                Core Evaluation Scope & MSME Advantage
              </h2>
            </div>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-4 py-1.5 text-xs text-white/85">
              <TrendingUp className="h-3.5 w-3.5 text-[#55E6A0]" aria-hidden="true" />
              High-ROI Resource Optimization
            </span>
          </Reveal>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {LITE_PILLARS.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <motion.article
                  key={pillar.code}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={MOTION_VIEWPORT}
                  transition={{ duration: 0.45, delay: idx * 0.08, ease: MOTION_EASE.standard }}
                  whileHover={prefersReducedMotion ? undefined : { y: -5 }}
                  className="rounded-3xl border border-white/15 bg-white/[0.06] p-7 backdrop-blur-sm transition-colors hover:border-[#55E6A0]/55 hover:bg-white/[0.1]"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#55E6A0]">
                      {pillar.code}
                    </span>
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#55E6A0]/15 text-[#7AF0B6]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                  </div>
                  <h3 className="mt-4 font-display text-xl font-bold text-white">{pillar.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-white/75">{pillar.summary}</p>
                </motion.article>
              );
            })}
          </div>

          <div className="grid grid-cols-1 gap-4 rounded-3xl border border-white/15 bg-white/[0.04] p-7 backdrop-blur-md sm:grid-cols-2 lg:grid-cols-4">
            {MSME_ADVANTAGES.map((adv) => (
              <div key={adv} className="flex items-start gap-3">
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#4FE39C]"
                  aria-hidden="true"
                />
                <p className="text-xs leading-relaxed text-white/85 sm:text-sm">{adv}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <RatingNextBanner
        eyebrow={pageData.cta.eyebrow}
        title={pageData.cta.title}
        description={pageData.cta.description}
        primaryAction={{
          label: 'Apply / Register Facility',
          href: EXTERNAL_PORTALS.PORTAL_LOGIN,
          external: true,
        }}
        secondaryAction={{
          label: 'Contact Technical Desk',
          to: `${ROUTES.CONTACT}?service=GreenCo%20Lite%20Rating`,
        }}
      />
    </>
  );
}
