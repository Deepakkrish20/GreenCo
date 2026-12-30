import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Calendar,
  ExternalLink,
  FileText,
  Film,
  FolderKanban,
  GraduationCap,
  Newspaper,
} from 'lucide-react';
import { Container } from '@/components/layout/Container';
import { Section } from '@/components/layout/Section';
import { Reveal } from '@/components/animations/Reveal';
import { CTABanner } from '@/components/sections/CTABanner';
import { SectionHeading } from '@/components/sections/SectionHeading';
import { GoldBrushAccent } from '@/components/shared/GoldBrushAccent';
import { EXTERNAL_PORTALS } from '@/constants/navigation';
import { MOTION_DURATION, MOTION_EASE } from '@/constants/motion';
import { ROUTES } from '@/constants/routes';
import { HERO_DATA, HOME_RESOURCES_LINKS } from '@/data/home';
import { cn } from '@/utils/cn';

/**
 * Verified chronological sequence for 2026 National Calendar triptych:
 * Apr–May (IGCL) -> Jun (Flagship GreenCo Summit) -> Oct (Awards & Waste Summit).
 */
const CHRONOLOGICAL_CALENDAR = [
  {
    ...HERO_DATA.announcements[1], // 23 Apr – 23 May 2026
    monthCode: 'APR — MAY',
    dayNumber: '23',
    year: '2026',
    isFlagship: false,
  },
  {
    ...HERO_DATA.announcements[0], // 18–19 June 2026
    monthCode: 'JUNE',
    dayNumber: '18—19',
    year: '2026',
    isFlagship: true,
  },
  {
    ...HERO_DATA.announcements[2], // 8–9 October 2026
    monthCode: 'OCTOBER',
    dayNumber: '08—09',
    year: '2026',
    isFlagship: false,
  },
];

const KNOWLEDGE_VOLUME_META = [
  { icon: FileText, edition: 'Technical Framework • v3', tag: 'Handbooks & Reports' },
  { icon: FolderKanban, edition: '128 Verified Journeys', tag: 'Plant Case Archive' },
  { icon: Newspaper, edition: 'Sectoral Briefings', tag: 'Articles & Insights' },
  { icon: Film, edition: 'Official CII-GreenCo Media', tag: 'Films & Press' },
  { icon: GraduationCap, edition: 'CII Training Platform', tag: 'Online Modules' },
];

/**
 * Distinct Chronological Triptych 2026 National Calendar + Kinetic Expanding Knowledge Deck
 * + Closing Forest Portal CTA Banner.
 */
