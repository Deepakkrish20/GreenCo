import { useState } from 'react';
import { Award, CheckCircle2, Compass, ShieldCheck, Sparkles, TrendingUp } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Container } from '@/components/layout/Container';
import { Reveal } from '@/components/animations/Reveal';
import { BotanicalWaveBackdrop } from '@/components/about/AboutVisualBlocks';
import { RatingEditorialHero, RatingNextBanner } from '@/components/rating/RatingVisualBlocks';
import { EXTERNAL_PORTALS } from '@/constants/navigation';
import { MOTION_EASE, MOTION_VIEWPORT } from '@/constants/motion';
import { ROUTES } from '@/constants/routes';
import { RATING_PAGE_DATA } from '@/data/rating';
import { RATING_SUBPAGES } from '@/data/subpages/ratingSubpages';
import { cn } from '@/utils/cn';

const TIER_DETAILS = [
  {
    tier: 'Bronze',
    threshold: '350 – 449 pts',
    percent: 45,
    scope: 'Foundational transition toward life-cycle environmental performance.',
    rspcbFee: '5% Reduction',
    rspcbExtension: '+1 Year with Auto-Renewal*',
    barColor: 'bg-amber-600',
  },
  {
    tier: 'Silver',
    threshold: '450 – 549 pts',
    percent: 58,
    scope: 'Strong environmental management systems and resource operational maturity.',
    rspcbFee: '10% Reduction',
    rspcbExtension: '+1 Year with Auto-Renewal*',
    barColor: 'bg-slate-400',
  },
  {
    tier: 'Gold',
    threshold: '550 – 649 pts',
    percent: 72,
    scope: 'Advanced resource conservation, energy efficiency, and GHG abatement.',
    rspcbFee: '25% Reduction',
    rspcbExtension: '+1 Year with Auto-Renewal*',
    barColor: 'bg-amber-400',
  },
  {
    tier: 'Platinum',
    threshold: '650 – 749 pts',
    percent: 86,
    scope: 'Benchmark holistic life-cycle environmental excellence across operations.',
    rspcbFee: '50% Reduction',
    rspcbExtension: '+1 Year with Auto-Renewal*',
    barColor: 'bg-emerald-400',
  },
  {
    tier: 'Platinum+',
    threshold: '750+ pts',
    percent: 98,
    scope: 'Highest distinction reserved for world-class Indian sustainability leaders.',
    rspcbFee: 'Apex Distinction',
    rspcbExtension: 'Highest State & National Recognition',
    barColor: 'bg-[#4FE39C]',
  },
];

