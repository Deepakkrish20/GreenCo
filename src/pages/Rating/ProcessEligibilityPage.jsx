import { useState } from 'react';
import { CheckCircle2, ChevronDown, Clock, GraduationCap, Search, ShieldCheck } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Container } from '@/components/layout/Container';
import { Reveal } from '@/components/animations/Reveal';
import { BotanicalWaveBackdrop, VisualStatRing } from '@/components/about/AboutVisualBlocks';
import { RatingEditorialHero, RatingNextBanner } from '@/components/rating/RatingVisualBlocks';
import { EXTERNAL_PORTALS } from '@/constants/navigation';
import { MOTION_EASE, MOTION_VIEWPORT } from '@/constants/motion';
import { ROUTES } from '@/constants/routes';
import { RATING_PAGE_DATA } from '@/data/rating';
import { RATING_SUBPAGES } from '@/data/subpages/ratingSubpages';
import { cn } from '@/utils/cn';

export default function ProcessEligibilityPage() {
  const pageData = RATING_SUBPAGES.processEligibility;
  const { process, eligibleSectors } = RATING_PAGE_DATA;
  const faqs = pageData.sections.find((s) => s.id === 'faqs')?.faqs || [];

  const [activeStepIdx, setActiveStepIdx] = useState(0);
  const [sectorQuery, setSectorQuery] = useState('');
  const [openFaqIdx, setOpenFaqIdx] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  const currentStep = process.steps[activeStepIdx] || process.steps[0];
  const filteredSectors = eligibleSectors.filter((sector) =>
    sector.toLowerCase().includes(sectorQuery.trim().toLowerCase())
  );

  return (
    <>
      <RatingEditorialHero
        eyebrow={pageData.eyebrow}
        title={pageData.title}
        accentLine="A structured 6-stage pathway completed in 3 to 5 months."
        description={pageData.description}
        breadcrumbLabel={pageData.breadcrumbLabel}
        parentBreadcrumb={pageData.parentBreadcrumb}
        action={{
          label: 'Apply / Register Now',
          href: EXTERNAL_PORTALS.PORTAL_LOGIN,
          external: true,
        }}
        secondaryAction={{
          label: 'Explore GreenCo Lite (MSME)',
          to: ROUTES.RATING_LITE,
          external: false,
        }}
        metrics={[
          { value: '6 Stages', label: 'End-to-End Assessment' },
          { value: '3–5 Mos', label: 'Typical Completion Cycle' },
          { value: '24+ Sectors', label: 'Manufacturing & Services' },
        ]}
        showcaseTitle="Cycle Benchmarks"
        showcaseBadge="Timeline"
      >
        <div className="space-y-3">
          {[
            { icon: Clock, label: 'Assessment Cycle', value: process.timeline },
            { icon: ShieldCheck, label: 'Required Team', value: process.teamRequirement },
            { icon: CheckCircle2, label: 'Certification', value: process.validity },
          ].map((row) => {
            const Icon = row.icon;
            return (
              <div
                key={row.label}
                className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.05] p-3.5"
              >
                <Icon className="mt-0.5 h-4 w-4 shrink-0 text-[#55E6A0]" aria-hidden="true" />
                <div>
                  <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#7AF0B6]">
                    {row.label}
                  </div>
                  <div className="mt-0.5 text-xs font-medium text-white/90">{row.value}</div>
                </div>
              </div>
            );
          })}
        </div>
      </RatingEditorialHero>

      {/* Visual Stage 1: Interactive 6-Stage Certification Stepper & 11-Module Training Blueprint */}
      <section className="relative overflow-hidden bg-white py-20 sm:py-24">
        <Container size="wide" className="space-y-12">
          <Reveal className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div>
              <span className="inline-block font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-primary">
                Assessment Timeline: 3–5 Months
              </span>
              <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
                {process.title}
              </h2>
            </div>
            <p className="max-w-md text-sm text-foreground-secondary">
              Click any step from Registration to Annual Sustenance to review deliverables and
              implementation support.
            </p>
          </Reveal>

          {/* 6-Step Interactive Selector Strip */}
          <div
            role="tablist"
            aria-label="GreenCo 6-stage process"
            className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6"
          >
            {process.steps.map((s, idx) => {
              const active = idx === activeStepIdx;
              return (
                <button
                  key={s.step}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveStepIdx(idx)}
                  className={cn(
                    'relative rounded-2xl border p-4 text-left transition-colors',
                    active
                      ? 'border-transparent text-white shadow-lg'
                      : 'border-border bg-surface-natural text-foreground hover:border-primary/40'
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="processStepPill"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-2xl bg-[#0A3A28]"
                    />
                  )}
                  <div className="relative z-10">
                    <span
                      className={cn(
                        'font-mono text-[10px] font-bold uppercase',
                        active ? 'text-[#55E6A0]' : 'text-primary'
                      )}
                    >
                      STEP {s.step}
                    </span>
                    <div className="mt-1.5 font-display text-xs font-bold leading-snug">
                      {s.title}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep.step}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: MOTION_EASE.standard }}
              className="grid grid-cols-1 gap-8 rounded-3xl border border-border bg-surface-natural p-7 shadow-xs lg:grid-cols-12 lg:p-9"
            >
              <div className="space-y-4 lg:col-span-7">
                <span className="inline-block rounded-full bg-[#0A3A28] px-3 py-1 font-mono text-[11px] font-bold text-[#7AF0B6]">
                  STAGE {currentStep.step} OF 06
                </span>
                <h3 className="font-display text-2xl font-extrabold text-foreground sm:text-3xl">
                  {currentStep.title}
                </h3>
                <p className="text-sm leading-relaxed text-foreground-secondary sm:text-base">
                  {currentStep.summary}
                </p>
                <ul className="space-y-2.5 pt-2">
                  {currentStep.details.map((detail) => (
                    <li key={detail} className="flex items-start gap-2.5 text-sm text-foreground">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                        aria-hidden="true"
                      />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* 11-Module Training Blueprint Panel */}
              <div className="rounded-2xl border border-border bg-white p-6 lg:col-span-5">
                <div className="flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-wider text-primary">
                  <GraduationCap className="h-4 w-4" aria-hidden="true" />
                  11-Module Capacity Training Blueprint
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {process.trainingModules.map((mod, idx) => (
                    <span
                      key={mod}
                      className="rounded-full border border-border bg-surface-natural px-3 py-1 text-[11px] font-medium text-foreground-secondary"
                    >
                      <strong className="font-mono text-primary">
                        {String(idx + 1).padStart(2, '0')}
                      </strong>{' '}
                      {mod}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </Container>
      </section>

      {/* Visual Stage 2: Eligibility Gauges & Searchable 24+ Sectors Grid */}
      <section className="relative overflow-hidden bg-surface-natural py-20 sm:py-24">
        <BotanicalWaveBackdrop variant="light" />
        <Container size="wide" className="relative z-10 space-y-10">
          <Reveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="inline-block font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-primary">
                Who Can Participate
              </span>
              <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
                Minimum Tenure & 24+ Eligible Sectors
              </h2>
            </div>

            <div className="relative w-full sm:w-72">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
                aria-hidden="true"
              />
              <input
                type="search"
                value={sectorQuery}
                onChange={(e) => setSectorQuery(e.target.value)}
                aria-label="Filter eligible sectors"
                placeholder="Filter 24+ sectors..."
                className="w-full rounded-full border border-border bg-white py-2.5 pl-10 pr-4 text-xs text-foreground shadow-xs focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring"
              />
            </div>
          </Reveal>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                value: 'Min 3 Years',
                label: 'Existing Plants',
                helper: 'Operational data baseline required',
                pct: 88,
              },
              {
                value: 'Min 2 Years',
                label: 'New Setups',
                helper: 'Newly commissioned units',
                pct: 74,
              },
              {
                value: '10–25 CFT',
                label: 'Cross-Functional Team',
                helper: 'Led by senior plant coordinator',
                pct: 82,
              },
              {
                value: '3 Years',
                label: 'Rating Validity',
                helper: 'With annual sustenance reviews',
                pct: 95,
              },
            ].map((item, idx) => (
              <VisualStatRing
                key={item.label}
                value={item.value}
                label={item.label}
                helper={item.helper}
                percent={item.pct}
                index={idx}
              />
            ))}
          </div>

          <div className="rounded-3xl border border-border bg-white p-6 shadow-xs sm:p-8">
            <div className="mb-4 flex items-center justify-between text-xs font-semibold text-foreground-secondary">
              <span>
                Showing {filteredSectors.length} of {eligibleSectors.length} Verified Sectors
              </span>
              {sectorQuery && (
                <button
                  type="button"
                  onClick={() => setSectorQuery('')}
                  className="font-mono text-primary hover:underline"
                >
                  Clear Filter
                </button>
              )}
            </div>
            <div className="flex flex-wrap gap-2">
              {filteredSectors.map((sector) => (
                <span
                  key={sector}
                  className="rounded-full border border-border bg-surface-natural px-3.5 py-1.5 text-xs font-medium text-foreground transition-colors hover:border-primary/40 hover:bg-surface-mist hover:text-forest"
                >
                  {sector}
                </span>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Visual Stage 3: Deep Forest Interactive FAQ Accordion */}
      <section className="relative overflow-hidden bg-[#083121] py-20 text-white sm:py-24">
        <BotanicalWaveBackdrop variant="dark" />
        <Container size="wide" className="relative z-10 space-y-10">
          <Reveal className="max-w-2xl space-y-2">
            <span className="inline-block font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#55E6A0]">
              FAQs
            </span>
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Common Questions on GreenCo Certification
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            {faqs.map((faq, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <motion.div
                  key={faq.q}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={MOTION_VIEWPORT}
                  transition={{ duration: 0.4, delay: idx * 0.05, ease: MOTION_EASE.standard }}
                  className={cn(
                    'rounded-3xl border transition-colors',
                    isOpen
                      ? 'border-[#55E6A0]/50 bg-white/[0.1]'
                      : 'border-white/15 bg-white/[0.05] hover:border-white/30'
                  )}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIdx(isOpen ? -1 : idx)}
                    className="flex w-full items-center justify-between gap-4 p-6 text-left"
                  >
                    <span className="font-display text-base font-bold text-white">{faq.q}</span>
                    <ChevronDown
                      className={cn(
                        'h-5 w-5 shrink-0 text-[#55E6A0] transition-transform duration-base',
                        isOpen && 'rotate-180'
                      )}
                      aria-hidden="true"
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={prefersReducedMotion ? false : { opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={prefersReducedMotion ? undefined : { opacity: 0, height: 0 }}
                        transition={{ duration: 0.25, ease: MOTION_EASE.standard }}
                        className="overflow-hidden"
                      >
                        <p className="border-t border-white/10 px-6 pb-6 pt-4 text-sm leading-relaxed text-white/80">
                          {faq.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </Container>
      </section>

      <RatingNextBanner
        eyebrow={pageData.cta.eyebrow}
        title={pageData.cta.title}
        description={pageData.cta.description}
        primaryAction={{
          label: 'Apply / Register',
          href: EXTERNAL_PORTALS.PORTAL_LOGIN,
          external: true,
        }}
        secondaryAction={{ label: 'Explore GreenCo Lite (MSME)', to: ROUTES.RATING_LITE }}
      />
    </>
  );
}
