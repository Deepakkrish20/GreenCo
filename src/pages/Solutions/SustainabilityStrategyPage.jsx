import { useState } from 'react';
import {
  Activity,
  BarChart3,
  CheckCircle2,
  Compass,
  Globe2,
  Layers,
  ShieldAlert,
} from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Container } from '@/components/layout/Container';
import { Reveal } from '@/components/animations/Reveal';
import { BotanicalWaveBackdrop } from '@/components/about/AboutVisualBlocks';
import {
  SolutionEditorialHero,
  SolutionNextBanner,
} from '@/components/solutions/SolutionsVisualBlocks';
import { MOTION_EASE, MOTION_VIEWPORT } from '@/constants/motion';
import { ROUTES } from '@/constants/routes';
import { SOLUTIONS_SUBPAGES } from '@/data/subpages/solutionsSubpages';
import { cn } from '@/utils/cn';

const STRATEGY_HORIZONS = [
  {
    code: '01',
    short: 'Baseline Diagnostic',
    title: 'Baseline Diagnostic & Gap Assessment',
    summary:
      'Comprehensive facility and multi-site audit against GreenCo Version 3 and global sectoral top-decile benchmarks.',
    quadrant: { x: '26%', y: '68%', label: 'Quick Wins & Baseline Audit' },
    deliverables: [
      'Multi-site telemetry gap map',
      'Version 3 score simulation',
      'Top-decile peer gap',
    ],
  },
  {
    code: '02',
    short: 'Capex Prioritization',
    title: 'Strategic Roadmap & Capex Prioritization',
    summary:
      'Prioritizes quick-win operational measures alongside capital-intensive clean technology upgrades by payback and ROI.',
    quadrant: { x: '62%', y: '34%', label: 'High-ROI Capex Sequencing' },
    deliverables: [
      'Abatement marginal cost curve',
      'Payback-ranked clean-tech slate',
      'Multi-year phasing',
    ],
  },
  {
    code: '03',
    short: 'ESG & Governance',
    title: 'Governance & ESG Disclosure Alignment',
    summary:
      'Establishes plant KPIs, management review cadence, and investor/stakeholder sustainability reporting transparency.',
    quadrant: { x: '82%', y: '18%', label: 'Board KPIs & INDC Alignment' },
    deliverables: [
      'INDC & ESG board reporting',
      'Plant CFT governance cadence',
      'Investor disclosure parity',
    ],
  },
];

const CLIMATE_RISK_CARDS = [
  {
    code: 'RISK 01',
    icon: ShieldAlert,
    title: 'Physical Campus & Basin Mapping',
    text: 'Physical climate risk mapping across manufacturing campuses, water-stressed basins, and inbound logistics.',
  },
  {
    code: 'RISK 02',
    icon: BarChart3,
    title: 'Carbon & Export Mandate Modeling',
    text: 'Transition risk modeling for carbon pricing, stricter emission regulations, and export market mandates.',
  },
  {
    code: 'RISK 03',
    icon: Globe2,
    title: 'Value-Chain Supplier Resilience',
    text: 'Supplier resilience diagnostics integrated directly with corporate sustainable procurement policy.',
  },
  {
    code: 'RISK 04',
    icon: Activity,
    title: 'Leadership Sustainability Telemetry',
    text: 'Management dashboarding to track long-term ecologically sustainable business growth.',
  },
];

