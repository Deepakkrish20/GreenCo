import { ArrowRight, Calendar, ExternalLink, Mail, MapPin, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'motion/react';
import { Container } from '@/components/layout/Container';
import { Reveal } from '@/components/animations/Reveal';
import { BotanicalWaveBackdrop } from '@/components/about/AboutVisualBlocks';
import { PortalShowcaseHero } from '@/components/shared/PortalShowcaseHero';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { EXTERNAL_PORTALS } from '@/constants/navigation';
import { MOTION_EASE, MOTION_VIEWPORT } from '@/constants/motion';
import { ROUTES } from '@/constants/routes';
import { EVENTS_PAGE_DATA } from '@/data/events';

/**
 * Events & Summits page styled in deep botanical forest & mint highlighting the 2026
 * National Calendar (IGCL, CII GreenCo Summit 2026, Environmental Best Practices Award)
 * and year-round capacity-building platforms.
 */
export default function EventsPage() {
  const { flagshipEvents, ongoingPrograms, eventLead } = EVENTS_PAGE_DATA;
  const prefersReducedMotion = useReducedMotion();

  return (
    <>
      <PortalShowcaseHero
        eyebrow={EVENTS_PAGE_DATA.eyebrow}
        title={EVENTS_PAGE_DATA.title}
        accentLine="Flagship national summits, sustainability leagues, awards & training calendars."
        description={EVENTS_PAGE_DATA.description}
        breadcrumbLabel="Events"
        anchors={[
          { label: '2026 Flagship Calendar', href: '#calendar' },
          { label: 'Continuous Capacity Programs', href: '#programs' },
          { label: 'Events Secretariat', href: '#secretariat' },
        ]}
        actions={
          <>
            <Button
              asChild
              size="lg"
              className="rounded-full bg-[#C7F9DF] px-6 font-semibold text-[#082D1E] hover:bg-white"
            >
              <a href={EXTERNAL_PORTALS.GREENCO_SUMMIT} target="_blank" rel="noopener noreferrer">
                Visit CII GreenCo Summit 2026
                <ExternalLink className="ml-2 h-4 w-4" aria-hidden="true" />
              </a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="rounded-full border-white/25 bg-transparent px-6 text-white hover:border-[#55E6A0] hover:bg-white/10 hover:text-white"
            >
              <a href="#calendar">View Full 2026 Schedule</a>
            </Button>
          </>
        }
        spotlightCard={
          <div className="space-y-3">
            <div className="relative overflow-hidden rounded-[22px]">
              <video
                autoPlay
                muted
                loop
                playsInline
                poster="/images/hero-sustainable-facility.jpg"
                aria-label="Clean wind energy and flagship sustainability summits"
                className="h-44 w-full object-cover"
              >
                <source src="/media/greenco-wind.mp4" type="video/mp4" />
              </video>
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#052116] via-transparent to-transparent" />
              <span className="absolute bottom-3 left-3 rounded-full border border-white/20 bg-[#052116]/80 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-widest text-[#7AF0B6]">
                2026 National Calendar
              </span>
            </div>
            <div className="grid grid-cols-3 gap-2 text-center">
              {[
                { value: 'Jun 2026', label: 'GreenCo Summit' },
                { value: 'Apr–May', label: 'IGCL Quiz' },
                { value: 'Oct 2026', label: 'Waste & Awards' },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-white/10 bg-white/[0.05] p-2.5"
                >
                  <div className="font-display text-sm font-extrabold text-[#55E6A0]">
                    {stat.value}
                  </div>
                  <div className="text-[10px] text-white/75">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        }
      />

      {/* Section 1: 2026 Flagship Events Calendar */}
      <section id="calendar" className="relative overflow-hidden bg-surface-natural py-20 sm:py-24">
        <BotanicalWaveBackdrop variant="light" />
        <Container size="wide" className="relative z-10 space-y-10">
          <Reveal className="max-w-2xl space-y-2">
            <span className="inline-block font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-primary">
              Chronological Schedule
            </span>
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
              2026 Flagship Summits, Leagues & Awards
            </h2>
            <p className="text-sm leading-relaxed text-foreground-secondary sm:text-base">
              Direct access to official CII-GreenCo microsites, award portals, and delegate
              platforms.
            </p>
          </Reveal>

          <div className="space-y-6">
            {flagshipEvents.map((ev, idx) => (
              <motion.article
                key={ev.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={MOTION_VIEWPORT}
                transition={{ duration: 0.45, delay: idx * 0.06, ease: MOTION_EASE.standard }}
                className={
                  ev.isFlagship
                    ? 'rounded-3xl border border-[#0A3A28] bg-[#0A3A28] p-7 text-white shadow-xl sm:p-9'
                    : 'rounded-3xl border border-border bg-white p-7 text-foreground shadow-sm sm:p-9'
                }
              >
                <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
                  {/* Date Leaf */}
                  <div
                    className={`border-b pb-5 lg:col-span-3 lg:border-b-0 lg:border-r lg:pb-0 lg:pr-6 ${
                      ev.isFlagship ? 'border-white/15' : 'border-border'
                    }`}
                  >
                    <span
                      className={`font-mono text-xs font-bold tracking-[0.18em] ${
                        ev.isFlagship ? 'text-[#7AF0B6]' : 'text-primary'
                      }`}
                    >
                      {ev.month} {ev.year}
                    </span>
                    <div
                      className={`mt-1 font-display text-4xl font-extrabold tracking-tight ${
                        ev.isFlagship ? 'text-white' : 'text-forest'
                      }`}
                    >
                      {ev.day}
                    </div>
                    <span
                      className={`mt-2 inline-flex items-center gap-1.5 text-xs font-medium ${
                        ev.isFlagship ? 'text-white/80' : 'text-foreground-secondary'
                      }`}
                    >
                      <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                      {ev.dateRange}
                    </span>
                  </div>

                  {/* Narrative */}
                  <div className="space-y-3 lg:col-span-6">
                    <Badge variant={ev.isFlagship ? 'emerald' : 'mint'}>{ev.tag}</Badge>
                    <h2
                      className={`font-display text-2xl font-bold ${
                        ev.isFlagship ? 'text-white' : 'text-forest'
                      }`}
                    >
                      {ev.title}
                    </h2>
                    <p
                      className={`flex items-center gap-1.5 text-xs font-semibold ${
                        ev.isFlagship ? 'text-[#55E6A0]' : 'text-primary'
                      }`}
                    >
                      <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{ev.venue}</span>
                    </p>
                    <p
                      className={`text-sm leading-relaxed ${
                        ev.isFlagship ? 'text-white/80' : 'text-foreground-secondary'
                      }`}
                    >
                      {ev.description}
                    </p>
                  </div>

                  {/* Actions */}
                  <div className="flex flex-col gap-3 lg:col-span-3 lg:items-end">
                    <a
                      href={ev.primaryHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold transition-colors ${
                        ev.isFlagship
                          ? 'bg-[#C7F9DF] text-[#082D1E] hover:bg-white'
                          : 'bg-[#0A3A28] text-white hover:bg-primary'
                      }`}
                    >
                      <span>{ev.primaryLabel}</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                    {ev.secondaryHref && (
                      <a
                        href={ev.secondaryHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 rounded-full border border-forest/25 bg-surface-natural px-5 py-2 text-xs font-semibold text-forest transition-colors hover:border-forest hover:bg-forest hover:text-white"
                      >
                        <span>{ev.secondaryLabel}</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </Container>
      </section>

      {/* Section 2: Deep Forest Year-Round Programs & Secretariat (#programs, #secretariat) */}
      <section
        id="programs"
        className="relative overflow-hidden bg-[#082E20] py-20 text-white sm:py-24"
      >
        <BotanicalWaveBackdrop variant="dark" />
        <Container size="wide" className="relative z-10 space-y-12">
          <Reveal className="max-w-2xl space-y-2">
            <span className="inline-block font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#55E6A0]">
              Continuous Engagement
            </span>
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Year-Round Training, Forums & Accreditation
            </h2>
            <p className="text-sm leading-relaxed text-white/75 sm:text-base">
              Ongoing learning and peer-networking platforms complementing annual flagship summits.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {ongoingPrograms.map((item, idx) => (
              <motion.div
                key={item.title}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={MOTION_VIEWPORT}
                transition={{ duration: 0.45, delay: idx * 0.08, ease: MOTION_EASE.standard }}
                whileHover={prefersReducedMotion ? undefined : { y: -4 }}
                className="flex flex-col justify-between rounded-3xl border border-white/15 bg-white/[0.06] p-7 backdrop-blur-md transition-colors hover:border-[#55E6A0]/50 hover:bg-white/[0.1]"
              >
                <div>
                  <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#55E6A0]">
                    {item.frequency}
                  </span>
                  <h3 className="mt-2 font-display text-lg font-bold text-white">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/75">{item.description}</p>
                </div>

                <div className="mt-6 border-t border-white/10 pt-4">
                  {item.external ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#7AF0B6] hover:text-white"
                    >
                      <span>{item.ctaLabel}</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ) : (
                    <Link
                      to={item.to}
                      className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#7AF0B6] hover:text-white"
                    >
                      <span>{item.ctaLabel}</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  )}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Secretariat Desk (#secretariat) */}
          <div
            id="secretariat"
            className="flex flex-col justify-between gap-6 rounded-3xl border border-white/15 bg-[#052116]/85 p-6 backdrop-blur-md sm:p-8 lg:flex-row lg:items-center"
          >
            <div>
              <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#55E6A0]">
                Events & Sponsorship Secretariat
              </span>
              <h3 className="mt-1 font-display text-xl font-bold text-white">{eventLead.name}</h3>
              <p className="text-sm text-white/75">{eventLead.role}</p>
            </div>
            <div className="flex flex-wrap gap-3 text-xs font-semibold">
              <a
                href={`mailto:${eventLead.email}`}
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.06] px-4 py-2.5 text-white transition-colors hover:border-[#55E6A0] hover:text-[#7AF0B6]"
              >
                <Mail className="h-3.5 w-3.5 text-[#55E6A0]" aria-hidden="true" />
                <span>{eventLead.email}</span>
              </a>
              <a
                href={`tel:${eventLead.phone.replace(/[^+\d]/g, '')}`}
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.06] px-4 py-2.5 text-white transition-colors hover:border-[#55E6A0] hover:text-[#7AF0B6]"
              >
                <Phone className="h-3.5 w-3.5 text-[#55E6A0]" aria-hidden="true" />
                <span>{eventLead.phone}</span>
              </a>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-6 rounded-3xl border border-white/15 bg-white/[0.05] p-8 backdrop-blur-md lg:flex-row lg:items-center lg:p-10">
            <div className="max-w-2xl space-y-2">
              <span className="inline-block font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#55E6A0]">
                Delegate & Exhibition Inquiries
              </span>
              <h2 className="font-display text-2xl font-extrabold text-white sm:text-3xl">
                Collaborate at GreenCo Summits & Awards
              </h2>
              <p className="text-sm text-white/75 sm:text-base">
                Reach our Hyderabad secretariat for delegate passes, award nominations, or technical
                exhibition booths.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button
                asChild
                size="lg"
                className="rounded-full bg-[#C7F9DF] px-6 font-semibold text-[#082D1E] hover:bg-white"
              >
                <Link to={`${ROUTES.CONTACT}?service=GreenCo%20Summit%20%26%20Events`}>
                  Contact Events Desk
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="rounded-full border-white/30 bg-transparent px-6 text-white hover:border-[#55E6A0] hover:bg-white/10 hover:text-white"
              >
                <Link to={`${ROUTES.RESOURCES}#case-studies`}>Explore Case Studies</Link>
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