export function EventsAndResourcesSection() {
  const [activeResourceIdx, setActiveResourceIdx] = useState(0);
  return (
    <Section
      id="events-resources"
      surface="white"
      spacing="lg"
      className="relative overflow-hidden border-t border-[#C6A464]/25"
    >
      <GoldBrushAccent variant="cornerTopRight" tone="light" />
      <GoldBrushAccent variant="cornerBottomLeft" tone="light" />

      <Container size="wide" className="relative z-10 space-y-20">
        {/* Part 1: Chronological Editorial Calendar Triptych */}
        <div>
          <div className="flex flex-col justify-between gap-6 border-b border-border pb-8 lg:flex-row lg:items-end">
            <Reveal>
              <SectionHeading
                eyebrow="Events & Forums"
                title="2026 National Calendar."
                description="Flagship summits, leagues, and environmental award platforms convened chronologically across India."
              />
            </Reveal>

            <Reveal delay={0.08} className="flex items-center gap-4">
              <div className="hidden items-center gap-2 rounded-full border border-border bg-surface-natural px-4 py-2 text-xs font-semibold text-foreground-secondary sm:inline-flex">
                <Calendar className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                <span>APR → JUN → OCT 2026</span>
              </div>
              <Link
                to={ROUTES.EVENTS}
                className="inline-flex items-center gap-1.5 rounded-full border border-forest/20 bg-white px-5 py-2 text-xs font-semibold text-forest transition-colors hover:border-forest hover:bg-forest hover:text-white"
              >
                <span>All Events</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </Reveal>
          </div>

          {/* Horizontal Chronological Timeline Track (Desktop visual guide) */}
          <div className="relative mt-10 hidden lg:block" aria-hidden="true">
            <div className="h-px w-full bg-border" />
            <div className="grid grid-cols-3 gap-6">
              {CHRONOLOGICAL_CALENDAR.map((eventItem) => (
                <div key={eventItem.id} className="relative flex justify-start pl-8">
                  <span
                    className={cn(
                      '-mt-1.5 h-3 w-3 rounded-full border-2 border-white ring-1',
                      eventItem.isFlagship
                        ? 'bg-[#B6924E] ring-[#B6924E]'
                        : 'bg-forest ring-forest/30'
                    )}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* 3-Column Triptych Calendar Leaf Cards */}
          <div className="mt-6 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-3">
            {CHRONOLOGICAL_CALENDAR.map((eventItem, idx) => {
              const cardContent = (
                <motion.article
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: MOTION_DURATION.base,
                    delay: idx * 0.08,
                    ease: MOTION_EASE.standard,
                  }}
                  className={cn(
                    'group relative flex h-full flex-col justify-between overflow-hidden rounded-[1.75rem] border p-7 transition-all duration-500 hover:-translate-y-1.5',
                    eventItem.isFlagship
                      ? 'border-[#143A24] bg-[#143A24] text-white shadow-[0_28px_60px_-24px_rgba(20,58,36,0.55)]'
                      : 'border-border bg-surface-natural text-foreground hover:border-primary/40 hover:bg-white hover:shadow-[0_20px_50px_-24px_rgba(20,83,45,0.2)]'
                  )}
                >
                  {/* Top Editorial Typographic Date Stamp */}
                  <div>
                    <div
                      className={cn(
                        'flex items-baseline justify-between border-b pb-5',
                        eventItem.isFlagship ? 'border-white/15' : 'border-border'
                      )}
                    >
                      <div>
                        <span
                          className={cn(
                            'block font-mono text-[11px] font-bold tracking-[0.18em]',
                            eventItem.isFlagship ? 'text-[#D3B67A]' : 'text-primary'
                          )}
                        >
                          {eventItem.monthCode}
                        </span>
                        <span
                          className={cn(
                            'mt-1 block font-display text-3xl font-semibold tracking-tight tabular-nums sm:text-4xl',
                            eventItem.isFlagship ? 'text-white' : 'text-forest'
                          )}
                        >
                          {eventItem.dayNumber}
                        </span>
                      </div>

                      <span
                        className={cn(
                          'rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-wider',
                          eventItem.isFlagship
                            ? 'border border-[#D3B67A]/40 bg-[#D3B67A]/15 text-[#F4E8C9]'
                            : 'border border-border bg-white text-foreground-secondary'
                        )}
                      >
                        {eventItem.tag}
                      </span>
                    </div>

                    {/* Event Title & Venue Narrative */}
                    <div className="mt-6 space-y-2.5">
                      <h3
                        className={cn(
                          'font-display text-xl font-bold leading-snug',
                          eventItem.isFlagship
                            ? 'text-white'
                            : 'text-forest group-hover:text-primary'
                        )}
                      >
                        {eventItem.title}
                      </h3>
                      <p
                        className={cn(
                          'text-sm leading-relaxed',
                          eventItem.isFlagship ? 'text-white/80' : 'text-foreground-secondary'
                        )}
                      >
                        {eventItem.subtitle}
                      </p>
                    </div>
                  </div>

                  {/* Bottom Interactive Footer Action + Expanding Accent Line */}
                  <div className="mt-8 pt-4">
                    <div
                      className={cn(
                        'flex items-center justify-between text-xs font-semibold',
                        eventItem.isFlagship ? 'text-[#F4E8C9]' : 'text-forest'
                      )}
                    >
                      <span>{eventItem.date}</span>
                      <span className="inline-flex items-center gap-1.5 transition-transform duration-300 group-hover:translate-x-1">
                        <span>{eventItem.external ? 'Visit Microsite' : 'Event Details'}</span>
                        {eventItem.external ? (
                          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        ) : (
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        )}
                      </span>
                    </div>

                    <div
                      className={cn(
                        'mt-4 h-0.5 w-full origin-left scale-x-0 transition-transform duration-500 ease-out group-hover:scale-x-100',
                        eventItem.isFlagship ? 'bg-[#D3B67A]' : 'bg-forest'
                      )}
                      aria-hidden="true"
                    />
                  </div>
                </motion.article>
              );

              return eventItem.external ? (
                <a
                  key={eventItem.id}
                  href={eventItem.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block h-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {cardContent}
                </a>
              ) : (
                <Link
                  key={eventItem.id}
                  to={eventItem.href}
                  className="block h-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {cardContent}
                </Link>
              );
            })}
          </div>
        </div>

        {/* Part 2: Kinetic Expanding Horizontal Accordion Archive Deck */}
        <Reveal>
          <div className="space-y-8">
            <div className="flex flex-col justify-between gap-5 border-b border-border pb-6 lg:flex-row lg:items-end">
              <SectionHeading
                eyebrow="Knowledge Hub"
                title="Guides & Publications."
                description="Official GreenCo technical handbooks, annual sustainability reports, and case studies."
              />

              <div className="flex shrink-0 flex-wrap items-center gap-3">
                {/* Stepped Navigation Controls + Active Volume Indicator */}
                <div className="inline-flex items-center gap-1.5 rounded-full border border-[#14532D]/15 bg-[#F4F8F5] p-1">
                  <button
                    type="button"
                    aria-label="Previous Publication Volume"
                    onClick={() =>
                      setActiveResourceIdx(
                        (prev) => (prev - 1 + HOME_RESOURCES_LINKS.length) % HOME_RESOURCES_LINKS.length
                      )
                    }
                    className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-forest shadow-2xs transition-colors hover:bg-[#14532D] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                  <span className="px-2.5 font-mono text-[11px] font-bold text-forest tabular-nums">
                    0{activeResourceIdx + 1} / 0{HOME_RESOURCES_LINKS.length}
                  </span>
                  <button
                    type="button"
                    aria-label="Next Publication Volume"
                    onClick={() =>
                      setActiveResourceIdx((prev) => (prev + 1) % HOME_RESOURCES_LINKS.length)
                    }
                    className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-forest shadow-2xs transition-colors hover:bg-[#14532D] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>

                <Link
                  to={ROUTES.RESOURCES}
                  className="group inline-flex items-center gap-2 rounded-full bg-[#14532D] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white transition-all duration-fast hover:-translate-y-0.5 hover:bg-[#166534] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <span>Browse All Resources</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform duration-fast group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>

            {/* Interactive 5-Blade Horizontal Expanding Filmstrip Deck */}
            <div className="flex flex-col gap-3 lg:h-[420px] lg:flex-row lg:items-stretch">
              {HOME_RESOURCES_LINKS.map((resource, idx) => {
                const isActive = idx === activeResourceIdx;
                const meta = KNOWLEDGE_VOLUME_META[idx] || KNOWLEDGE_VOLUME_META[0];
                const Icon = meta.icon;

                const bladeInner = (
                  <div
                    className={cn(
                      'relative flex h-full w-full flex-col justify-between overflow-hidden rounded-[1.75rem] border p-6 transition-all duration-500 ease-out',
                      isActive
                        ? 'border-[#166534] bg-white shadow-[0_28px_64px_-22px_rgba(20,83,45,0.22)]'
                        : 'border-[#14532D]/12 bg-[#F3F8F5] hover:border-[#166534]/40 hover:bg-[#EBF4EE]'
                    )}
                  >
                    {/* Active blade continuous ambient orbital geometry */}
                    {isActive && (
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -right-14 -top-14 h-56 w-56"
                      >
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
                          className="h-full w-full rounded-full border border-dashed border-[#166534]/20 p-6"
                        >
                          <div className="h-full w-full rounded-full border border-[#22C55E]/20" />
                        </motion.div>
                      </div>
                    )}

                    {/* Top Bar: Large Editorial Index + Icon */}
                    <div className="relative z-10 flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <span
                          className={cn(
                            'flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border transition-all duration-300',
                            isActive
                              ? 'scale-105 border-[#14532D] bg-[#14532D] text-white shadow-sm'
                              : 'border-[#14532D]/12 bg-white text-forest'
                          )}
                        >
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </span>

                        {isActive && (
                          <motion.span
                            initial={{ opacity: 0, x: -8 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.25, ease: MOTION_EASE.out }}
                            className="inline-flex rounded-full border border-[#14532D]/15 bg-[#E6F4EC] px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-forest"
                          >
                            {meta.tag}
                          </motion.span>
                        )}
                      </div>

                      <span
                        className={cn(
                          'font-display font-bold tabular-nums transition-all duration-300',
                          isActive
                            ? 'text-4xl tracking-tight text-[#14532D]/18 sm:text-5xl'
                            : 'text-xl text-foreground-muted'
                        )}
                      >
                        0{idx + 1}
                      </span>
                    </div>

                    {/* Resting Vertical Connector Line (Desktop Unexpanded Blades Only) */}
                    {!isActive && (
                      <div className="my-4 hidden flex-1 items-center justify-center lg:flex" aria-hidden="true">
                        <div className="h-full w-px bg-[#14532D]/12 transition-colors group-hover:bg-[#166534]/35" />
                      </div>
                    )}

                    {/* Expanded Animated Content Reveal OR Resting Blade Footer */}
                    {isActive ? (
                      <motion.div
                        key={`expanded-${resource.label}`}
                        initial={{ opacity: 0, y: 14 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3, ease: MOTION_EASE.out }}
                        className="relative z-10 mt-6 space-y-5"
                      >
                        <div>
                          <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-primary">
                            {meta.edition}
                          </p>
                          <h3 className="mt-1.5 font-display text-2xl font-bold leading-snug tracking-tight text-forest sm:text-[1.65rem]">
                            {resource.label}
                          </h3>
                          <p className="mt-2.5 max-w-md text-sm leading-relaxed text-foreground-secondary">
                            {resource.description}
                          </p>
                        </div>

                        <div className="flex items-center justify-between border-t border-[#14532D]/10 pt-4">
                          <span className="inline-flex items-center gap-2 rounded-full bg-[#14532D] px-5 py-2.5 text-xs font-semibold text-white transition-colors group-hover:bg-[#166534]">
                            <span>{resource.external ? 'Open Portal' : 'Access Guide'}</span>
                            {resource.external ? (
                              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                            ) : (
                              <ArrowRight
                                className="h-3.5 w-3.5 transition-transform duration-fast group-hover:translate-x-1"
                                aria-hidden="true"
                              />
                            )}
                          </span>
                          <span className="hidden font-mono text-[10px] font-semibold uppercase tracking-widest text-foreground-muted sm:inline">
                            CII-Godrej GBC Archive
                          </span>
                        </div>
                      </motion.div>
                    ) : (
                      <div className="relative z-10 mt-4 flex items-end justify-between gap-2 lg:mt-0 lg:flex-col lg:items-start">
                        <div>
                          <span className="block font-mono text-[10px] font-semibold uppercase tracking-wider text-primary">
                            {meta.tag}
                          </span>
                          <h3 className="mt-1 font-display text-sm font-bold leading-snug text-forest group-hover:text-primary">
                            {resource.label}
                          </h3>
                        </div>

                        <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#14532D]/15 bg-white text-forest transition-transform duration-300 group-hover:translate-x-0.5 group-hover:border-[#14532D] group-hover:bg-[#14532D] group-hover:text-white lg:mt-3">
                          {resource.external ? (
                            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                          ) : (
                            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                          )}
                        </span>
                      </div>
                    )}
                  </div>
                );

                const sharedClasses = cn(
                  'group block min-w-0 rounded-[1.75rem] transition-[flex] duration-500 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary',
                  isActive ? 'lg:flex-[3.2]' : 'lg:flex-1'
                );
                const sharedStyle = { transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)' };

                return resource.external ? (
                  <a
                    key={resource.label}
                    href={resource.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    onMouseEnter={() => setActiveResourceIdx(idx)}
                    onFocus={() => setActiveResourceIdx(idx)}
                    style={sharedStyle}
                    className={sharedClasses}
                  >
                    {bladeInner}
                  </a>
                ) : (
                  <Link
                    key={resource.label}
                    to={resource.to}
                    onMouseEnter={() => setActiveResourceIdx(idx)}
                    onFocus={() => setActiveResourceIdx(idx)}
                    style={sharedStyle}
                    className={sharedClasses}
                  >
                    {bladeInner}
                  </Link>
                );
              })}
            </div>

            {/* Bottom Progress Ribbon Indicators */}
            <div className="flex items-center justify-center gap-2" aria-hidden="true">
              {HOME_RESOURCES_LINKS.map((resource, idx) => {
                const isActive = idx === activeResourceIdx;
                return (
                  <button
                    key={resource.label}
                    type="button"
                    tabIndex={-1}
                    onClick={() => setActiveResourceIdx(idx)}
                    className={cn(
                      'relative h-1.5 rounded-full transition-all duration-300',
                      isActive ? 'w-10 bg-[#14532D]' : 'w-2.5 bg-[#14532D]/20 hover:bg-[#14532D]/45'
                    )}
                  />
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* Part 3: Final Forest Green Promotional CTA Banner */}
        <Reveal>
          <CTABanner
            variant="forest"
            eyebrow="Measure • Improve • Transform"
            title="Ready to make your organization greener, smarter and more competitive?"
            description="Partner with CII–Godrej GBC engineers for technical advisory, net-zero decarbonization roadmaps, sector coalitions, regional forums, or voluntary GreenCo Rating assessments."
            primaryAction={{
              label: 'Apply for GreenCo Rating',
              href: EXTERNAL_PORTALS.PORTAL_LOGIN,
            }}
            secondaryAction={{
              label: 'Request a Consultation',
              to: ROUTES.GET_INVOLVED_CONSULTATION,
            }}
          />
        </Reveal>
      </Container>
    </Section>
  );
}
