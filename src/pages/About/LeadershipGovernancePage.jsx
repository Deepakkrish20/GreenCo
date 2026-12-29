import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  Award,
  BadgeCheck,
  CheckCircle2,
  Mail,
  Phone,
  Scale,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Container } from '@/components/layout/Container';
import { Reveal } from '@/components/animations/Reveal';
import { AboutVisualHero } from '@/components/about/AboutVisualHero';
import { AboutNextBanner, BotanicalWaveBackdrop } from '@/components/about/AboutVisualBlocks';
import { MOTION_EASE, MOTION_VIEWPORT } from '@/constants/motion';
import { ROUTES } from '@/constants/routes';
import { ABOUT_PAGE_DATA } from '@/data/about';
import { ABOUT_SUBPAGES } from '@/data/subpages/aboutSubpages';
import { cn } from '@/utils/cn';

const VERIFICATION_STAGES = [
  {
    step: '01',
    shortLabel: 'V3 Submission',
    title: 'Facility Telemetry & Version 3 Filing',
    summary:
      'Industrial and service enterprises compile verified energy, GHG, water, waste, and LCA data under official Version 3 guidelines.',
    badge: 'Standardized Baseline',
  },
  {
    step: '02',
    shortLabel: 'Site Validation',
    title: 'On-Site Assessor & CII Verification',
    summary:
      'Independent subject-matter assessors alongside CII representatives inspect plant operations and validate on-ground sustainability documentation.',
    badge: 'Impartial Field Review',
  },
  {
    step: '03',
    shortLabel: 'Judges’ Panel',
    title: 'Independent Judges’ Panel Award',
    summary:
      'Verified 1,000-point scores undergo final scrutiny by an independent Judges’ Panel before tier certification (Bronze to Platinum+) is awarded.',
    badge: 'Zero Conflict Oversight',
  },
  {
    step: '04',
    shortLabel: 'Annual Sustenance',
    title: '3-Year Certification Cycle & Sustenance Reviews',
    summary:
      'Continuous improvement is safeguarded through annual sustenance progress tracking across every 3-year GreenCo rating validity cycle.',
    badge: 'Continual Improvement',
  },
];

