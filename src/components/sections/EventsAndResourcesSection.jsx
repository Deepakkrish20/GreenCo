import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, ArrowUpRight, BookOpen, Calendar, ExternalLink } from 'lucide-react';
import { Container } from '@/components/layout/Container';
import { Section } from '@/components/layout/Section';
import { Reveal } from '@/components/animations/Reveal';
import { CTABanner } from '@/components/sections/CTABanner';
import { SectionHeading } from '@/components/sections/SectionHeading';
import { WaveHoverLayer } from '@/components/shared/WaveHoverLayer';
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

/**
 * Distinct Chronological Triptych 2026 National Calendar + Horizontal Knowledge Hub Shelf
 * + Closing Forest Portal CTA Banner.
 */
export function EventsAndResourcesSection() {
  return (
    <Section
      id="events-resources"
      surface="white"
      spacing="lg"
      className="relative overflow-hidden"
    >
      <Container size="wide" className="space-y-20">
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

        {/* Part 2: Architectural Knowledge Hub Horizontal Index Strip */}
        <Reveal>
          <div className="space-y-6">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <SectionHeading
                eyebrow="Knowledge Hub"
                title="Guides & Publications."
                description="Official GreenCo technical handbooks, annual sustainability reports, and case studies."
              />
              <Link
                to={ROUTES.RESOURCES}
                className="shrink-0 text-xs font-bold uppercase tracking-widest text-primary underline decoration-primary/40 underline-offset-4 hover:text-forest"
              >
                Browse All Resources →
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
              {HOME_RESOURCES_LINKS.map((resource, idx) => {
                const tileBody = (
                  <div className="group wave-hover-card relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-border bg-surface-natural p-5 transition-all duration-300 hover:-translate-y-1 hover:border-forest/40 hover:bg-white hover:shadow-md">
                    <WaveHoverLayer />
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-white text-forest shadow-xs transition-colors group-hover:bg-forest group-hover:text-white">
                          <BookOpen className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <span className="font-mono text-[10px] font-bold text-foreground-muted">
                          0{idx + 1}
                        </span>
                      </div>

                      <h3 className="mt-4 font-display text-sm font-bold leading-snug text-forest group-hover:text-primary">
                        {resource.label}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-foreground-secondary">
                        {resource.description}
                      </p>
                    </div>

                    <div className="mt-4 flex items-center gap-1 text-[11px] font-semibold text-primary">
                      <span>{resource.external ? 'Open Portal' : 'Access Guide'}</span>
                      {resource.external ? (
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      ) : (
                        <ArrowRight
                          className="h-3 w-3 transition-transform group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      )}
                    </div>
                  </div>
                );

                return resource.external ? (
                  <a
                    key={resource.label}
                    href={resource.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block h-full"
                  >
                    {tileBody}
                  </a>
                ) : (
                  <Link key={resource.label} to={resource.to} className="block h-full">
                    {tileBody}
                  </Link>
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
            title="Ready to make your facility greener, smarter and more competitive?"
            description="Submit your plant assessment via the CII GreenCo Portal or schedule a direct technical consultation with CII-Godrej GBC engineers."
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
