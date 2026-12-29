import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Droplets, Recycle, RefreshCw } from 'lucide-react';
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

const CIRCULAR_PILLARS = [
  {
    code: 'CERT 01',
    icon: Recycle,
    shortLabel: 'Zero Waste to Landfill',
    tag: CERTIFICATIONS_AND_SERVICES_DATA.certifications[0].tier,
    title: CERTIFICATIONS_AND_SERVICES_DATA.certifications[0].title,
    summary: CERTIFICATIONS_AND_SERVICES_DATA.certifications[0].description,
    loopNodes: ['Segregate at Source', 'Co-Process & Compost', '>99% Landfill Diversion'],
    metric: { value: '0.25M MT', label: 'Waste Diverted Nationally' },
    bullets: [
      'Diverts >99% of operational waste via reuse, recycling, co-processing & composting',
      'Verified national impact: 0.25 Million MT waste diverted & 0.1 Million MT waste reduced',
    ],
    to: `${ROUTES.CONTACT}?service=${encodeURIComponent(CERTIFICATIONS_AND_SERVICES_DATA.certifications[0].title)}`,
    linkLabel: 'Inquire for Zero Waste Certification',
  },
  {
    code: 'CERT 02',
    icon: Droplets,
    shortLabel: 'Water Neutrality',
    tag: CERTIFICATIONS_AND_SERVICES_DATA.certifications[1].tier,
    title: CERTIFICATIONS_AND_SERVICES_DATA.certifications[1].title,
    summary: CERTIFICATIONS_AND_SERVICES_DATA.certifications[1].description,
    loopNodes: ['Metering & Audit', 'ZLD & Cooling Optimization', 'Watershed Recharge'],
    metric: { value: '194M kL', label: 'Water Conserved Across India' },
    bullets: [
      'Encompasses ZLD systems, cooling-tower optimization & watershed rainwater harvesting',
      'Verified national impact: 194 Million kL cumulative water conserved across India',
    ],
    to: `${ROUTES.CONTACT}?service=${encodeURIComponent(CERTIFICATIONS_AND_SERVICES_DATA.certifications[1].title)}`,
    linkLabel: 'Inquire for Water Neutrality Certification',
  },
  {
    code: 'CIRCULARITY',
    icon: RefreshCw,
    shortLabel: 'Material Circularity',
    tag: '22 Million MT Conserved',
    title: 'Material Conservation & Recyclability',
    summary:
      'Reduces virgin raw material intensity through recycled inputs, by-product synergy, and circular end-of-life recovery.',
    loopNodes: ['Recycled Inputs', 'By-Product Synergy', 'Closed-Loop Recovery'],
    metric: { value: '22M MT', label: 'Natural Resources Conserved' },
    bullets: [
      'Verified national impact: 22 Million MT raw materials conserved',
      'Core pillar inside GreenCo Version 3 Evaluation Criteria (225+ combined pts)',
    ],
    to: `${ROUTES.CONTACT}?service=${encodeURIComponent('Material Circularity')}`,
    linkLabel: 'Consult on Material Circularity',
  },
];

