import { useState } from 'react';
import { Award, CheckCircle2, Flame, Sun, Zap } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Container } from '@/components/layout/Container';
import { Reveal } from '@/components/animations/Reveal';
import { BotanicalWaveBackdrop, VisualStatRing } from '@/components/about/AboutVisualBlocks';
import {
  SolutionEditorialHero,
  SolutionNextBanner,
} from '@/components/solutions/SolutionsVisualBlocks';
import { MOTION_EASE } from '@/constants/motion';
import { ROUTES } from '@/constants/routes';
import { CERTIFICATIONS_AND_SERVICES_DATA } from '@/data/home';
import { SOLUTIONS_SUBPAGES } from '@/data/subpages/solutionsSubpages';
import { cn } from '@/utils/cn';

const DECARBONISATION_LEVERS = [
  {
    code: '01',
    icon: Zap,
    label: 'Energy Efficiency First',
    headline: 'Cut Baseline Industrial Thermal & Electrical Demand',
    summary:
      'Process heat recovery, motor/pump/HVAC optimization, and digital energy telemetry to cut baseline loads before capital sizing.',
    reductionBand: '15–28% Load Abatement',
    barWidth: '34%',
    actions: [
      'Waste heat recovery loops',
      'Variable frequency drives & HVAC tuning',
      'Real-time SEC telemetry',
    ],
  },
  {
    code: '02',
    icon: Sun,
    label: '100% Clean Power Transition',
    headline: 'Scale Scope 2 Zero-Emission Electricity Sourcing',
    summary:
      'Rooftop solar, open-access renewable PPAs, wind-solar hybrids, and green tariff procurement strategies tailored to plant load curves.',
    reductionBand: '35–55% Scope 2 Cut',
    barWidth: '68%',
    actions: [
      'Captive rooftop & floating solar',
      'Group captive wind-solar PPAs',
      'RE100 & I-REC alignment',
    ],
  },
  {
    code: '03',
    icon: Flame,
    label: 'Fuel Switching & Electrification',
    headline: 'Eliminate Hard-to-Abate Thermal Scope 1 Emissions',
    summary:
      'Transitioning boilers and furnaces to biomass, AFR co-processing, green fuels, and industrial heat pumps.',
    reductionBand: 'Verified Net Zero Horizon',
    barWidth: '96%',
    actions: [
      'Biomass & AFR co-processing',
      'Industrial process heat pumps',
      'Clean fuel kiln/boiler retrofit',
    ],
  },
];