export default function LevelsBenefitsPage() {
  const pageData = RATING_SUBPAGES.levelsBenefits;
  const { benefits, statePrograms } = RATING_PAGE_DATA;
  const [selectedTier, setSelectedTier] = useState(TIER_DETAILS[4].tier);
  const prefersReducedMotion = useReducedMotion();

  const currentTier = TIER_DETAILS.find((t) => t.tier === selectedTier) || TIER_DETAILS[4];
  const radius = 50;
  const circumference = 2 * Math.PI * radius;
  const strokeOffset = circumference - (circumference * currentTier.percent) / 100;

  return (
    <>
      <RatingEditorialHero
        eyebrow={pageData.eyebrow}
        title={pageData.title}
        accentLine="Five progressive tiers rewarding performance from 350 to 750+ points."
        description={pageData.description}
        breadcrumbLabel={pageData.breadcrumbLabel}
        parentBreadcrumb={pageData.parentBreadcrumb}
        action={{
          label: 'Apply for GreenCo Rating',
          href: EXTERNAL_PORTALS.PORTAL_LOGIN,
          external: true,
        }}
        secondaryAction={{
          label: 'Process, Eligibility & FAQs',
          to: ROUTES.RATING_PROCESS,
          external: false,
        }}
        metrics={[
          { value: '5 Tiers', label: 'Bronze to Platinum+' },
          { value: 'Up to 50%', label: 'RSPCB Fee Reduction' },
          { value: '+1 Year', label: 'SPCB Consent Auto-Renewal*' },
        ]}
        showcaseTitle="Tier Threshold Ladder"
        showcaseBadge="3-Year Award"
      >
        <div className="space-y-2.5">
          {TIER_DETAILS.map((item) => (
            <div
              key={item.tier}
              className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.05] px-3.5 py-2.5 text-xs"
            >
              <div className="flex items-center gap-2.5">
                <span
                  className={cn('h-2.5 w-2.5 rounded-full', item.barColor)}
                  aria-hidden="true"
                />
                <span className="font-display font-bold text-white">{item.tier}</span>
              </div>
              <span className="font-mono text-[11px] font-semibold text-[#7AF0B6]">
                {item.threshold}
              </span>
            </div>
          ))}
        </div>
      </RatingEditorialHero>

      {/* Visual Stage 1: Interactive 5-Tier Achievement Ladder & Regulatory Fee Matrix */}
      <section className="relative overflow-hidden bg-surface-natural py-20 sm:py-24">
        <BotanicalWaveBackdrop variant="light" />
        <Container size="wide" className="relative z-10 space-y-10">
          <Reveal className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div>
              <span className="inline-block font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-primary">
                Score Bands & Incentives
              </span>
              <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
                Bronze to Platinum+ Hierarchy Explorer
              </h2>
            </div>
            <p className="max-w-md text-sm text-foreground-secondary">
              Select any tier to inspect minimum score threshold, environmental scope, and linked
              State Pollution Control Board incentives.
            </p>
          </Reveal>

          {/* Interactive 5-Tier Pill Selector */}
          <div
            role="tablist"
            aria-label="GreenCo rating levels"
            className="grid grid-cols-2 gap-3 sm:grid-cols-5"
          >
            {TIER_DETAILS.map((item) => {
              const active = item.tier === selectedTier;
              return (
                <button
                  key={item.tier}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedTier(item.tier)}
                  className={cn(
                    'relative rounded-2xl border p-4 text-left transition-colors',
                    active
                      ? 'border-transparent text-white shadow-lg'
                      : 'border-border bg-white text-foreground hover:border-primary/40'
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="tierExplorerTab"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-2xl bg-[#0A3A28]"
                    />
                  )}
                  <div className="relative z-10">
                    <div
                      className={cn(
                        'font-mono text-[11px] font-bold',
                        active ? 'text-[#55E6A0]' : 'text-primary'
                      )}
                    >
                      {item.threshold}
                    </div>
                    <div className="mt-1 font-display text-lg font-extrabold">{item.tier}</div>
                  </div>
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={currentTier.tier}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: MOTION_EASE.standard }}
              className="grid grid-cols-1 items-center gap-8 rounded-3xl border border-border bg-white p-8 shadow-sm lg:grid-cols-12"
            >
              {/* Animated Score Ring */}
              <div className="flex items-center gap-6 lg:col-span-5">
                <div className="relative flex h-32 w-32 shrink-0 items-center justify-center">
                  <svg
                    viewBox="0 0 120 120"
                    className="h-full w-full -rotate-90"
                    aria-hidden="true"
                  >
                    <circle
                      cx="60"
                      cy="60"
                      r={radius}
                      fill="none"
                      strokeWidth="10"
                      stroke="hsl(138 38% 92%)"
                    />
                    <motion.circle
                      cx="60"
                      cy="60"
                      r={radius}
                      fill="none"
                      strokeWidth="10"
                      strokeLinecap="round"
                      stroke="#14532D"
                      strokeDasharray={circumference}
                      animate={{ strokeDashoffset: strokeOffset }}
                      transition={{ duration: 0.55, ease: MOTION_EASE.standard }}
                    />
                  </svg>
                  <div className="absolute text-center">
                    <Award className="mx-auto h-5 w-5 text-primary" aria-hidden="true" />
                    <div className="font-mono text-xs font-extrabold text-forest">
                      {currentTier.threshold.split(' ')[0]}
                    </div>
                  </div>
                </div>

                <div>
                  <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-primary">
                    {currentTier.threshold}
                  </span>
                  <h3 className="mt-1 font-display text-2xl font-extrabold text-foreground">
                    GreenCo {currentTier.tier}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-foreground-secondary">
                    {currentTier.scope}
                  </p>
                </div>
              </div>

              {/* Linked RSPCB State Benefits */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
                <div className="rounded-2xl border border-border bg-surface-natural p-5">
                  <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-primary">
                    RSPCB Consent Fee Benefit
                  </div>
                  <div className="mt-1.5 font-display text-xl font-extrabold text-forest">
                    {currentTier.rspcbFee}
                  </div>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Under joint Rajasthan SPCB & CII GreenCo incentive framework.
                  </p>
                </div>

                <div className="rounded-2xl border border-border bg-surface-natural p-5">
                  <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-primary">
                    Consent Period Privilege
                  </div>
                  <div className="mt-1.5 font-display text-xl font-extrabold text-forest">
                    {currentTier.rspcbExtension}
                  </div>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Valid 3 years with annual sustenance progress verification.
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </Container>
      </section>

      {/* Visual Stage 2: Deep Forest Enterprise Value & 7 Emerging Disciplines */}
      <section className="relative overflow-hidden bg-[#083121] py-20 text-white sm:py-24">
        <BotanicalWaveBackdrop variant="dark" />
        <Container size="wide" className="relative z-10 space-y-12">
          <Reveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="inline-block font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#55E6A0]">
                Enterprise Value
              </span>
              <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                Why Indian Industry Adopts GreenCo
              </h2>
            </div>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-4 py-1.5 text-xs text-white/85">
              <TrendingUp className="h-3.5 w-3.5 text-[#55E6A0]" aria-hidden="true" />
              CBAM & Global Export Readiness
            </span>
          </Reveal>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {benefits.corporateBenefits.map((benefit, idx) => (
              <motion.div
                key={benefit}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={MOTION_VIEWPORT}
                transition={{ duration: 0.4, delay: idx * 0.04, ease: MOTION_EASE.standard }}
                whileHover={prefersReducedMotion ? undefined : { y: -4 }}
                className="rounded-3xl border border-white/15 bg-white/[0.06] p-5 backdrop-blur-sm transition-colors hover:border-[#55E6A0]/50"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] font-bold text-[#55E6A0]">0{idx + 1}</span>
                  <CheckCircle2 className="h-4 w-4 text-[#4FE39C]" aria-hidden="true" />
                </div>
                <p className="mt-3 text-sm font-medium leading-relaxed text-white/90">{benefit}</p>
              </motion.div>
            ))}
          </div>

          {/* Emerging Disciplines Strip + RSPCB Extra Awards */}
          <div className="grid grid-cols-1 gap-6 rounded-3xl border border-white/15 bg-white/[0.04] p-7 backdrop-blur-md lg:grid-cols-12">
            <div className="space-y-3 lg:col-span-7">
              <div className="inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-widest text-[#55E6A0]">
                <Compass className="h-3.5 w-3.5" aria-hidden="true" />7 Modern Sustainability
                Disciplines Unlocked
              </div>
              <div className="flex flex-wrap gap-2 pt-1">
                {benefits.newDisciplines.map((disc) => (
                  <span
                    key={disc}
                    className="rounded-full border border-[#55E6A0]/30 bg-[#052116]/80 px-3.5 py-1.5 text-xs font-medium text-white/90"
                  >
                    {disc}
                  </span>
                ))}
              </div>
            </div>

            <div className="space-y-2 border-t border-white/10 pt-5 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-7 lg:pt-0">
              <div className="inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-widest text-[#7AF0B6]">
                <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                State Honors & Awards
              </div>
              <p className="text-xs leading-relaxed text-white/80">
                <strong className="text-white">{statePrograms.rspcb.name}:</strong>{' '}
                {statePrograms.rspcb.extraPrivileges[0]}
              </p>
              <div className="inline-flex items-center gap-1.5 pt-1 text-[11px] font-semibold text-[#55E6A0]">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                Active RSPCB & KSPCB Institutional MoUs
              </div>
            </div>
          </div>
        </Container>
      </section>

      <RatingNextBanner
        eyebrow={pageData.cta.eyebrow}
        title={pageData.cta.title}
        description={pageData.cta.description}
        primaryAction={{ label: 'Process, Eligibility & FAQs', to: ROUTES.RATING_PROCESS }}
        secondaryAction={{
          label: 'Apply / Register Now',
          href: EXTERNAL_PORTALS.PORTAL_LOGIN,
          external: true,
        }}
      />
    </>
  );
}
