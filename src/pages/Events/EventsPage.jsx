import { ArrowRight, Calendar, ExternalLink, Mail, MapPin, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Container } from '@/components/layout/Container';
import { Section } from '@/components/layout/Section';
import { Reveal } from '@/components/animations/Reveal';
import { CTABanner } from '@/components/sections/CTABanner';
import { SectionHeading } from '@/components/sections/SectionHeading';
import { PageHeader } from '@/components/shared/PageHeader';
import { WaveHoverLayer } from '@/components/shared/WaveHoverLayer';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { EXTERNAL_PORTALS } from '@/constants/navigation';
import { ROUTES } from '@/constants/routes';
import { EVENTS_PAGE_DATA } from '@/data/events';

/**
 * Events & Summits page highlighting the 2026 National Calendar (IGCL,
 * CII GreenCo Summit 2026, Environmental Best Practices Award & Waste Summit)
 * and year-round capacity-building platforms.
 */
export default function EventsPage() {
  const { flagshipEvents, ongoingPrograms, eventLead } = EVENTS_PAGE_DATA;

  return (
    <>
      <PageHeader
        eyebrow={EVENTS_PAGE_DATA.eyebrow}
        title={EVENTS_PAGE_DATA.title}
        description={EVENTS_PAGE_DATA.description}
        breadcrumbLabel="Events"
        anchors={[
          { label: '2026 Flagship Calendar', href: '#calendar' },
          { label: 'Continuous Capacity Programs', href: '#programs' },
          { label: 'Events Secretariat', href: '#secretariat' },
        ]}
        actions={
          <Button asChild size="lg" variant="secondary" className="rounded-full">
            <a href={EXTERNAL_PORTALS.GREENCO_SUMMIT} target="_blank" rel="noopener noreferrer">
              Visit CII GreenCo Summit 2026
              <ExternalLink className="ml-1.5 h-4 w-4" aria-hidden="true" />
            </a>
          </Button>
        }
      />

      {/* Section 1: 2026 Flagship Events Calendar */}
      <Section id="calendar" surface="white" spacing="lg">
        <Container size="wide" className="space-y-12">
          <Reveal>
            <SectionHeading
              eyebrow="Chronological Schedule"
              title="2026 Flagship Summits, Leagues & Awards"
              description="Direct access to official CII-GreenCo microsites, award portals, and delegate platforms."
            />
          </Reveal>

          <div className="space-y-6">
            {flagshipEvents.map((ev) => (
              <article
                key={ev.id}
                className={
                  ev.isFlagship
                    ? 'group wave-hover-card relative overflow-hidden rounded-3xl border border-[#143A24] bg-[#143A24] p-7 text-white shadow-xl sm:p-9'
                    : 'group wave-hover-card relative overflow-hidden rounded-3xl border border-border bg-surface-natural p-7 text-foreground sm:p-9'
                }
              >
                <WaveHoverLayer tone={ev.isFlagship ? 'dark' : 'light'} />
                <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
                  {/* Date Leaf */}
                  <div
                    className={`border-b pb-5 lg:col-span-3 lg:border-b-0 lg:border-r lg:pb-0 lg:pr-6 ${
                      ev.isFlagship ? 'border-white/15' : 'border-border'
                    }`}
                  >
                    <span
                      className={`font-mono text-xs font-bold tracking-[0.18em] ${
                        ev.isFlagship ? 'text-[#D3B67A]' : 'text-primary'
                      }`}
                    >
                      {ev.month} {ev.year}
                    </span>
                    <div
                      className={`mt-1 font-display text-4xl font-bold tracking-tight ${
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
                        ev.isFlagship ? 'text-[#4ADE80]' : 'text-primary'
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
                          ? 'bg-white text-forest hover:bg-[#DCFCE7]'
                          : 'bg-forest text-white hover:bg-primary'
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
                        className="inline-flex items-center justify-center gap-2 rounded-full border border-forest/25 bg-white px-5 py-2 text-xs font-semibold text-forest transition-colors hover:border-forest hover:bg-forest hover:text-white"
                      >
                        <span>{ev.secondaryLabel}</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </Section>

      {/* Section 2: Year-Round Programs (#programs) */}
      <Section id="programs" surface="natural" spacing="lg" className="border-t border-border">
        <Container size="wide" className="space-y-12">
          <Reveal>
            <SectionHeading
              eyebrow="Continuous Engagement"
              title="Year-Round Training, Forums & Accreditation"
              description="Ongoing learning and peer-networking platforms complementing annual flagship summits."
            />
          </Reveal>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {ongoingPrograms.map((item) => (
              <div
                key={item.title}
                className="group wave-hover-card relative flex flex-col justify-between overflow-hidden rounded-2xl border border-border bg-white p-6 shadow-xs"
              >
                <WaveHoverLayer />
                <div>
                  <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-primary">
                    {item.frequency}
                  </span>
                  <h3 className="mt-2 font-display text-lg font-bold text-forest">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-foreground-secondary">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 border-t border-border pt-4">
                  {item.external ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-forest hover:text-primary"
                    >
                      <span>{item.ctaLabel}</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ) : (
                    <Link
                      to={item.to}
                      className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-forest hover:text-primary"
                    >
                      <span>{item.ctaLabel}</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Secretariat Desk (#secretariat) */}
          <div
            id="secretariat"
            className="group wave-hover-card relative flex flex-col justify-between gap-6 overflow-hidden rounded-3xl border border-border bg-white p-6 sm:p-8 lg:flex-row lg:items-center"
          >
            <WaveHoverLayer />
            <div>
              <span className="text-[11px] font-bold uppercase tracking-widest text-primary">
                Events & Sponsorship Secretariat
              </span>
              <h3 className="mt-1 font-display text-xl font-bold text-forest">{eventLead.name}</h3>
              <p className="text-sm text-foreground-secondary">{eventLead.role}</p>
            </div>
            <div className="flex flex-wrap gap-3 text-xs font-semibold">
              <a
                href={`mailto:${eventLead.email}`}
                className="inline-flex items-center gap-2 rounded-full border border-border bg-surface-natural px-4 py-2.5 text-forest hover:border-forest"
              >
                <Mail className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                <span>{eventLead.email}</span>
              </a>
              <a
                href={`tel:${eventLead.phone.replace(/[^+\d]/g, '')}`}
                className="inline-flex items-center gap-2 rounded-full border border-border bg-surface-natural px-4 py-2.5 text-forest hover:border-forest"
              >
                <Phone className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                <span>{eventLead.phone}</span>
              </a>
            </div>
          </div>

          <CTABanner
            variant="forest"
            eyebrow="Delegate & Exhibition Inquiries"
            title="Collaborate at GreenCo Summits & Awards"
            description="Reach our Hyderabad secretariat for delegate passes, award nominations, or technical exhibition booths."
            primaryAction={{
              label: 'Contact Events Desk',
              to: `${ROUTES.CONTACT}?service=GreenCo%20Summit%20%26%20Events`,
            }}
            secondaryAction={{
              label: 'Explore Case Studies',
              to: `${ROUTES.RESOURCES}#case-studies`,
            }}
          />
        </Container>
      </Section>
    </>
  );
}
