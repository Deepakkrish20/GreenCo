import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Droplets, Leaf, Recycle } from 'lucide-react';
import { Container } from '@/components/layout/Container';
import { Section } from '@/components/layout/Section';
import { Reveal } from '@/components/animations/Reveal';
import { StaggerGroup, StaggerItem } from '@/components/animations/StaggerGroup';
import { SectionHeading } from '@/components/sections/SectionHeading';
import { GoldBrushAccent } from '@/components/shared/GoldBrushAccent';
import { WaveHoverLayer } from '@/components/shared/WaveHoverLayer';
import { ROUTES } from '@/constants/routes';
import { CERTIFICATIONS_AND_SERVICES_DATA } from '@/data/home';

const CERT_ICONS = [Recycle, Droplets, Leaf];

/**
 * Combines the 3 specialized GreenCo environmental certifications
 * (asymmetric sticky editorial index + wide architectural cards with a rising
 * lower-half forest-green organic wave reveal on hover) with CII-Godrej GBC's
 * 6 technical sustainability advisory services.
 */
export function CertificationsAndServicesSection() {
  return (
    <Section
      id="certifications-services"
      surface="white"
      spacing="lg"
      className="relative overflow-x-clip border-t border-[#C6A464]/25"
    >
      <GoldBrushAccent variant="cornerTopRight" tone="light" />
      <GoldBrushAccent variant="dividerRibbon" tone="light" />

      <Container size="wide" className="relative z-10 space-y-24">
        {/* Part 1: Redesigned Asymmetric Specialized Recognition + Half-Wave Hover Cards */}
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Sticky Editorial Anchor Column */}
          <div className="space-y-7 lg:sticky lg:top-28 lg:col-span-4">
            <Reveal>
              <SectionHeading
                eyebrow={CERTIFICATIONS_AND_SERVICES_DATA.certificationsEyebrow}
                title={CERTIFICATIONS_AND_SERVICES_DATA.certificationsTitle}
                description="Targeted industrial transformation pathways spanning zero-waste circularity, net-positive water stewardship, and deep operational decarbonization."
              />
            </Reveal>

            <Reveal delay={0.08}>
              <div className="space-y-4 border-t border-border pt-6">
                {/* Architectural Twin-Frame Photo Vignette */}
                <div className="overflow-hidden rounded-2xl border border-[#C6A464]/35 bg-[#F4F8F5] p-2.5 shadow-xs">
                  <div className="grid grid-cols-2 gap-2">
                    <div className="overflow-hidden rounded-xl">
                      <img
                        src="/images/clean-industrial-plant.jpg"
                        alt="Clean industrial efficiency plant infrastructure"
                        width={240}
                        height={135}
                        loading="lazy"
                        decoding="async"
                        className="h-24 w-full object-cover transition-transform duration-500 hover:scale-105"
                      />
                    </div>
                    <div className="overflow-hidden rounded-xl">
                      <img
                        src="/images/zero-carbon-wind.jpg"
                        alt="Zero-carbon wind turbines generating clean industrial power"
                        width={240}
                        height={135}
                        loading="lazy"
                        decoding="async"
                        className="h-24 w-full object-cover transition-transform duration-500 hover:scale-105"
                      />
                    </div>
                  </div>
                  <div className="mt-2.5 flex items-center justify-between px-1 text-[11px] font-semibold text-forest">
                    <span>Industrial Field Impact</span>
                    <span className="font-mono text-primary">RE • ZLD • Circular</span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3">
                  <Link
                    to={ROUTES.SOLUTIONS}
                    className="inline-flex items-center gap-2 rounded-full bg-forest px-5 py-2.5 text-xs font-semibold text-white transition-all duration-fast hover:-translate-y-0.5 hover:bg-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <span>Explore Solutions &amp; Pathways</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right Wide Architectural Showcase Cards with Lower-Half Green Wave Reveal */}
          <div className="space-y-5 lg:col-span-8">
            {CERTIFICATIONS_AND_SERVICES_DATA.certifications.map((cert, idx) => {
              const Icon = CERT_ICONS[idx] || Leaf;
              const code = String(idx + 1).padStart(2, '0');

              return (
                <Reveal key={cert.title} delay={idx * 0.06}>
                  <Link
                    to={cert.to || `${ROUTES.RATING}#certifications`}
                    data-cert-wave-card
                    className="group relative block overflow-hidden rounded-[1.75rem] border border-border bg-white shadow-sm transition-all duration-500 hover:-translate-y-1 hover:border-[#14532D]/40 hover:shadow-[0_24px_55px_-22px_rgba(20,83,45,0.28)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    {/* Lower-Half Deep Forest Green Wave Layer (Rises from bottom to cover ONLY ~50% height on hover) */}
                    <div
                      data-cert-wave-layer
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-[62%] translate-y-full opacity-0 transition-all duration-500 ease-out group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100"
                    >
                      <svg
                        viewBox="0 0 1200 180"
                        preserveAspectRatio="none"
                        className="h-full w-[112%] -translate-x-[2%] transition-transform duration-700 ease-out group-hover:translate-x-0"
                      >
                        {/* Soft translucent mint back ridge */}
                        <path
                          d="M0,22 C220,2 440,56 720,20 C940,0 1080,40 1200,16 L1200,180 L0,180 Z"
                          fill="#1B6B3A"
                          fillOpacity="0.35"
                        />
                        {/* Primary rich forest green half-card wave */}
                        <path
                          d="M0,30 C240,66 520,6 820,38 C1020,58 1120,24 1200,34 L1200,180 L0,180 Z"
                          fill="#14532D"
                        />
                      </svg>
                    </div>

                    {/* Split Card Content: Upper 50% crisp White / Lower 50% transitions smoothly over green wave */}
                    <div className="relative z-10 flex flex-col">
                      {/* Upper ~50% Zone (Always clean white backdrop + dark ink + inset photo vignette) */}
                      <div className="flex items-center justify-between gap-4 px-6 pb-4 pt-6 sm:px-8 sm:pt-7">
                        <div className="flex items-center gap-4">
                          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-primary/20 bg-surface-mist text-forest transition-transform duration-300 group-hover:scale-105">
                            <Icon className="h-5 w-5" aria-hidden="true" />
                          </span>
                          <div>
                            <div className="flex items-center gap-2.5">
                              <span className="font-mono text-[11px] font-bold text-primary">
                                {code}
                              </span>
                              <span className="rounded-full bg-[#E8F5EC] px-2.5 py-0.5 text-[11px] font-semibold text-forest">
                                {cert.tier}
                              </span>
                            </div>
                            <h3 className="mt-1.5 font-display text-lg font-bold tracking-tight text-forest sm:text-xl">
                              {cert.title}
                            </h3>
                          </div>
                        </div>

                        {cert.image && (
                          <div className="hidden h-16 w-28 shrink-0 overflow-hidden rounded-2xl border border-[#C6A464]/35 bg-surface-natural shadow-xs sm:block">
                            <img
                              src={cert.image}
                              alt={cert.title}
                              width={112}
                              height={64}
                              loading="lazy"
                              decoding="async"
                              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                            />
                          </div>
                        )}
                      </div>

                      {/* Lower ~50% Wave Zone (Transitions to crisp ivory text over the rising forest green wave) */}
                      <div className="flex flex-col justify-between gap-4 px-6 pb-6 pt-7 transition-colors duration-500 sm:flex-row sm:items-end sm:px-8 sm:pb-7">
                        <p className="max-w-xl text-sm leading-relaxed text-foreground-secondary transition-colors duration-500 group-hover:text-[#EEF7F0] group-focus-visible:text-[#EEF7F0]">
                          {cert.description}
                        </p>

                        <span className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-full border border-forest/20 bg-surface-natural px-4 py-2 text-xs font-semibold text-forest transition-all duration-500 group-hover:border-white/30 group-hover:bg-white group-hover:text-forest group-focus-visible:bg-white sm:self-end">
                          <span>Explore Pathway</span>
                          <ArrowRight
                            className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5"
                            aria-hidden="true"
                          />
                        </span>
                      </div>
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>

        {/* Part 2: 6 Advisory & Technical Services */}
        <div className="rounded-3xl border border-border bg-surface-natural p-6 sm:p-10 lg:p-12">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <Reveal>
              <SectionHeading
                eyebrow={CERTIFICATIONS_AND_SERVICES_DATA.servicesEyebrow}
                title={CERTIFICATIONS_AND_SERVICES_DATA.servicesTitle}
                description={CERTIFICATIONS_AND_SERVICES_DATA.servicesDescription}
              />
            </Reveal>

            <Reveal delay={0.1} className="shrink-0">
              <Link
                to={ROUTES.CONTACT}
                className="inline-flex items-center gap-2 rounded-full border border-forest/20 bg-white px-5 py-2.5 text-sm font-semibold text-forest transition-all duration-fast hover:border-forest hover:bg-forest hover:text-white"
              >
                <span>Request Advisory Consultation</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Reveal>
          </div>

          <StaggerGroup className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {CERTIFICATIONS_AND_SERVICES_DATA.services.map((service) => (
              <StaggerItem key={service.code}>
                <Link
                  to={`${ROUTES.CONTACT}?service=${encodeURIComponent(service.title)}`}
                  className="group wave-hover-card relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-border bg-white p-6 transition-all duration-fast hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <WaveHoverLayer />
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-bold tracking-widest text-primary">
                        {service.code}
                      </span>
                      <ArrowUpRight
                        className="h-4 w-4 text-foreground-muted transition-transform duration-fast group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-forest"
                        aria-hidden="true"
                      />
                    </div>
                    <h3 className="mt-2 font-display text-lg font-bold text-forest transition-colors group-hover:text-primary">
                      {service.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-foreground-secondary">
                      {service.summary}
                    </p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-primary">
                    <span>Request Advisory</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform duration-fast group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </Link>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </Container>
    </Section>
  );
}
