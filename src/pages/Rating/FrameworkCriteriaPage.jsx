import { useState } from 'react';
import { BookOpen, ExternalLink, FileCheck2, Gauge, Layers } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Container } from '@/components/layout/Container';
import { Reveal } from '@/components/animations/Reveal';
import { BotanicalWaveBackdrop } from '@/components/about/AboutVisualBlocks';
import { RatingEditorialHero, RatingNextBanner } from '@/components/rating/RatingVisualBlocks';
import { MOTION_EASE, MOTION_VIEWPORT } from '@/constants/motion';
import { ROUTES } from '@/constants/routes';
import { RATING_FRAMEWORK_DATA } from '@/data/home';
import { RESOURCES_PAGE_DATA } from '@/data/resources';
import { RATING_SUBPAGES } from '@/data/subpages/ratingSubpages';
import { cn } from '@/utils/cn';

const RSPCB_PARAMETERS = [
  { name: 'Energy Efficiency', points: 150, focus: 'Thermal & electrical efficiency benchmarks' },
  { name: 'Water Conservation', points: 100, focus: 'Specific water reduction & ZLD stewardship' },
  { name: 'Renewable Energy', points: 100, focus: 'Solar, wind & clean power sourcing mix' },
  {
    name: 'Greenhouse Gas (GHG) Mitigation',
    points: 100,
    focus: 'Scope 1 & 2 decarbonization roadmap',
  },
  { name: 'Waste Management', points: 100, focus: 'Diversion from landfill & circular recovery' },
  {
    name: 'Material Conservation, Recycling & Recyclability',
    points: 100,
    focus: 'Raw material intensity & closed-loop reuse',
  },
  { name: 'Green Supply Chain', points: 100, focus: 'Vendor greening & sustainable logistics' },
  {
    name: 'Product Stewardship & Life Cycle Aspects',
    points: 125,
    focus: 'LCA studies, eco-design & end-of-life',
  },
  {
    name: 'Innovation for Environment',
    points: 50,
    focus: 'Process breakthroughs & clean technology',
  },
  {
    name: 'Green Infrastructure & Ecology',
    points: 75,
    focus: 'Green buildings, biodiversity & eco-campus',
  },
];

