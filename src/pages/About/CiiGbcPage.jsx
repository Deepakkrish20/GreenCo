import {
  ArrowUpRight,
  Building2,
  ExternalLink,
  GraduationCap,
  MapPin,
  Sparkles,
} from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { Container } from '@/components/layout/Container';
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

const ECOSYSTEM_NODES = [
  {
    tag: 'National Hub',
    title: 'CII–Sohrabji Godrej GBC Campus',
    subtitle: 'Centre of Excellence for Green Business & Clean Tech',
    detail: 'Survey No. 64, Kothaguda Post, Near Hitec City, Hyderabad – 500084',
    contact: 'greenco.gbc@cii.in',
    href: 'mailto:greenco.gbc@cii.in',
    external: false,
    actionLabel: 'Email Hyderabad Hub',
  },
  {
    tag: 'National HQ',
    title: 'CII National Headquarters',
    subtitle: 'Confederation of Indian Industry',
    detail: 'The Mantosh Sondhi Centre, 23 Institutional Area, Lodi Road, New Delhi – 110 003',
    contact: 'Tel: +91 11 45771000',
    href: EXTERNAL_PORTALS.CII_HOME,
    external: true,
    actionLabel: 'Visit CII Portal',
  },
  {
    tag: 'Assessment Workspace',
    title: 'GreenCo Assessment Portal',
    subtitle: 'Digital Enterprise Registration & Submissions',
    detail: 'Official registration, documentation submission, and facility assessment tracking.',
    contact: 'green-co.cubegtp.com',
    href: EXTERNAL_PORTALS.PORTAL_LOGIN,
    external: true,
    actionLabel: 'Open Assessment Portal',
  },
  {
    tag: 'Capacity Building',
    title: 'CII GreenCo E-Learning Portal',
    subtitle: 'Structured Sustainability Learning Modules',
    detail:
      'Online training modules on Version 3 criteria, energy optimization, and decarbonization.',
    contact: 'ciielearn.in',
    href: EXTERNAL_PORTALS.ELEARNING,
    external: true,
    actionLabel: 'Explore E-Learning',
  },
];