export default function LeadershipGovernancePage() {
  const pageData = ABOUT_SUBPAGES.leadershipGovernance;
  const { careers } = ABOUT_PAGE_DATA;
  const [activeStage, setActiveStage] = useState(VERIFICATION_STAGES[0].step);
  const prefersReducedMotion = useReducedMotion();

  const currentStage =
    VERIFICATION_STAGES.find((stage) => stage.step === activeStage) || VERIFICATION_STAGES[0];

  return (
    <>
      <AboutVisualHero
        eyebrow={pageData.eyebrow}
        title={pageData.title}
        accentLine="Impartial multi-stage verification & CII GreenCo Council stewardship."
        description={pageData.description}
        breadcrumbLabel={pageData.breadcrumbLabel}
        parentBreadcrumb={pageData.parentBreadcrumb}
        vignettes={[
          {
            type: 'video',
            src: '/media/greenco-hero.mp4',
            alt: 'Solar energy transformation across certified facilities',
          },
          {
            type: 'video',
            src: '/media/greenco-industry.mp4',
            alt: 'Modern clean-tech manufacturing operations',
          },
          {
            src: '/images/hero-sustainable-facility.jpg',
            alt: 'Solar and resource leadership plant',
            caption: '135 Certified Facilitators',
          },
        ]}
      />

      {/* Visual Stage 1: Interactive 4-Stage Assessment Governance Pipeline & Council Stewardship */}
      <section
        id="about-stage"
        className="relative overflow-hidden bg-surface-natural py-20 sm:py-24"
      >
        <BotanicalWaveBackdrop variant="light" />
        <Container size="wide" className="relative z-10 space-y-12">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            {/* Left Interactive 4-Stage Verification Pipeline */}
            <div className="space-y-6 lg:col-span-7">
              <Reveal className="space-y-2">
                <span className="inline-block font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-primary">
                  Apex Oversight
                </span>
                <h2 className="font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
                  CII GreenCo Council & Assessment Integrity
                </h2>
                <p className="text-sm leading-relaxed text-foreground-secondary sm:text-base">
                  Select any verification stage to inspect how CII GreenCo maintains independent,
                  rigorous scoring integrity from data submission through 3-year sustenance.
                </p>
              </Reveal>

              {/* Step Selector Bar */}
              <div
                role="tablist"
                aria-label="Assessment verification stages"
                className="grid grid-cols-2 gap-2.5 sm:grid-cols-4"
              >
                {VERIFICATION_STAGES.map((stage) => {
                  const isActive = stage.step === activeStage;
                  return (
                    <button
                      key={stage.step}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveStage(stage.step)}
                      className={cn(
                        'relative rounded-2xl border p-3.5 text-left transition-colors',
                        isActive
                          ? 'border-transparent text-white'
                          : 'border-border bg-white text-foreground hover:border-primary/40'
                      )}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="governanceStagePill"
                          transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                          className="absolute inset-0 rounded-2xl bg-[#0A3A28]"
                        />
                      )}
                      <div className="relative z-10">
                        <div
                          className={cn(
                            'font-mono text-[10px] font-bold',
                            isActive ? 'text-[#55E6A0]' : 'text-primary'
                          )}
                        >
                          STAGE {stage.step}
                        </div>
                        <div className="mt-1 font-display text-xs font-bold leading-tight">
                          {stage.shortLabel}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={currentStage.step}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.24, ease: MOTION_EASE.standard }}
                  className="rounded-3xl border border-border bg-white p-7 shadow-sm"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-2 rounded-full bg-surface-mist px-3 py-1 font-mono text-[11px] font-bold text-forest">
                      <CheckCircle2 className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                      {currentStage.badge}
                    </span>
                    <span className="font-mono text-xs font-bold text-muted-foreground">
                      Step {currentStage.step} / 04
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-xl font-bold text-foreground sm:text-2xl">
                    {currentStage.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-foreground-secondary sm:text-base">
                    {currentStage.summary}
                  </p>
                </motion.div>
              </AnimatePresence>

              {/* 3 Governance Pillar Cards */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                {[
                  {
                    icon: Award,
                    tag: 'Apex Body',
                    title: 'CII GreenCo Council',
                    summary:
                      'Guides national roadmap, net-zero targets, state board partnerships, and policy advocacy.',
                  },
                  {
                    icon: Scale,
                    tag: 'Independent Review',
                    title: 'Assessors & Judges’ Panel',
                    summary:
                      'Subject-matter assessors verify plant telemetry prior to impartial Judges’ Panel award.',
                  },
                  {
                    icon: Users,
                    tag: 'Accredited Network',
                    title: '135 CII Certified Facilitators',
                    summary:
                      'Vetted engineers accredited for 3-year terms under strict confidentiality codes.',
                    to: `${ROUTES.RESOURCES}#facilitators`,
                    linkLabel: 'Browse Facilitators',
                  },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.title}
                      className="flex flex-col justify-between rounded-2xl border border-border bg-white p-5 shadow-xs transition-all hover:border-primary/35 hover:shadow-md"
                    >
                      <div>
                        <div className="flex items-center justify-between">
                          <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-primary">
                            {item.tag}
                          </span>
                          <Icon className="h-4 w-4 text-forest" aria-hidden="true" />
                        </div>
                        <h3 className="mt-2.5 font-display text-base font-bold text-foreground">
                          {item.title}
                        </h3>
                        <p className="mt-1.5 text-xs leading-relaxed text-foreground-secondary">
                          {item.summary}
                        </p>
                      </div>
                      {item.to && (
                        <Link
                          to={item.to}
                          className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-primary hover:text-forest"
                        >
                          {item.linkLabel}
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </Link>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right Apex Council Leadership Portrait & Visual Card */}
            <Reveal delay={0.1} className="lg:col-span-5">
              <div className="overflow-hidden rounded-[28px] border border-border bg-[#0A3A28] text-white shadow-xl">
                <div className="relative h-52 overflow-hidden">
                  <video
                    autoPlay
                    muted
                    loop
                    playsInline
                    poster="/images/hero-sustainable-facility.jpg"
                    aria-label="Clean industrial facility solar and green infrastructure"
                    className="h-full w-full object-cover"
                  >
                    <source src="/media/greenco-industry.mp4" type="video/mp4" />
                  </video>
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A3A28] via-[#0A3A28]/40 to-transparent" />
                  <div className="absolute bottom-4 left-6 right-6 flex items-center justify-between">
                    <span className="rounded-full bg-[#C7F9DF] px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[#082D1E]">
                      Council Stewardship
                    </span>
                    <ShieldCheck className="h-5 w-5 text-[#55E6A0]" aria-hidden="true" />
                  </div>
                </div>

                <div className="space-y-5 p-7">
                  <div>
                    <div className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#55E6A0]">
                      Current Chairman
                    </div>
                    <h3 className="mt-1 font-display text-2xl font-extrabold text-white">
                      Mr. Vikram Kasbekar
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-white/75">
                      Chairman, CII GreenCo Council — steering industry leadership, sector
                      adaptation, and India’s national industrial net-zero transition.
                    </p>
                  </div>

                  <div className="border-t border-white/10 pt-5">
                    <div className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#55E6A0]">
                      Founding Legacy (Since 2011)
                    </div>
                    <h4 className="mt-1 font-display text-lg font-bold text-white">
                      Mr. Pradeep Bhargava
                    </h4>
                    <p className="mt-1 text-xs leading-relaxed text-white/75">
                      Founding Chairman guiding the establishment of CII GreenCo’s pioneering
                      voluntary life-cycle rating framework across India.
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Visual Stage 2: Deep Forest Executive & Secretariat Directory */}
      <section className="relative overflow-hidden bg-[#082D1E] py-20 text-white sm:py-24">
        <BotanicalWaveBackdrop variant="dark" />
        <Container size="wide" className="relative z-10 space-y-10">
          <Reveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="inline-block font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#55E6A0]">
                CII–Sohrabji Godrej GBC Secretariat
              </span>
              <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                GreenCo Leadership & Program Contacts
              </h2>
            </div>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-4 py-1.5 text-xs font-medium text-white/85">
              <BadgeCheck className="h-4 w-4 text-[#55E6A0]" aria-hidden="true" />
              Direct CII–Godrej GBC Technical Contacts
            </span>
          </Reveal>

          {/* Featured Executive Director Banner */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={MOTION_VIEWPORT}
            transition={{ duration: 0.45, ease: MOTION_EASE.standard }}
            className="flex flex-col justify-between gap-6 rounded-3xl border border-[#55E6A0]/35 bg-white/[0.08] p-7 backdrop-blur-md lg:flex-row lg:items-center lg:p-8"
          >
            <div>
              <span className="rounded-full bg-[#C7F9DF] px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[#082D1E]">
                Executive Leadership
              </span>
              <h3 className="mt-3 font-display text-2xl font-extrabold text-white">
                {careers.executiveDirector.name}
              </h3>
              <p className="mt-1 text-sm text-white/80">{careers.executiveDirector.role}</p>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href={`mailto:${careers.executiveDirector.email}`}
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.06] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:border-[#55E6A0] hover:text-[#7AF0B6]"
              >
                <Mail className="h-3.5 w-3.5 text-[#55E6A0]" aria-hidden="true" />
                {careers.executiveDirector.email}
              </a>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.06] px-4 py-2.5 text-xs font-semibold text-white">
                <Phone className="h-3.5 w-3.5 text-[#55E6A0]" aria-hidden="true" />
                {careers.executiveDirector.phone}
              </span>
            </div>
          </motion.div>

          {/* 4 Secretariat Program Lead Cards */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {careers.contacts.map((contact, idx) => (
              <motion.div
                key={contact.email}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={MOTION_VIEWPORT}
                transition={{ duration: 0.45, delay: idx * 0.07, ease: MOTION_EASE.standard }}
                whileHover={prefersReducedMotion ? undefined : { y: -4 }}
                className="flex flex-col justify-between rounded-3xl border border-white/15 bg-white/[0.05] p-6 backdrop-blur-sm transition-colors hover:border-[#55E6A0]/50 hover:bg-white/[0.09]"
              >
                <div>
                  <div className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#55E6A0]">
                    {contact.area}
                  </div>
                  <h3 className="mt-2 font-display text-lg font-bold text-white">{contact.name}</h3>
                  <p className="mt-1 text-xs text-white/70">{contact.role}</p>
                </div>

                <div className="mt-5 space-y-2 border-t border-white/10 pt-4 text-xs">
                  <a
                    href={`mailto:${contact.email}`}
                    className="flex items-center gap-2 text-white/85 transition-colors hover:text-[#7AF0B6]"
                  >
                    <Mail className="h-3.5 w-3.5 shrink-0 text-[#55E6A0]" aria-hidden="true" />
                    <span className="truncate">{contact.email}</span>
                  </a>
                  <a
                    href={`tel:${contact.phone.replace(/\s+/g, '')}`}
                    className="flex items-center gap-2 text-white/85 transition-colors hover:text-[#7AF0B6]"
                  >
                    <Phone className="h-3.5 w-3.5 shrink-0 text-[#55E6A0]" aria-hidden="true" />
                    <span>{contact.phone}</span>
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      <AboutNextBanner
        eyebrow={pageData.cta.eyebrow}
        title={pageData.cta.title}
        description={pageData.cta.description}
        primaryAction={{ label: 'Visit Contact Desk', to: ROUTES.CONTACT }}
        secondaryAction={{ label: 'CII Green Business Centre', to: ROUTES.ABOUT_CII_GBC }}
      />
    </>
  );
}