export default function WaterWasteCircularityPage() {
  const pageData = SOLUTIONS_SUBPAGES.waterWasteCircularity;
  const [selectedCode, setSelectedCode] = useState(CIRCULAR_PILLARS[0].code);
  const prefersReducedMotion = useReducedMotion();

  const currentPillar =
    CIRCULAR_PILLARS.find((p) => p.code === selectedCode) || CIRCULAR_PILLARS[0];

  return (
    <>
      <SolutionEditorialHero
        eyebrow={pageData.eyebrow}
        title={pageData.title}
        accentLine="Third-party facility verification for Zero Waste, Water Neutrality & circular recovery."
        description={pageData.description}
        breadcrumbLabel={pageData.breadcrumbLabel}
        action={{
          label: 'Request Certification Consultation',
          to: `${ROUTES.CONTACT}?service=${encodeURIComponent('CII GreenCo Zero Waste to Landfill Certification')}`,
          external: false,
        }}
        secondaryAction={{
          label: 'View National Impact Scorecard',
          to: ROUTES.IMPACT_DASHBOARD,
          external: false,
        }}
        media={{
          type: 'video',
          src: '/media/greenco-forest.mp4',
          alt: 'Ecological forest and watershed stewardship environment',
        }}
        dockTag="Closed-Loop Stewardship"
        dockStats={[
          { value: '>99%', label: 'Zero Waste Diversion' },
          { value: '194M kL', label: 'Water Conserved' },
          { value: '22M MT', label: 'Materials Conserved' },
        ]}
      />

      {/* Innovative Stage 1: Closed-Loop Circularity Flow & Interactive Standard Switcher */}
      <section className="relative overflow-hidden bg-surface-natural py-20 sm:py-24">
        <BotanicalWaveBackdrop variant="light" />
        <Container size="wide" className="relative z-10 space-y-10">
          <Reveal className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div>
              <span className="inline-block font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-primary">
                Third-Party Facility Verification
              </span>
              <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
                Water Neutrality & Zero Waste Certifications
              </h2>
            </div>
            <p className="max-w-md text-sm text-foreground-secondary">
              Inspect how GreenCo verifies closed-loop plant water recovery, near-total landfill
              diversion, and circular material flows.
            </p>
          </Reveal>

          {/* 3-Pillar Selector Tabs */}
          <div
            role="tablist"
            aria-label="Circularity certifications"
            className="grid grid-cols-1 gap-3 sm:grid-cols-3"
          >
            {CIRCULAR_PILLARS.map((item) => {
              const Icon = item.icon;
              const active = item.code === selectedCode;
              return (
                <button
                  key={item.code}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCode(item.code)}
                  className={cn(
                    'relative flex items-center gap-3 rounded-2xl border p-4 text-left transition-colors',
                    active
                      ? 'border-transparent text-white shadow-lg'
                      : 'border-border bg-white text-foreground hover:border-primary/40'
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="circularityTabPill"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-2xl bg-[#0A3A28]"
                    />
                  )}
                  <div
                    className={cn(
                      'relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl',
                      active ? 'bg-[#55E6A0]/20 text-[#7AF0B6]' : 'bg-surface-mist text-forest'
                    )}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="relative z-10">
                    <span
                      className={cn(
                        'font-mono text-[10px] font-bold',
                        active ? 'text-[#55E6A0]' : 'text-primary'
                      )}
                    >
                      {item.code}
                    </span>
                    <div className="font-display text-sm font-extrabold">{item.shortLabel}</div>
                  </div>
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={currentPillar.code}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: MOTION_EASE.standard }}
              className="grid grid-cols-1 gap-8 rounded-3xl border border-border bg-white p-7 shadow-sm lg:grid-cols-12 lg:p-10"
            >
              {/* Left Specification Details */}
              <div className="space-y-4 lg:col-span-7">
                <span className="inline-block rounded-full bg-surface-mist px-3 py-1 font-mono text-[11px] font-bold text-forest">
                  {currentPillar.tag}
                </span>
                <h3 className="font-display text-2xl font-extrabold text-foreground sm:text-3xl">
                  {currentPillar.title}
                </h3>
                <p className="text-sm leading-relaxed text-foreground-secondary sm:text-base">
                  {currentPillar.summary}
                </p>

                <div className="space-y-2.5 pt-1">
                  {currentPillar.bullets.map((bullet) => (
                    <div key={bullet} className="flex items-start gap-2.5 text-sm text-foreground">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                        aria-hidden="true"
                      />
                      <span>{bullet}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-3">
                  <Link
                    to={currentPillar.to}
                    className="inline-flex items-center gap-2 rounded-full bg-forest px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-primary"
                  >
                    {currentPillar.linkLabel}
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>

              {/* Right Interactive Closed-Loop Pipeline Card */}
              <div className="flex flex-col justify-between rounded-3xl bg-[#082E20] p-6 text-white lg:col-span-5">
                <div>
                  <div className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#55E6A0]">
                    Closed-Loop Verification Flow
                  </div>
                  <div className="mt-4 space-y-3">
                    {currentPillar.loopNodes.map((node, idx) => (
                      <div
                        key={node}
                        className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.06] px-4 py-3"
                      >
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#4FE39C] font-mono text-xs font-extrabold text-[#052116]">
                          0{idx + 1}
                        </span>
                        <span className="font-display text-sm font-bold text-white">{node}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 rounded-2xl border border-[#55E6A0]/30 bg-[#052116]/85 p-4">
                  <div className="font-display text-2xl font-extrabold text-[#55E6A0]">
                    {currentPillar.metric.value}
                  </div>
                  <div className="text-xs font-medium text-white/80">
                    {currentPillar.metric.label}
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Verified Footprint Gauges */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <VisualStatRing
              value="0.25M MT"
              label="Industrial Waste Diverted"
              helper="Diverted from landfill via circular reuse"
              percent={88}
              index={0}
            />
            <VisualStatRing
              value="194M kL"
              label="Freshwater Conserved"
              helper="ZLD, recycling & watershed recharge"
              percent={94}
              index={1}
            />
            <VisualStatRing
              value="22M MT"
              label="Raw Materials Conserved"
              helper="Recycled inputs & by-product synergy"
              percent={85}
              index={2}
            />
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
