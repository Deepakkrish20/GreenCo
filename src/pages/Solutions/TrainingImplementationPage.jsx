import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ExternalLink, GraduationCap, Laptop, MapPin, Users } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { Container } from '@/components/layout/Container';
import { Reveal } from '@/components/animations/Reveal';
import { BotanicalWaveBackdrop } from '@/components/about/AboutVisualBlocks';
import {
  SolutionEditorialHero,
  SolutionNextBanner,
} from '@/components/solutions/SolutionsVisualBlocks';
import { EXTERNAL_PORTALS } from '@/constants/navigation';
import { MOTION_EASE, MOTION_VIEWPORT } from '@/constants/motion';
import { ROUTES } from '@/constants/routes';
import { RATING_PAGE_DATA } from '@/data/rating';
import { SOLUTIONS_SUBPAGES } from '@/data/subpages/solutionsSubpages';
import { cn } from '@/utils/cn';

const CURRICULUM_DAYS = [
  { id: 'all', label: 'All 11 Modules', range: [0, 11] },
  { id: 'day1', label: 'Day 01 • Core Utilities & GHG', range: [0, 6] },
  { id: 'day2', label: 'Day 02 • Circularity, LCA & Innovation', range: [6, 11] },
];

export default function TrainingImplementationPage() {
  const pageData = SOLUTIONS_SUBPAGES.trainingImplementation;
  const modules = RATING_PAGE_DATA.process.trainingModules;
  const [selectedDayId, setSelectedDayId] = useState('all');
  const prefersReducedMotion = useReducedMotion();

  const activeDay = CURRICULUM_DAYS.find((d) => d.id === selectedDayId) || CURRICULUM_DAYS[0];
  const visibleModules = modules.slice(activeDay.range[0], activeDay.range[1]);

  return (
    <>
      <SolutionEditorialHero
        eyebrow={pageData.eyebrow}
        title={pageData.title}
        accentLine="2-day intensive workshops, CII E-Learning & 135 Accredited Facilitators."
        description={pageData.description}
        breadcrumbLabel={pageData.breadcrumbLabel}
        action={{ label: 'Open CII E-Learning', href: EXTERNAL_PORTALS.ELEARNING, external: true }}
        secondaryAction={{
          label: 'View Facilitator Directory',
          to: `${ROUTES.RESOURCES}#facilitators`,
          external: false,
        }}
        media={{
          type: 'image',
          src: '/images/hero-sustainable-facility.jpg',
          alt: 'CII GreenCo facility training and plant implementation campus',
        }}
        dockTag="Capability Building"
        dockStats={[
          { value: '2-Day', label: 'Intensive Workshop' },
          { value: '11 Modules', label: 'Core Technical Track' },
          { value: '135', label: 'Accredited Facilitators' },
        ]}
      />

      {/* Innovative Stage 1: Interactive 2-Day Workshop & 11-Module Curriculum Filter */}
      <section className="relative overflow-hidden bg-surface-natural py-20 sm:py-24">
        <BotanicalWaveBackdrop variant="light" />
        <Container size="wide" className="relative z-10 space-y-10">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <Reveal className="max-w-2xl space-y-2">
              <span className="inline-block font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-primary">
                Post-Registration Capacity Building
              </span>
              <h2 className="font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
                2-Day GreenCo Training Program & Modules
              </h2>
              <p className="text-sm leading-relaxed text-foreground-secondary sm:text-base">
                Conducted for cross-functional enterprise teams immediately following GreenCo
                registration to calibrate baseline performance and identify improvement gaps.
              </p>
            </Reveal>

            <div
              role="tablist"
              aria-label="Workshop curriculum schedule"
              className="inline-flex flex-wrap gap-1.5 rounded-full border border-border bg-white p-1.5 shadow-xs"
            >
              {CURRICULUM_DAYS.map((day) => {
                const active = day.id === selectedDayId;
                return (
                  <button
                    key={day.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedDayId(day.id)}
                    className={cn(
                      'relative rounded-full px-4 py-2 text-xs font-semibold transition-colors',
                      active ? 'text-white' : 'text-foreground-secondary hover:text-forest'
                    )}
                  >
                    {active && (
                      <motion.span
                        layoutId="trainingDayTab"
                        transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                        className="absolute inset-0 rounded-full bg-[#0A3A28]"
                      />
                    )}
                    <span className="relative z-10">{day.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {visibleModules.map((mod) => {
              const globalIdx = modules.indexOf(mod);
              return (
                <motion.div
                  key={mod}
                  layout={!prefersReducedMotion}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, ease: MOTION_EASE.standard }}
                  className="flex flex-col justify-between rounded-3xl border border-border bg-white p-5 shadow-xs transition-all hover:border-primary/40 hover:shadow-md"
                >
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-surface-mist px-2.5 py-0.5 font-mono text-[10px] font-bold text-forest">
                      MODULE {String(globalIdx + 1).padStart(2, '0')}
                    </span>
                    <GraduationCap className="h-4 w-4 text-primary" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-display text-base font-bold leading-snug text-foreground">
                    {mod}
                  </h3>
                </motion.div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Visual Stage 2: Deep Forest 3-Tier Handholding, E-Learning & Facilitator Ecosystem */}
      <section className="relative overflow-hidden bg-[#082E20] py-20 text-white sm:py-24">
        <BotanicalWaveBackdrop variant="dark" />
        <Container size="wide" className="relative z-10 space-y-10">
          <Reveal className="max-w-2xl space-y-2">
            <span className="inline-block font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#55E6A0]">
              On-Site & Digital Execution
            </span>
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Handholding Support, E-Learning & Facilitator Ecosystem
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {[
              {
                code: 'SUPPORT 01',
                icon: MapPin,
                title: 'CII Handholding Site Visits',
                summary:
                  'CII engineers visit plant sites to validate data adequacy, guide short-term improvements, and network technology vendors.',
              },
              {
                code: 'SUPPORT 02',
                icon: Laptop,
                title: 'GreenCo Online E-Learning Portal',
                summary:
                  'Self-paced & cohort digital modules hosted at ciielearn.in covering sustainability concepts and GreenCo methodology.',
                href: EXTERNAL_PORTALS.ELEARNING,
                linkLabel: 'Open CII E-Learning Portal',
              },
              {
                code: 'SUPPORT 03',
                icon: Users,
                title: '135 Accredited GreenCo Facilitators',
                summary:
                  'Independent CII-certified professionals guiding plants from gap analysis through assessment award.',
                to: `${ROUTES.RESOURCES}#facilitators`,
                linkLabel: 'View Facilitator Directory',
              },
            ].map((card, idx) => {
              const Icon = card.icon;
              return (
                <motion.article
                  key={card.code}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={MOTION_VIEWPORT}
                  transition={{ duration: 0.45, delay: idx * 0.08, ease: MOTION_EASE.standard }}
                  whileHover={prefersReducedMotion ? undefined : { y: -5 }}
                  className="flex flex-col justify-between rounded-3xl border border-white/15 bg-white/[0.06] p-7 backdrop-blur-md transition-colors hover:border-[#55E6A0]/55"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#55E6A0]">
                        {card.code}
                      </span>
                      <Icon className="h-5 w-5 text-[#7AF0B6]" aria-hidden="true" />
                    </div>
                    <h3 className="mt-4 font-display text-xl font-bold text-white">{card.title}</h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-white/75">{card.summary}</p>
                  </div>

                  {card.href && (
                    <a
                      href={card.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold text-[#7AF0B6] hover:text-white"
                    >
                      {card.linkLabel}
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                  {card.to && (
                    <Link
                      to={card.to}
                      className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold text-[#7AF0B6] hover:text-white"
                    >
                      {card.linkLabel}
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  )}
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
