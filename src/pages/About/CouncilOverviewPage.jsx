import { useState } from 'react';
import { Building2, Compass, Globe2, Leaf, ShieldCheck, Sparkles } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Container } from '@/components/layout/Container';
import { ImageReveal } from '@/components/animations/ImageReveal';
import { ParallaxFrame } from '@/components/animations/ParallaxFrame';
import { Reveal } from '@/components/animations/Reveal';
import { AboutVisualHero } from '@/components/about/AboutVisualHero';
import {
  AboutNextBanner,
  BotanicalWaveBackdrop,
  VisualStatRing,
} from '@/components/about/AboutVisualBlocks';
import { EXTERNAL_PORTALS } from '@/constants/navigation';
import { MOTION_EASE, MOTION_VIEWPORT } from '@/constants/motion';
import { ROUTES } from '@/constants/routes';
import { ABOUT_PAGE_DATA } from '@/data/about';
import { ABOUT_SUBPAGES } from '@/data/subpages/aboutSubpages';
import { cn } from '@/utils/cn';

const COUNCIL_CARDS = [
  {
    code: '01',
    icon: Leaf,
    image: '/images/rated/4.jpg',
    title: 'Life-Cycle Evaluation',
    caption:
      'Beyond end-of-pipe compliance across raw material, process, product, and end-of-life.',
  },
  {
    code: '02',
    icon: Sparkles,
    image: '/images/rated/5.jpg',
    title: 'Ecological & Financial Gains',
    caption:
      'Measurable savings across manufacturing plants, Indian Railways units, and service campuses.',
  },
  {
    code: '03',
    icon: ShieldCheck,
    image: '/images/rated/6.jpg',
    title: 'Policy & Board MoUs',
    caption:
      'Joint institutional partnerships with Rajasthan (RSPCB) and Karnataka (KSPCB) Pollution Control Boards.',
  },
  {
    code: '04',
    icon: Compass,
    image: '/images/rated/7.jpg',
    title: 'Net-Zero & Circularity',
    caption:
      'Accelerating clean power, water stewardship, and industrial circular resource flows nationwide.',
  },
];

const MANDATE_MODES = [
  {
    id: 'lifecycle',
    label: 'Holistic Life-Cycle Standard',
    headline: 'A Paradigm Shift From Reactive Compliance to Measurable Green Leadership',
    summary:
      'Conceived in 2011 after consultations with 120 domain experts, the CII GreenCo Council aligns environmental performance directly with cost efficiency and global export competitiveness.',
    highlights: [
      { label: 'Scope', value: '10 Ecological Parameters (1,000 Pts)' },
      { label: 'Eligibility', value: 'Manufacturing, Services & Indian Railways' },
      { label: 'Verification', value: 'Site Assessment & Independent Judges’ Panel' },
    ],
  },
  {
    id: 'ecosystem',
    label: 'National & State Ecosystem',
    headline: 'Industry–Government–Civil Society Convergence Under CII Stewardship',
    summary:
      'CII operates through 12 dedicated Centres of Excellence—anchoring CII–Godrej GBC in Hyderabad as India’s premier clean-technology and green business catalyst.',
    highlights: [
      { label: 'Centres of Excellence', value: '12 National Innovation Hubs' },
      { label: 'Regulatory Alliances', value: 'RSPCB & KSPCB Active MoUs' },
      { label: 'Annual Theme 2024–25', value: 'Partnerships for Sustainable & Inclusive Growth' },
    ],
  },
];

