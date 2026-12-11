import { Building2, ExternalLink, Globe, Mail, MapPin, Phone, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Container } from '@/components/layout/Container';
import { Section } from '@/components/layout/Section';
import { Reveal } from '@/components/animations/Reveal';
import { StaggerGroup, StaggerItem } from '@/components/animations/StaggerGroup';
import { CTABanner } from '@/components/sections/CTABanner';
import { SectionHeading } from '@/components/sections/SectionHeading';
import { PageHeader } from '@/components/shared/PageHeader';
import { WaveHoverLayer } from '@/components/shared/WaveHoverLayer';
import { Button } from '@/components/ui/Button';
import { EXTERNAL_PORTALS } from '@/constants/navigation';
import { ROUTES } from '@/constants/routes';
import { ABOUT_PAGE_DATA } from '@/data/about';
import { ABOUT_GREENCO_DATA } from '@/data/home';

/**
 * About GreenCo page covering CII institutional background, CII-Godrej GBC,
 * GreenCo Purpose/Vision/Mission, and Careers & Leadership Team (#careers).
 */
export default function AboutPage() {
  const { ciiOverview, gbcSection, careers } = ABOUT_PAGE_DATA;

  return (
    <>
      <PageHeader
        eyebrow={ABOUT_PAGE_DATA.eyebrow}
        title={ABOUT_PAGE_DATA.title}
        description={ABOUT_PAGE_DATA.description}
        breadcrumbLabel="About CII & GreenCo"
        anchors={[
          { label: 'Confederation of Indian Industry', href: '#cii-overview' },
          { label: 'CII-Godrej GBC & Purpose', href: '#gbc-mission' },
          { label: 'Careers & Leadership Team', href: '#careers' },
        ]}
        actions={
          <Button asChild size="lg" variant="secondary" className="rounded-full">
            <a href={EXTERNAL_PORTALS.CII_HOME} target="_blank" rel="noopener noreferrer">
              Visit CII Official Website
              <ExternalLink className="ml-1.5 h-4 w-4" aria-hidden="true" />
            </a>
          </Button>
        }
      />

      {/* Section 1: CII Overview */}
      <Section id="cii-overview" surface="white" spacing="lg">
        <Container size="wide" className="space-y-12">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            <Reveal className="space-y-6 lg:col-span-7">
              <SectionHeading eyebrow="Parent Institution" title={ciiOverview.title} />
              <div className="rounded-2xl border border-primary/20 bg-surface-natural px-5 py-3.5 text-sm font-semibold text-forest">
                {ciiOverview.theme}
              </div>
              <div className="space-y-4 text-base leading-relaxed text-foreground-secondary">
                {ciiOverview.paragraphs.map((paragraph) => (
                  <p key={paragraph.slice(0, 28)}>{paragraph}</p>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.1} className="space-y-5 lg:col-span-5">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {ciiOverview.metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="group wave-hover-card relative overflow-hidden rounded-2xl border border-border bg-surface-natural p-5"
                  >
                    <WaveHoverLayer />
                    <div className="font-display text-2xl font-bold text-forest">
                      {metric.value}
                    </div>
                    <p className="mt-1.5 text-xs font-medium text-foreground-secondary">
                      {metric.label}
                    </p>
                  </div>
                ))}
              </div>

              <div className="group wave-hover-card relative overflow-hidden rounded-2xl border border-border bg-white p-6 shadow-xs">
                <WaveHoverLayer />
                <span className="text-[11px] font-bold uppercase tracking-widest text-primary">
                  CII National Headquarters
                </span>
                <div className="mt-3 space-y-2.5 text-sm text-foreground-secondary">
                  <p className="flex items-start gap-2.5">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-forest" aria-hidden="true" />
                    <span>{ciiOverview.address}</span>
                  </p>
                  <p className="flex items-center gap-2.5">
                    <Phone className="h-4 w-4 shrink-0 text-forest" aria-hidden="true" />
                    <a href="tel:+911145771000" className="hover:text-forest">
                      {ciiOverview.phone}
                    </a>
                  </p>
                  <p className="flex items-center gap-2.5">
                    <Mail className="h-4 w-4 shrink-0 text-forest" aria-hidden="true" />
                    <a href={`mailto:${ciiOverview.email}`} className="hover:text-forest">
                      {ciiOverview.email}
                    </a>
                  </p>
                  <p className="flex items-center gap-2.5">
                    <Globe className="h-4 w-4 shrink-0 text-forest" aria-hidden="true" />
                    <a
                      href={ciiOverview.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-semibold text-forest underline decoration-primary/40 underline-offset-4"
                    >
                      www.cii.in
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* Section 2: CII-Godrej GBC & Core Pillars */}
      <Section id="gbc-mission" surface="natural" spacing="lg" className="border-t border-border">
        <Container size="wide" className="space-y-14">
          <Reveal>
            <SectionHeading
              eyebrow={gbcSection.eyebrow}
              title={gbcSection.title}
              description={gbcSection.description}
            />
          </Reveal>

          <StaggerGroup className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {gbcSection.highlights.map((item) => (
              <StaggerItem key={item.title}>
                <div className="group wave-hover-card relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-border bg-white p-6 shadow-xs">
                  <WaveHoverLayer />
                  <div>
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-surface-mist text-forest">
                      <Building2 className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h3 className="mt-4 font-display text-lg font-bold text-forest">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-foreground-secondary">
                      {item.text}
                    </p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
            {ABOUT_GREENCO_DATA.pillars.map((pillar) => (
              <div
                key={pillar.key}
                className="group wave-hover-card relative overflow-hidden rounded-2xl border border-border bg-white p-6 transition-shadow hover:shadow-md"
              >
                <WaveHoverLayer />
                <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-primary">
                  {pillar.label}
                </span>
                {pillar.text ? (
                  <p className="mt-3 text-sm leading-relaxed text-foreground">{pillar.text}</p>
                ) : (
                  <ul className="mt-3 space-y-2 text-sm text-foreground">
                    {pillar.points?.map((point) => (
                      <li key={point} className="flex items-start gap-2">
                        <span
                          className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* Section 3: Careers & GreenCo Team (#careers) */}
      <Section id="careers" surface="white" spacing="lg" className="border-t border-border">
        <Container size="wide" className="space-y-12">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <Reveal>
              <SectionHeading
                eyebrow={careers.eyebrow}
                title={careers.title}
                description={careers.description}
              />
            </Reveal>

            <Reveal delay={0.08}>
              <Button asChild size="lg" className="rounded-full">
                <Link to={`${ROUTES.CONTACT}?service=Careers%20%26%20Fellowship`}>
                  Submit Career Inquiry
                </Link>
              </Button>
            </Reveal>
          </div>

          <div className="group wave-hover-card relative overflow-hidden rounded-2xl border border-primary/20 bg-surface-natural p-6">
            <WaveHoverLayer />
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="space-y-1">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-primary">
                  <Users className="h-3.5 w-3.5" aria-hidden="true" />
                  Centre Leadership
                </span>
                <h3 className="font-display text-lg font-bold text-forest">
                  {careers.executiveDirector.name}
                </h3>
                <p className="text-sm text-foreground-secondary">{careers.executiveDirector.role}</p>
              </div>
              <div className="space-y-1 text-sm text-foreground-secondary sm:text-right">
                <p>
                  <a
                    href={`mailto:${careers.executiveDirector.email}`}
                    className="font-semibold text-forest hover:text-primary"
                  >
                    {careers.executiveDirector.email}
                  </a>
                </p>
                <p>{careers.executiveDirector.phone}</p>
              </div>
            </div>
            <p className="mt-4 border-t border-border pt-4 text-xs text-foreground-muted">
              {careers.note} Campus: {careers.address}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {careers.contacts.map((member) => (
              <div
                key={member.email}
                className="group wave-hover-card relative overflow-hidden rounded-2xl border border-border bg-white p-5 shadow-xs"
              >
                <WaveHoverLayer />
                <span className="text-[11px] font-bold uppercase tracking-wider text-primary">
                  {member.area}
                </span>
                <h3 className="mt-1.5 font-display text-base font-bold text-forest">
                  {member.name}
                </h3>
                <p className="text-xs text-foreground-secondary">{member.role}</p>

                <div className="mt-4 space-y-1.5 border-t border-border pt-3 text-xs text-foreground-secondary">
                  <a
                    href={`mailto:${member.email}`}
                    className="flex items-center gap-2 hover:text-forest"
                  >
                    <Mail className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                    <span className="truncate">{member.email}</span>
                  </a>
                  <a
                    href={`tel:${member.phone.replace(/[^+\d]/g, '')}`}
                    className="flex items-center gap-2 hover:text-forest"
                  >
                    <Phone className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                    <span>{member.phone}</span>
                  </a>
                </div>
              </div>
            ))}
          </div>

          <CTABanner
            variant="forest"
            eyebrow="GreenCo Assessment Portal"
            title="Explore the 1,000-Point GreenCo Rating System"
            description="Review parameter breakdowns, certification timelines, and State Pollution Control Board incentives."
            primaryAction={{ label: 'View Rating System', to: ROUTES.RATING }}
            secondaryAction={{
              label: 'Portal Registration',
              href: EXTERNAL_PORTALS.PORTAL_LOGIN,
            }}
          />
        </Container>
      </Section>
    </>
  );
}