export default function CiiGbcPage() {
  const pageData = ABOUT_SUBPAGES.ciiGbc;
  const { gbcSection } = ABOUT_PAGE_DATA;
  const prefersReducedMotion = useReducedMotion();

  return (
    <>
      <AboutVisualHero
        eyebrow={pageData.eyebrow}
        title={pageData.title}
        accentLine="India’s Centre of Excellence for clean technology, LCA & green manufacturing."
        description={pageData.description}
        breadcrumbLabel={pageData.breadcrumbLabel}
        parentBreadcrumb={pageData.parentBreadcrumb}
        action={{ label: 'Contact Hyderabad HQ', to: ROUTES.CONTACT, external: false }}
        vignettes={[
          {
            src: '/images/hero-sustainable-facility.jpg',
            alt: 'Solar and green building infrastructure',
          },
          {
            type: 'video',
            src: '/media/greenco-forest.mp4',
            alt: 'Botanical conservation and green belt surrounding GBC',
          },
          {
            type: 'video',
            src: '/media/greenco-wind.mp4',
            alt: 'Clean renewable energy transition leadership',
            caption: 'Hyderabad HQ',
          },
        ]}
      />

      {/* Visual Stage 1: Architectural Campus Media Showcase & Core Capabilities */}
      <section
        id="about-stage"
        className="relative overflow-hidden bg-surface-natural py-20 sm:py-24"
      >
        <BotanicalWaveBackdrop variant="light" />
        <Container size="wide" className="relative z-10 space-y-12">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            {/* Left Live Architectural Facility Reel Card */}
            <Reveal className="lg:col-span-6">
              <div className="relative overflow-hidden rounded-[30px] border border-border bg-[#0A3A28] p-4 text-white shadow-2xl">
                <div className="relative overflow-hidden rounded-2xl">
                  <video
                    autoPlay
                    muted
                    loop
                    playsInline
                    poster="/images/hero-sustainable-facility.jpg"
                    className="h-72 w-full object-cover sm:h-80"
                    aria-label="Clean industrial facility solar and ecological showcase"
                  >
                    <source src="/media/greenco-hero.mp4" type="video/mp4" />
                  </video>
                  <div className="absolute inset-0 bg-gradient-to-t from-[#062417] via-transparent to-[#062417]/20" />

                  <div className="absolute bottom-4 left-4 right-4 rounded-2xl border border-white/15 bg-[#062417]/85 p-4 backdrop-blur-md">
                    <div className="flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-widest text-[#55E6A0]">
                      <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                      Hyderabad Centre of Excellence
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-white/90">
                      Survey No. 64, Kothaguda Post, Near HITEC City, Hyderabad – 500084
                    </p>
                  </div>
                </div>

                {/* 4 Visual Capability Badges */}
                <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {[
                    { value: '12', label: 'Regional City Forums' },
                    { value: '2-Day', label: 'Capacity Workshops' },
                    { value: '1,000', label: 'Point Scoring Scale' },
                    { value: 'CBAM', label: '& LCA Readiness' },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="rounded-xl border border-white/10 bg-white/[0.06] px-3 py-2.5 text-center"
                    >
                      <div className="font-display text-base font-extrabold text-[#55E6A0]">
                        {item.value}
                      </div>
                      <div className="mt-0.5 text-[10px] leading-tight text-white/75">
                        {item.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            {/* Right Visual Capabilities Cards */}
            <div className="space-y-7 lg:col-span-6">
              <Reveal className="space-y-2">
                <span className="inline-block font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-primary">
                  Hyderabad Hub
                </span>
                <h2 className="font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
                  Advancing Green Buildings, Clean Energy & Industrial Sustainability
                </h2>
                <p className="text-sm leading-relaxed text-foreground-secondary sm:text-base">
                  {gbcSection.description}
                </p>
              </Reveal>

              <div className="space-y-4">
                {gbcSection.highlights.map((item, idx) => (
                  <motion.div
                    key={item.title}
                    initial={prefersReducedMotion ? false : { opacity: 0, x: 16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={MOTION_VIEWPORT}
                    transition={{ duration: 0.45, delay: idx * 0.08, ease: MOTION_EASE.standard }}
                    whileHover={prefersReducedMotion ? undefined : { x: 4 }}
                    className="flex items-start gap-4 rounded-2xl border border-border bg-white p-5 shadow-xs transition-all hover:border-primary/40 hover:shadow-md"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0A3A28] font-mono text-xs font-bold text-[#7AF0B6]">
                      0{idx + 1}
                    </span>
                    <div>
                      <h3 className="font-display text-base font-bold text-foreground">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-foreground-secondary sm:text-sm">
                        {item.text}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          {/* Quantified Advisory Reach Strip */}
          <div className="grid grid-cols-1 gap-4 pt-2 sm:grid-cols-3">
            <VisualStatRing
              value="10 Parameters"
              label="Integrated Life-Cycle Domains"
              helper="From Energy & GHG to Green Supply Chain"
              percent={90}
              index={0}
            />
            <VisualStatRing
              value="12 Forums"
              label="Regional GreenCo City Chapters"
              helper="Driving cluster-level peer learning"
              percent={78}
              index={1}
            />
            <VisualStatRing
              value="Net Zero"
              label="Decarbonization & CBAM Practice"
              helper="LCA, GHG inventory & SBTi advisory"
              percent={88}
              index={2}
            />
          </div>
        </Container>
      </section>

      {/* Visual Stage 2: Deep Forest Institutional Ecosystem & Portals Matrix */}
      <section className="relative overflow-hidden bg-[#082D1E] py-20 text-white sm:py-24">
        <BotanicalWaveBackdrop variant="dark" />
        <Container size="wide" className="relative z-10 space-y-10">
          <Reveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="inline-block font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#55E6A0]">
                Campus & Portals
              </span>
              <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                Institutional Ecosystem & Official Portals
              </h2>
            </div>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-4 py-1.5 text-xs text-white/80">
              <Sparkles className="h-3.5 w-3.5 text-[#55E6A0]" aria-hidden="true" />
              Direct Digital & Physical Touchpoints
            </div>
          </Reveal>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {ECOSYSTEM_NODES.map((node, idx) => (
              <motion.article
                key={node.title}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={MOTION_VIEWPORT}
                transition={{ duration: 0.45, delay: idx * 0.08, ease: MOTION_EASE.standard }}
                whileHover={prefersReducedMotion ? undefined : { y: -4 }}
                className="flex flex-col justify-between rounded-3xl border border-white/15 bg-white/[0.06] p-7 backdrop-blur-md transition-colors hover:border-[#55E6A0]/50 hover:bg-white/[0.1]"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-[#55E6A0]/15 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-widest text-[#7AF0B6]">
                      {node.tag}
                    </span>
                    {idx === 3 ? (
                      <GraduationCap className="h-4 w-4 text-[#55E6A0]" aria-hidden="true" />
                    ) : (
                      <Building2 className="h-4 w-4 text-[#55E6A0]" aria-hidden="true" />
                    )}
                  </div>
                  <h3 className="mt-4 font-display text-xl font-bold text-white">{node.title}</h3>
                  <p className="mt-1 text-xs font-medium text-[#7AF0B6]">{node.subtitle}</p>
                  <p className="mt-3 text-sm leading-relaxed text-white/75">{node.detail}</p>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
                  <span className="font-mono text-xs text-white/65">{node.contact}</span>
                  <a
                    href={node.href}
                    target={node.external ? '_blank' : undefined}
                    rel={node.external ? 'noopener noreferrer' : undefined}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#C7F9DF] px-4 py-1.5 text-xs font-semibold text-[#082D1E] transition-colors hover:bg-white"
                  >
                    {node.actionLabel}
                    {node.external ? (
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    ) : (
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                  </a>
                </div>
              </motion.article>
            ))}
          </div>
        </Container>
      </section>

      <AboutNextBanner
        eyebrow={pageData.cta.eyebrow}
        title={pageData.cta.title}
        description={pageData.cta.description}
        primaryAction={{ label: 'Apply / Register Facility', to: ROUTES.RATING_APPLY }}
        secondaryAction={{ label: 'Contact Technical Desk', to: ROUTES.CONTACT }}
      />
    </>
  );
}