export default function CouncilOverviewPage() {
  const pageData = ABOUT_SUBPAGES.councilOverview;
  const { ciiOverview } = ABOUT_PAGE_DATA;
  const [activeMandate, setActiveMandate] = useState(MANDATE_MODES[0].id);
  const prefersReducedMotion = useReducedMotion();

  const currentMandate = MANDATE_MODES.find((m) => m.id === activeMandate) || MANDATE_MODES[0];

  return (
    <>
      <AboutVisualHero
        eyebrow={pageData.eyebrow}
        title={pageData.title}
        accentLine="Building globally competitive green industry since 2011."
        description={pageData.description}
        breadcrumbLabel={pageData.breadcrumbLabel}
        parentBreadcrumb={pageData.parentBreadcrumb}
        action={{
          label: 'Visit CII Official Website',
          href: EXTERNAL_PORTALS.CII_HOME,
          external: true,
        }}
        vignettes={[
          {
            type: 'video',
            src: '/media/greenco-industry.mp4',
            alt: 'Clean industrial manufacturing sustainability operations',
          },
          {
            type: 'video',
            src: '/media/greenco-forest.mp4',
            alt: 'Ecological stewardship and green forest biodiversity',
          },
          {
            src: '/images/hero-sustainable-facility.jpg',
            alt: 'Solar and ecological benchmark facility',
            caption: 'CII • Since 2011',
          },
        ]}
      />

      {/* Visual Stage 1: CII Institutional Architecture & Orbital Network */}
      <section
        id="about-stage"
        className="relative overflow-hidden bg-surface-natural py-20 sm:py-24"
      >
        <BotanicalWaveBackdrop variant="light" />
        <Container size="wide" className="relative z-10 space-y-14">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            {/* Left Visual Architecture Showcase */}
            <Reveal className="lg:col-span-5">
              <div className="relative overflow-hidden rounded-[28px] border border-border bg-[#0A3A28] p-7 text-white shadow-2xl">
                <ParallaxFrame distancePercent={6} className="overflow-hidden rounded-2xl">
                  <ImageReveal>
                    <img
                      src="/images/hero-sustainable-facility.jpg"
                      alt="Green manufacturing and solar benchmark campus"
                      className="h-52 w-full object-cover"
                    />
                  </ImageReveal>
                </ParallaxFrame>

                {/* Institutional Orbital Ring Diagram */}
                <div className="mt-6 rounded-2xl border border-white/10 bg-white/[0.05] p-5 backdrop-blur-sm">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-mono font-bold uppercase tracking-widest text-[#55E6A0]">
                      2024–25 CII Theme
                    </span>
                    <Globe2 className="h-4 w-4 text-[#55E6A0]" aria-hidden="true" />
                  </div>
                  <p className="mt-2 font-display text-sm font-bold leading-snug text-white">
                    {ciiOverview.theme.replace('2024–25 Theme: ', '')}
                  </p>

                  <div className="mt-5 grid grid-cols-3 gap-2 border-t border-white/10 pt-4 text-center">
                    <div className="rounded-xl bg-white/[0.06] p-2.5">
                      <div className="font-display text-base font-extrabold text-[#55E6A0]">12</div>
                      <div className="text-[10px] text-white/75">Centres of Excellence</div>
                    </div>
                    <div className="rounded-xl bg-white/[0.06] p-2.5">
                      <div className="font-display text-base font-extrabold text-[#55E6A0]">
                        120
                      </div>
                      <div className="text-[10px] text-white/75">Founding Experts</div>
                    </div>
                    <div className="rounded-xl bg-white/[0.06] p-2.5">
                      <div className="font-display text-base font-extrabold text-[#55E6A0]">
                        294
                      </div>
                      <div className="text-[10px] text-white/75">Industry Bodies</div>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Right Clean Visual Metrics + Structured Beats */}
            <div className="space-y-8 lg:col-span-7">
              <Reveal className="space-y-3">
                <span className="inline-block font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-primary">
                  Institutional Mandate
                </span>
                <h2 className="font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
                  Confederation of Indian Industry & GreenCo Council
                </h2>
                <p className="max-w-2xl text-base leading-relaxed text-foreground-secondary">
                  A non-government, not-for-profit, industry-led platform partnering Industry,
                  Government, and civil society through consultative green transformation.
                </p>
              </Reveal>

              {/* 4 Animated Metric Gauges */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {ciiOverview.metrics.map((metric, idx) => (
                  <VisualStatRing
                    key={metric.label}
                    value={metric.value}
                    label={metric.label}
                    percent={[92, 85, 96, 80][idx]}
                    index={idx}
                  />
                ))}
              </div>

              {/* 3 Concise Architectural Beats instead of long prose paragraphs */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                {[
                  {
                    step: '01',
                    title: 'Advisory & Consultative',
                    copy: 'Shapes enabling industrial policy with regulators and civil society.',
                  },
                  {
                    step: '02',
                    title: 'SMEs to Global MNCs',
                    copy: 'Connects ~9,000 direct members and 365,000+ indirect enterprises.',
                  },
                  {
                    step: '03',
                    title: 'Apex Council Governance',
                    copy: 'CII GreenCo Council guides India’s voluntary rating standard since 2011.',
                  },
                ].map((beat) => (
                  <div
                    key={beat.step}
                    className="rounded-2xl border border-border bg-white p-4 shadow-xs"
                  >
                    <span className="font-mono text-xs font-bold text-primary">{beat.step}</span>
                    <div className="mt-1 font-display text-sm font-bold text-foreground">
                      {beat.title}
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                      {beat.copy}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Visual Stage 2: Deep Forest Interactive Switcher & Photo Cards */}
      <section className="relative overflow-hidden bg-[#082D1E] py-20 text-white sm:py-24">
        <BotanicalWaveBackdrop variant="dark" />
        <Container size="wide" className="relative z-10 space-y-12">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <Reveal className="max-w-2xl space-y-3">
              <span className="inline-block font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#55E6A0]">
                Core Purpose
              </span>
              <h2 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                Make India One of the Global Leaders in Green Businesses.
              </h2>
            </Reveal>

            {/* Interactive Mode Switcher */}
            <div
              role="tablist"
              aria-label="Council mandate perspective"
              className="inline-flex rounded-full border border-white/15 bg-white/[0.06] p-1 backdrop-blur-md"
            >
              {MANDATE_MODES.map((mode) => {
                const isActive = activeMandate === mode.id;
                return (
                  <button
                    key={mode.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveMandate(mode.id)}
                    className={cn(
                      'relative rounded-full px-4 py-2 text-xs font-semibold transition-colors',
                      isActive ? 'text-[#082D1E]' : 'text-white/75 hover:text-white'
                    )}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="councilMandatePill"
                        transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-[#C7F9DF]"
                      />
                    )}
                    <span className="relative z-10">{mode.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={currentMandate.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: -10 }}
              transition={{ duration: 0.28, ease: MOTION_EASE.standard }}
              className="grid grid-cols-1 gap-6 rounded-3xl border border-white/15 bg-white/[0.05] p-6 backdrop-blur-md lg:grid-cols-12 lg:p-8"
            >
              <div className="space-y-3 lg:col-span-6">
                <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#55E6A0]">
                  <Building2 className="h-4 w-4" aria-hidden="true" />
                  Verified Strategic Pillar
                </div>
                <h3 className="font-display text-xl font-bold text-white sm:text-2xl">
                  {currentMandate.headline}
                </h3>
                <p className="text-sm leading-relaxed text-white/75 sm:text-base">
                  {currentMandate.summary}
                </p>
              </div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 lg:col-span-6 lg:items-center">
                {currentMandate.highlights.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-2xl border border-white/10 bg-[#052116]/75 p-4"
                  >
                    <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#55E6A0]">
                      {item.label}
                    </div>
                    <div className="mt-1.5 font-display text-sm font-bold text-white">
                      {item.value}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>

          {/* 4 Visual Photography Cards */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {COUNCIL_CARDS.map((card, idx) => {
              const Icon = card.icon;
              return (
                <motion.article
                  key={card.code}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={MOTION_VIEWPORT}
                  transition={{ duration: 0.45, delay: idx * 0.08, ease: MOTION_EASE.standard }}
                  whileHover={prefersReducedMotion ? undefined : { y: -6 }}
                  className="group overflow-hidden rounded-3xl border border-white/15 bg-white/[0.06] backdrop-blur-sm transition-colors hover:border-[#4AE39A]/50"
                >
                  <div className="relative h-36 overflow-hidden">
                    <img
                      src={card.image}
                      alt={card.title}
                      className="h-full w-full object-cover transition-transform duration-slow group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#082D1E] via-[#082D1E]/30 to-transparent" />
                    <span className="absolute left-4 top-3 rounded-full bg-[#082D1E]/85 px-2.5 py-1 font-mono text-[10px] font-bold text-[#55E6A0]">
                      {card.code}
                    </span>
                  </div>
                  <div className="p-5">
                    <div className="flex items-center gap-2">
                      <Icon className="h-4 w-4 text-[#55E6A0]" aria-hidden="true" />
                      <h3 className="font-display text-base font-bold text-white">{card.title}</h3>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-white/75">{card.caption}</p>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </Container>
      </section>

      <AboutNextBanner
        eyebrow={pageData.cta.eyebrow}
        title={pageData.cta.title}
        description={pageData.cta.description}
        primaryAction={{ label: 'Vision, Mission & Journey', to: ROUTES.ABOUT_VISION_MISSION }}
        secondaryAction={{ label: 'Leadership & Governance', to: ROUTES.ABOUT_LEADERSHIP }}
      />
    </>
  );
}