export default function FrameworkCriteriaPage() {
  const pageData = RATING_SUBPAGES.frameworkCriteria;
  const v3Guide = RESOURCES_PAGE_DATA.referenceGuides[0];
  const [matrixMode, setMatrixMode] = useState('core');
  const [selectedParamIdx, setSelectedParamIdx] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  const activeList = matrixMode === 'core' ? RATING_FRAMEWORK_DATA.parameters : RSPCB_PARAMETERS;
  const inspectedParam = activeList[selectedParamIdx] || activeList[0];

  const circumference = 2 * Math.PI * 52;

  return (
    <>
      <RatingEditorialHero
        eyebrow={pageData.eyebrow}
        title={pageData.title}
        accentLine="1,000 points across 10 holistic ecological & life-cycle dimensions."
        description={pageData.description}
        breadcrumbLabel={pageData.breadcrumbLabel}
        parentBreadcrumb={pageData.parentBreadcrumb}
        action={{
          label: 'Download Version 3 Guide (PDF)',
          href: v3Guide.href,
          external: true,
        }}
        secondaryAction={{
          label: 'Rating Levels & Benefits',
          to: ROUTES.RATING_LEVELS,
          external: false,
        }}
        metrics={[
          { value: '1,000', label: 'Total Evaluation Points' },
          { value: '10', label: 'Ecological Parameters' },
          { value: '3 Years', label: 'Rating Cycle Validity' },
        ]}
        showcaseTitle="Scoring Weight Distribution"
        showcaseBadge="Version 3"
      >
        <div className="flex flex-col items-center gap-6 sm:flex-row">
          {/* Circular Precision Ring */}
          <div className="relative flex h-32 w-32 shrink-0 items-center justify-center">
            <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90" aria-hidden="true">
              <circle
                cx="60"
                cy="60"
                r="52"
                fill="none"
                strokeWidth="10"
                stroke="rgba(255,255,255,0.1)"
              />
              <motion.circle
                cx="60"
                cy="60"
                r="52"
                fill="none"
                strokeWidth="10"
                strokeLinecap="round"
                stroke="#4FE39C"
                strokeDasharray={circumference}
                initial={
                  prefersReducedMotion
                    ? { strokeDashoffset: 0 }
                    : { strokeDashoffset: circumference }
                }
                animate={{ strokeDashoffset: circumference * 0.14 }}
                transition={{ duration: 1.0, ease: MOTION_EASE.standard }}
              />
            </svg>
            <div className="absolute text-center">
              <div className="font-display text-2xl font-extrabold text-white">1,000</div>
              <div className="font-mono text-[9px] uppercase tracking-widest text-[#7AF0B6]">
                MAX PTS
              </div>
            </div>
          </div>

          <div className="flex-1 space-y-2.5 text-xs">
            {[
              { label: 'Energy & GHG Decarbonization', pts: '325 pts', pct: '86%' },
              { label: 'Water, Material & Life-Cycle', pts: '375 pts', pct: '94%' },
              { label: 'Supply Chain, Ecology & Innovation', pts: '300 pts', pct: '78%' },
            ].map((band) => (
              <div key={band.label} className="space-y-1">
                <div className="flex items-center justify-between text-white/85">
                  <span className="truncate font-medium">{band.label}</span>
                  <span className="font-mono font-bold text-[#55E6A0]">{band.pts}</span>
                </div>
                <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
                  <div className="h-full rounded-full bg-[#4FE39C]" style={{ width: band.pct }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </RatingEditorialHero>

      {/* Visual Stage 1: Interactive Parameter Equalizer Explorer */}
      <section className="relative overflow-hidden bg-surface-natural py-20 sm:py-24">
        <BotanicalWaveBackdrop variant="light" />
        <Container size="wide" className="relative z-10 space-y-10">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <Reveal className="max-w-2xl space-y-2">
              <span className="inline-block font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-primary">
                Interactive Weightage Matrix
              </span>
              <h2 className="font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
                10-Parameter Point Allocation Explorer
              </h2>
              <p className="text-sm leading-relaxed text-foreground-secondary sm:text-base">
                {RATING_FRAMEWORK_DATA.description}
              </p>
            </Reveal>

            {/* Switch between Core Framework & CII-RSPCB Official Version */}
            <div
              role="tablist"
              aria-label="Framework point specification variant"
              className="inline-flex rounded-full border border-border bg-white p-1 shadow-xs"
            >
              {[
                { id: 'core', label: 'Core Rating Framework' },
                { id: 'rspcb', label: 'Version / RSPCB Specification' },
              ].map((tab) => {
                const isActive = matrixMode === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => {
                      setMatrixMode(tab.id);
                      setSelectedParamIdx(0);
                    }}
                    className={cn(
                      'relative rounded-full px-4 py-2 text-xs font-semibold transition-colors',
                      isActive ? 'text-white' : 'text-foreground-secondary hover:text-forest'
                    )}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="frameworkMatrixSwitch"
                        transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-[#0A3A28]"
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Left Interactive Proportional Bar Chart */}
            <div className="space-y-2.5 rounded-3xl border border-border bg-white p-6 shadow-sm lg:col-span-7">
              {activeList.map((item, idx) => {
                const active = selectedParamIdx === idx;
                const widthPercent = Math.round((item.points / 175) * 100);
                return (
                  <button
                    key={item.name}
                    type="button"
                    onMouseEnter={() => setSelectedParamIdx(idx)}
                    onClick={() => setSelectedParamIdx(idx)}
                    className={cn(
                      'w-full rounded-2xl border px-4 py-3 text-left transition-all',
                      active
                        ? 'border-primary/40 bg-surface-mist shadow-xs'
                        : 'border-transparent hover:bg-surface-natural'
                    )}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2.5">
                        <span className="font-mono text-[11px] font-bold text-primary">
                          P{String(idx + 1).padStart(2, '0')}
                        </span>
                        <span className="font-display text-sm font-bold text-foreground">
                          {item.name}
                        </span>
                      </div>
                      <span className="shrink-0 rounded-full bg-[#0A3A28] px-2.5 py-0.5 font-mono text-[11px] font-bold text-[#7AF0B6]">
                        {item.points} pts
                      </span>
                    </div>
                    <div className="mt-2 h-2 overflow-hidden rounded-full bg-surface-natural">
                      <motion.div
                        initial={prefersReducedMotion ? false : { width: 0 }}
                        animate={{ width: `${widthPercent}%` }}
                        transition={{
                          duration: 0.55,
                          delay: idx * 0.03,
                          ease: MOTION_EASE.standard,
                        }}
                        className={cn(
                          'h-full rounded-full transition-colors',
                          active ? 'bg-primary' : 'bg-forest/70'
                        )}
                      />
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Right Inspected Parameter Detail + Guide Download Card */}
            <div className="flex flex-col justify-between gap-6 lg:col-span-5">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${matrixMode}-${inspectedParam.name}`}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.24, ease: MOTION_EASE.standard }}
                  className="rounded-3xl border border-border bg-[#0A3A28] p-8 text-white shadow-xl"
                >
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-2 rounded-full bg-[#55E6A0]/15 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-widest text-[#7AF0B6]">
                      <Gauge className="h-3.5 w-3.5" aria-hidden="true" />
                      Parameter {String(selectedParamIdx + 1).padStart(2, '0')}
                    </span>
                    <span className="font-mono text-2xl font-extrabold text-[#55E6A0]">
                      {inspectedParam.points} <span className="text-xs font-medium">PTS</span>
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-2xl font-extrabold leading-snug text-white">
                    {inspectedParam.name}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/80 sm:text-base">
                    {inspectedParam.focus}
                  </p>

                  <div className="mt-6 grid grid-cols-2 gap-3 border-t border-white/10 pt-5 text-xs">
                    <div className="rounded-2xl bg-white/[0.06] p-3.5">
                      <div className="font-mono text-[10px] uppercase text-[#7AF0B6]">
                        Share of 1,000
                      </div>
                      <div className="mt-1 font-display text-lg font-bold text-white">
                        {((inspectedParam.points / 1000) * 100).toFixed(1)}%
                      </div>
                    </div>
                    <div className="rounded-2xl bg-white/[0.06] p-3.5">
                      <div className="font-mono text-[10px] uppercase text-[#7AF0B6]">
                        Verification
                      </div>
                      <div className="mt-1 font-display text-lg font-bold text-white">On-Site</div>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Official Version 3 Reference Guide Card */}
              <div className="rounded-3xl border border-border bg-white p-6 shadow-xs">
                <div className="flex items-start justify-between gap-4">
                  <div className="space-y-1.5">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-widest text-primary">
                      <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                      Official Handbook
                    </span>
                    <h3 className="font-display text-lg font-bold text-foreground">
                      {v3Guide.title}
                    </h3>
                    <p className="text-xs leading-relaxed text-foreground-secondary">
                      {v3Guide.description}
                    </p>
                  </div>
                  <FileCheck2 className="h-6 w-6 shrink-0 text-primary" aria-hidden="true" />
                </div>
                <a
                  href={v3Guide.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-2 rounded-full bg-forest px-5 py-2 text-xs font-semibold text-white transition-colors hover:bg-primary"
                >
                  Download Specification PDF
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Visual Stage 2: Deep Forest 10-Domain Precision Cards */}
      <section className="relative overflow-hidden bg-[#083121] py-20 text-white sm:py-24">
        <BotanicalWaveBackdrop variant="dark" />
        <Container size="wide" className="relative z-10 space-y-10">
          <Reveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="inline-block font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#55E6A0]">
                Complete 1,000-Point Footprint
              </span>
              <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                Ecological Parameters at a Glance
              </h2>
            </div>
            <span className="inline-flex items-center gap-2 text-xs text-white/75">
              <Layers className="h-4 w-4 text-[#55E6A0]" aria-hidden="true" />
              Manufacturing & Service Campuses
            </span>
          </Reveal>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {RATING_FRAMEWORK_DATA.parameters.map((param, idx) => (
              <motion.article
                key={param.name}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={MOTION_VIEWPORT}
                transition={{ duration: 0.4, delay: idx * 0.04, ease: MOTION_EASE.standard }}
                whileHover={prefersReducedMotion ? undefined : { y: -5 }}
                className="flex flex-col justify-between rounded-3xl border border-white/15 bg-white/[0.06] p-5 backdrop-blur-sm transition-colors hover:border-[#55E6A0]/55 hover:bg-white/[0.1]"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] font-bold text-[#7AF0B6]">
                      P{String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="rounded-full bg-[#C7F9DF] px-2.5 py-0.5 font-mono text-[11px] font-extrabold text-[#082D1E]">
                      {param.points} pts
                    </span>
                  </div>
                  <h3 className="mt-3 font-display text-base font-bold leading-snug text-white">
                    {param.name}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-white/75">{param.focus}</p>
                </div>
                <div className="mt-4 h-1 overflow-hidden rounded-full bg-white/10">
                  <div
                    className="h-full rounded-full bg-[#4FE39C]"
                    style={{ width: `${Math.round((param.points / 175) * 100)}%` }}
                  />
                </div>
              </motion.article>
            ))}
          </div>
        </Container>
      </section>

      <RatingNextBanner
        eyebrow={pageData.cta.eyebrow}
        title={pageData.cta.title}
        description={pageData.cta.description}
        primaryAction={{ label: 'Rating Levels & Benefits', to: ROUTES.RATING_LEVELS }}
        secondaryAction={{ label: 'Process & Eligibility', to: ROUTES.RATING_PROCESS }}
      />
    </>
  );
}