export default function SustainabilityStrategyPage() {
  const pageData = SOLUTIONS_SUBPAGES.sustainabilityStrategy;
  const [activeCode, setActiveCode] = useState(STRATEGY_HORIZONS[0].code);
  const prefersReducedMotion = useReducedMotion();

  const currentHorizon =
    STRATEGY_HORIZONS.find((h) => h.code === activeCode) || STRATEGY_HORIZONS[0];

  return (
    <>
      <SolutionEditorialHero
        eyebrow={pageData.eyebrow}
        title={pageData.title}
        accentLine="Translating environmental imperatives into capital allocation & board KPIs."
        description={pageData.description}
        breadcrumbLabel={pageData.breadcrumbLabel}
        action={{
          label: 'Request Strategy Consultation',
          to: `${ROUTES.CONTACT}?service=${encodeURIComponent('Green Strategy and Roadmap')}`,
          external: false,
        }}
        secondaryAction={{
          label: 'Explore Net Zero & Decarbonisation',
          to: ROUTES.SOLUTIONS_NET_ZERO,
          external: false,
        }}
        media={{
          type: 'video',
          src: '/media/greenco-hero.mp4',
          alt: 'Renewable solar infrastructure powering enterprise sustainability strategy',
        }}
        dockTag="Enterprise Advisory"
        dockStats={[
          { value: 'INDC', label: 'Aligned Roadmaps' },
          { value: '3 Phases', label: 'Diagnostic to ESG' },
          { value: 'ROI Ranked', label: 'Clean-Tech Capex' },
        ]}
      />

      {/* Innovative Stage 1: Interactive 3-Horizon Strategy & ROI Matrix */}
      <section className="relative overflow-hidden bg-surface-natural py-20 sm:py-24">
        <BotanicalWaveBackdrop variant="light" />
        <Container size="wide" className="relative z-10 space-y-12">
          <Reveal className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div>
              <span className="inline-block font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-primary">
                Enterprise Advisory Architecture
              </span>
              <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
                Structured Green Strategy & Multi-Year Roadmap
              </h2>
            </div>
            <p className="max-w-md text-sm text-foreground-secondary">
              Unifying resource productivity, capital expenditure planning, and cross-functional
              governance rather than isolated compliance projects.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Left Interactive Horizon Switcher & Deliverables */}
            <div className="space-y-4 lg:col-span-6">
              <div
                role="tablist"
                aria-label="Strategy roadmap horizons"
                className="grid grid-cols-3 gap-2.5"
              >
                {STRATEGY_HORIZONS.map((item) => {
                  const active = item.code === activeCode;
                  return (
                    <button
                      key={item.code}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveCode(item.code)}
                      className={cn(
                        'relative rounded-2xl border p-3.5 text-left transition-colors',
                        active
                          ? 'border-transparent text-white shadow-md'
                          : 'border-border bg-white text-foreground hover:border-primary/40'
                      )}
                    >
                      {active && (
                        <motion.span
                          layoutId="strategyHorizonTab"
                          transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                          className="absolute inset-0 rounded-2xl bg-[#0A3A28]"
                        />
                      )}
                      <div className="relative z-10">
                        <span
                          className={cn(
                            'font-mono text-[10px] font-bold',
                            active ? 'text-[#55E6A0]' : 'text-primary'
                          )}
                        >
                          PHASE {item.code}
                        </span>
                        <div className="mt-1 font-display text-xs font-bold leading-snug">
                          {item.short}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={currentHorizon.code}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.24, ease: MOTION_EASE.standard }}
                  className="rounded-3xl border border-border bg-white p-7 shadow-sm"
                >
                  <span className="inline-flex items-center gap-2 rounded-full bg-surface-mist px-3 py-1 font-mono text-[11px] font-bold text-forest">
                    <Compass className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                    PHASE {currentHorizon.code} ARCHITECTURE
                  </span>
                  <h3 className="mt-4 font-display text-2xl font-extrabold text-foreground">
                    {currentHorizon.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-foreground-secondary sm:text-base">
                    {currentHorizon.summary}
                  </p>
                  <div className="mt-5 grid grid-cols-1 gap-2.5 border-t border-border pt-5 sm:grid-cols-3">
                    {currentHorizon.deliverables.map((deliv) => (
                      <div
                        key={deliv}
                        className="flex items-start gap-2 rounded-xl bg-surface-natural p-3 text-xs font-semibold text-foreground"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary"
                          aria-hidden="true"
                        />
                        <span>{deliv}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Right Interactive Payback vs. Ecological Impact Quadrant Matrix */}
            <Reveal delay={0.08} className="lg:col-span-6">
              <div className="flex h-full flex-col justify-between rounded-3xl border border-border bg-[#082E20] p-7 text-white shadow-xl">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#55E6A0]">
                      Interactive Capital Blueprint
                    </div>
                    <h3 className="mt-1 font-display text-lg font-bold text-white">
                      Sustainability Impact vs. Execution Horizon
                    </h3>
                  </div>
                  <Layers className="h-5 w-5 text-[#55E6A0]" aria-hidden="true" />
                </div>

                {/* Coordinate Canvas */}
                <div className="relative my-6 h-60 overflow-hidden rounded-2xl border border-white/15 bg-[#052116]/90 p-4">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 opacity-25"
                    style={{
                      backgroundImage:
                        'linear-gradient(to right, rgba(122,240,182,0.18) 1px, transparent 1px), linear-gradient(to bottom, rgba(122,240,182,0.18) 1px, transparent 1px)',
                      backgroundSize: '25% 25%',
                    }}
                  />
                  {/* Trajectory Curve */}
                  <svg
                    viewBox="0 0 400 200"
                    className="pointer-events-none absolute inset-0 h-full w-full"
                    aria-hidden="true"
                  >
                    <path
                      d="M45,165 C140,150 220,90 340,34"
                      fill="none"
                      stroke="#4FE39C"
                      strokeWidth="2.5"
                      strokeDasharray="6 6"
                      opacity="0.55"
                    />
                  </svg>

                  {STRATEGY_HORIZONS.map((node) => {
                    const isSelected = node.code === activeCode;
                    return (
                      <button
                        key={node.code}
                        type="button"
                        onClick={() => setActiveCode(node.code)}
                        style={{ left: node.quadrant.x, top: node.quadrant.y }}
                        className="group absolute -translate-x-1/2 -translate-y-1/2 focus:outline-none"
                        aria-label={`Select Phase ${node.code}: ${node.short}`}
                      >
                        <motion.span
                          animate={{ scale: isSelected ? 1.2 : 0.95 }}
                          className={cn(
                            'flex h-10 w-10 items-center justify-center rounded-full border font-mono text-xs font-extrabold shadow-lg transition-colors',
                            isSelected
                              ? 'border-white bg-[#4FE39C] text-[#052116] ring-4 ring-[#4FE39C]/30'
                              : 'border-[#55E6A0]/40 bg-[#0A3A28] text-[#7AF0B6] group-hover:border-white'
                          )}
                        >
                          {node.code}
                        </motion.span>
                      </button>
                    );
                  })}

                  <div className="absolute bottom-2.5 left-4 font-mono text-[10px] uppercase tracking-wider text-white/50">
                    Quick-Win Payback → Long-Horizon Transformation
                  </div>
                  <div className="absolute right-3 top-2.5 rounded-full bg-white/[0.08] px-3 py-1 font-mono text-[10px] font-semibold text-[#7AF0B6]">
                    {currentHorizon.quadrant.label}
                  </div>
                </div>

                <p className="text-xs leading-relaxed text-white/75">
                  Click nodes <strong className="text-white">01</strong>,{' '}
                  <strong className="text-white">02</strong>, or{' '}
                  <strong className="text-white">03</strong> to trace how CII–Godrej GBC aligns
                  plant-floor efficiency with long-horizon INDC & ESG capital allocation.
                </p>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Visual Stage 2: Deep Forest Climate Risk Assessment Radar */}
      <section className="relative overflow-hidden bg-[#082E20] py-20 text-white sm:py-24">
        <BotanicalWaveBackdrop variant="dark" />
        <Container size="wide" className="relative z-10 space-y-10">
          <Reveal className="max-w-2xl space-y-2">
            <span className="inline-block font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#55E6A0]">
              Climate Risk & Resilience
            </span>
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Climate Risk Assessment & Operational Continuity
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {CLIMATE_RISK_CARDS.map((card, idx) => {
              const Icon = card.icon;
              return (
                <motion.article
                  key={card.code}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={MOTION_VIEWPORT}
                  transition={{ duration: 0.45, delay: idx * 0.07, ease: MOTION_EASE.standard }}
                  whileHover={prefersReducedMotion ? undefined : { y: -5 }}
                  className="flex flex-col justify-between rounded-3xl border border-white/15 bg-white/[0.06] p-6 backdrop-blur-sm transition-colors hover:border-[#55E6A0]/55 hover:bg-white/[0.1]"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[10px] font-bold text-[#55E6A0]">
                        {card.code}
                      </span>
                      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#55E6A0]/15 text-[#7AF0B6]">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </div>
                    </div>
                    <h3 className="mt-4 font-display text-lg font-bold text-white">{card.title}</h3>
                    <p className="mt-2 text-xs leading-relaxed text-white/75 sm:text-sm">
                      {card.text}
                    </p>
                  </div>
                  <div className="mt-5 h-1 w-12 rounded-full bg-[#4FE39C]/60" />
                </motion.article>
              );
            })}
          </div>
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