export default function NetZeroDecarbonisationPage() {
  const pageData = SOLUTIONS_SUBPAGES.netZeroDecarbonisation;
  const cert = CERTIFICATIONS_AND_SERVICES_DATA.certifications[2];
  const [activeLeverCode, setActiveLeverCode] = useState(DECARBONISATION_LEVERS[0].code);
  const prefersReducedMotion = useReducedMotion();

  const activeLever =
    DECARBONISATION_LEVERS.find((l) => l.code === activeLeverCode) || DECARBONISATION_LEVERS[0];

  return (
    <>
      <SolutionEditorialHero
        eyebrow={pageData.eyebrow}
        title={pageData.title}
        accentLine="Verified Scope 1 & 2 deep decarbonisation, SBTi roadmaps & clean power."
        description={pageData.description}
        breadcrumbLabel={pageData.breadcrumbLabel}
        action={{
          label: 'Inquire About Net Zero Roadmap',
          to: `${ROUTES.CONTACT}?service=${encodeURIComponent('Decarbonization & Net Zero')}`,
          external: false,
        }}
        secondaryAction={{
          label: 'Consult Net Zero Team',
          to: `${ROUTES.CONTACT}?service=${encodeURIComponent('Decarbonization & Net Zero')}`,
          external: false,
        }}
        media={{
          type: 'video',
          src: '/media/greenco-wind.mp4',
          alt: 'Wind turbines powering deep industrial decarbonisation',
        }}
        dockTag="Specialized Standard"
        dockStats={[
          { value: '5.7 MMT', label: 'CO₂ eq. Abated' },
          { value: '20.4 GWp', label: 'Renewable Added' },
          { value: '604M kWh', label: 'Electricity Saved' },
        ]}
      />

      {/* Stage 1: Specialized Certification Spotlight + 4 Animated Footprint Gauges */}
      <section className="relative overflow-hidden bg-surface-natural py-20 sm:py-24">
        <BotanicalWaveBackdrop variant="light" />
        <Container size="wide" className="relative z-10 space-y-12">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <Reveal className="space-y-4 lg:col-span-6">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#0A3A28] px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-widest text-[#7AF0B6]">
                <Award className="h-3.5 w-3.5" aria-hidden="true" />
                {cert.tier || 'Specialized Recognition'}
              </span>
              <h2 className="font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
                {cert.title}
              </h2>
              <p className="text-sm leading-relaxed text-foreground-secondary sm:text-base">
                {cert.summary || cert.description}
              </p>
            </Reveal>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-6">
              {[
                {
                  value: '5.7 MMT',
                  label: 'CO₂ eq. Abated',
                  helper: 'Verified across rated companies',
                  pct: 92,
                },
                {
                  value: '20.4 GWp',
                  label: 'Renewable Energy Added',
                  helper: 'Solar, wind & hybrid capacity',
                  pct: 86,
                },
                {
                  value: '604M Units',
                  label: 'Electricity Saved',
                  helper: 'Cumulative kWh efficiency',
                  pct: 84,
                },
                {
                  value: '362M ToE',
                  label: 'Thermal Savings',
                  helper: 'Process fuel optimization',
                  pct: 79,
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
        </Container>
      </section>

      {/* Innovative Stage 2: Deep Forest Interactive Abatement Lever Simulator */}
      <section className="relative overflow-hidden bg-[#082E20] py-20 text-white sm:py-24">
        <BotanicalWaveBackdrop variant="dark" />
        <Container size="wide" className="relative z-10 space-y-10">
          <Reveal className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div>
              <span className="inline-block font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#55E6A0]">
                Multi-Horizon Execution
              </span>
              <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                Decarbonisation & Net Zero Engineering Levers
              </h2>
            </div>
            <p className="max-w-md text-xs leading-relaxed text-white/75 sm:text-sm">
              Select an engineering lever to trace cumulative emissions abatement from efficiency to
              clean fuel switching.
            </p>
          </Reveal>

          <div
            role="tablist"
            aria-label="Decarbonisation engineering levers"
            className="grid grid-cols-1 gap-3 sm:grid-cols-3"
          >
            {DECARBONISATION_LEVERS.map((lever) => {
              const Icon = lever.icon;
              const active = lever.code === activeLeverCode;
              return (
                <button
                  key={lever.code}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveLeverCode(lever.code)}
                  className={cn(
                    'relative flex items-center gap-3.5 rounded-2xl border p-4 text-left transition-colors',
                    active
                      ? 'border-transparent text-[#082D1E]'
                      : 'border-white/15 bg-white/[0.05] text-white hover:border-[#55E6A0]/45'
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="netZeroLeverTab"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-2xl bg-[#C7F9DF]"
                    />
                  )}
                  <div
                    className={cn(
                      'relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl',
                      active ? 'bg-[#082D1E] text-[#7AF0B6]' : 'bg-white/10 text-[#55E6A0]'
                    )}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="relative z-10">
                    <div
                      className={cn(
                        'font-mono text-[10px] font-bold',
                        active ? 'text-[#0A3A28]' : 'text-[#55E6A0]'
                      )}
                    >
                      LEVER {lever.code}
                    </div>
                    <div className="font-display text-sm font-extrabold">{lever.label}</div>
                  </div>
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeLever.code}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: MOTION_EASE.standard }}
              className="grid grid-cols-1 items-center gap-8 rounded-3xl border border-white/15 bg-white/[0.06] p-7 backdrop-blur-md lg:grid-cols-12 lg:p-10"
            >
              <div className="space-y-4 lg:col-span-7">
                <span className="inline-block rounded-full bg-[#55E6A0]/20 px-3 py-1 font-mono text-[11px] font-bold text-[#7AF0B6]">
                  {activeLever.reductionBand}
                </span>
                <h3 className="font-display text-2xl font-extrabold text-white sm:text-3xl">
                  {activeLever.headline}
                </h3>
                <p className="text-sm leading-relaxed text-white/80 sm:text-base">
                  {activeLever.summary}
                </p>

                {/* Cumulative Trajectory Progress Meter */}
                <div className="space-y-1.5 pt-2">
                  <div className="flex justify-between font-mono text-[10px] uppercase tracking-wider text-[#7AF0B6]">
                    <span>Decarbonisation Maturity Depth</span>
                    <span>{activeLever.barWidth}</span>
                  </div>
                  <div className="h-2.5 overflow-hidden rounded-full bg-white/10">
                    <motion.div
                      initial={prefersReducedMotion ? false : { width: 0 }}
                      animate={{ width: activeLever.barWidth }}
                      transition={{ duration: 0.55, ease: MOTION_EASE.standard }}
                      className="h-full rounded-full bg-[#4FE39C]"
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-3 rounded-2xl border border-white/10 bg-[#052116]/80 p-6 lg:col-span-5">
                <div className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#55E6A0]">
                  Plant-Level Engineering Scope
                </div>
                {activeLever.actions.map((act) => (
                  <div
                    key={act}
                    className="flex items-start gap-2.5 rounded-xl bg-white/[0.05] p-3 text-xs font-medium text-white/90"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#4FE39C]"
                      aria-hidden="true"
                    />
                    <span>{act}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </Container>
      </section>

      <SolutionNextBanner
        eyebrow={pageData.cta.eyebrow}
        title={pageData.cta.title}
        description={pageData.cta.description}
        primaryAction={pageData.cta.primaryAction}
        secondaryAction={pageData.cta.secondaryAction}
      />
    </>
  );
}
