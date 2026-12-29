import {
  ArrowDown,
  ArrowRight,
  Building2,
  CheckCircle2,
  ChevronRight,
  Compass,
  ExternalLink,
  Globe,
  Mail,
  MapPin,
  Phone,
  Sparkles,
  Users,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'motion/react';
import { Container } from '@/components/layout/Container';
import { ImageReveal } from '@/components/animations/ImageReveal';
import { ParallaxFrame } from '@/components/animations/ParallaxFrame';
import { Reveal } from '@/components/animations/Reveal';
import { BotanicalWaveBackdrop, VisualStatRing } from '@/components/about/AboutVisualBlocks';
import { Button } from '@/components/ui/Button';
import { EXTERNAL_PORTALS } from '@/constants/navigation';
import { MOTION_EASE, MOTION_VIEWPORT } from '@/constants/motion';
import { ROUTES } from '@/constants/routes';
import { ABOUT_PAGE_DATA } from '@/data/about';
import { ABOUT_GREENCO_DATA } from '@/data/home';

const ANCHOR_PILLS = [
  { label: 'Confederation of Indian Industry', href: '#cii-overview' },
  { label: 'CII–Godrej GBC & Purpose', href: '#gbc-mission' },
  { label: 'Careers & Leadership Team', href: '#careers' },
];

/**
 * Elevated architectural About GreenCo page matching the deep botanical forest & mint theme
 * while presenting CII institutional heritage, GBC mission & pillars, and technical leadership.
 */
export default function AboutPage() {
  const { ciiOverview, gbcSection, careers } = ABOUT_PAGE_DATA;
  const prefersReducedMotion = useReducedMotion();

  return (
    <>
      {/* Hero Stage: Asymmetric Architectural Showcase in Deep Botanical Forest */}
      <section className="relative overflow-hidden bg-[#082E20] pb-16 pt-8 text-white sm:pb-20 sm:pt-10 lg:pb-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 top-12 h-96 w-96 rounded-full bg-[#4FE39C]/10 blur-3xl"
        />
        <BotanicalWaveBackdrop variant="dark" />

        <Container size="wide" className="relative z-10 space-y-10">
          {/* Top Breadcrumb + Anchor Jump Pills */}
          <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-5 lg:flex-row lg:items-center">
            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center gap-2 text-xs text-white/75"
            >
              <Link to={ROUTES.HOME} className="transition-colors hover:text-[#55E6A0]">
                Home
              </Link>
              <ChevronRight className="h-3.5 w-3.5 text-white/40" aria-hidden="true" />
              <span className="font-semibold text-[#55E6A0]">About CII & GreenCo</span>
            </nav>

            <div className="flex flex-wrap items-center gap-2">
              {ANCHOR_PILLS.map((anchor) => (
                <a
                  key={anchor.href}
                  href={anchor.href}
                  className="rounded-full border border-white/15 bg-white/[0.05] px-3.5 py-1 text-[11px] font-medium text-white/85 transition-colors hover:border-[#55E6A0]/55 hover:bg-white/10 hover:text-white"
                >
                  {anchor.label}
                </a>
              ))}
            </div>
          </div>

          {/* Split Editorial Grid */}
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="space-y-6 lg:col-span-6">
              <motion.span
                initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, ease: MOTION_EASE.standard }}
                className="inline-flex items-center gap-2 rounded-full border border-[#55E6A0]/30 bg-white/[0.06] px-4 py-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#7AF0B6]"
              >
                <Sparkles className="h-3.5 w-3.5 text-[#4FE39C]" aria-hidden="true" />
                {ABOUT_PAGE_DATA.eyebrow}
              </motion.span>

              <motion.h1
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.06, ease: MOTION_EASE.standard }}
                className="font-display text-4xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl"
              >
                {ABOUT_PAGE_DATA.title}
              </motion.h1>

              <motion.p
                initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.14, ease: MOTION_EASE.standard }}
                className="font-display text-lg font-bold leading-snug text-[#4AE39A] sm:text-xl lg:text-2xl"
              >
                125+ years of institutional stewardship driving India’s voluntary green industry
                standard since 2011.
              </motion.p>

              <motion.p
                initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2, ease: MOTION_EASE.standard }}
                className="max-w-xl text-sm leading-relaxed text-white/80 sm:text-base"
              >
                {ABOUT_PAGE_DATA.description}
              </motion.p>

              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.26, ease: MOTION_EASE.standard }}
                className="flex flex-wrap items-center gap-3 pt-1"
              >
                <Button
                  asChild
                  size="lg"
                  className="rounded-full bg-[#C7F9DF] px-6 font-semibold text-[#082D1E] hover:bg-white"
                >
                  <a href={EXTERNAL_PORTALS.CII_HOME} target="_blank" rel="noopener noreferrer">
                    Visit CII Official Website
                    <ExternalLink className="ml-2 h-4 w-4" aria-hidden="true" />
                  </a>
                </Button>

                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="rounded-full border-white/25 bg-transparent px-6 text-white hover:border-[#55E6A0] hover:bg-white/10 hover:text-white"
                >
                  <a href="#cii-overview">
                    Explore Overview
                    <ArrowDown className="ml-2 h-4 w-4" aria-hidden="true" />
                  </a>
                </Button>
              </motion.div>
            </div>

            {/* Right Dual Visual Campus Collage + 4-Cell Quick Footprint */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.14, ease: MOTION_EASE.standard }}
              className="lg:col-span-6"
            >
              <div className="overflow-hidden rounded-[30px] border border-white/15 bg-[#052116]/85 p-3 shadow-2xl backdrop-blur-xl">
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-12">
                  <div className="relative overflow-hidden rounded-[22px] sm:col-span-8">
                    <img
                      src="/images/hero-sustainable-facility.jpg"
                      alt="Solar and green manufacturing campus benchmark"
                      className="h-56 w-full object-cover sm:h-64"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#052116] via-transparent to-transparent" />
                    <span className="absolute bottom-3 left-3 rounded-full border border-white/20 bg-[#052116]/80 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-widest text-[#7AF0B6] backdrop-blur-md">
                      CII–Godrej GBC • Hyderabad
                    </span>
                  </div>
                  <div className="relative overflow-hidden rounded-[22px] sm:col-span-4">
                    <video
                      autoPlay
                      muted
                      loop
                      playsInline
                      poster="/images/hero-sustainable-facility.jpg"
                      aria-label="Clean renewable solar energy transition"
                      className="h-40 w-full object-cover sm:h-64"
                    >
                      <source src="/media/greenco-hero.mp4" type="video/mp4" />
                    </video>
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#052116]/80 via-transparent to-transparent" />
                  </div>
                </div>

                <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                  {ciiOverview.metrics.map((m) => (
                    <div
                      key={m.label}
                      className="rounded-2xl border border-white/10 bg-white/[0.05] p-3"
                    >
                      <div className="font-display text-base font-extrabold text-[#55E6A0] sm:text-lg">
                        {m.value}
                      </div>
                      <div className="mt-0.5 text-[10px] leading-tight text-white/75">
                        {m.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </Container>
      </section>

      {/* Section 1: Confederation of Indian Industry Overview & National HQ */}
      <section
        id="cii-overview"
        className="relative overflow-hidden bg-surface-natural py-20 sm:py-24"
      >
        <BotanicalWaveBackdrop variant="light" />
        <Container size="wide" className="relative z-10 space-y-12">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            {/* Left Institutional Narrative Beats */}
            <div className="space-y-6 lg:col-span-7">
              <Reveal className="space-y-3">
                <span className="inline-block font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-primary">
                  Parent Institution
                </span>
                <h2 className="font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
                  {ciiOverview.title}
                </h2>
              </Reveal>

              <Reveal delay={0.05}>
                <div className="rounded-2xl border border-primary/20 bg-[#0A3A28] px-6 py-4 text-sm font-semibold text-[#C7F9DF] shadow-md">
                  {ciiOverview.theme}
                </div>
              </Reveal>

              <div className="space-y-4">
                {ciiOverview.paragraphs.map((paragraph, idx) => (
                  <motion.div
                    key={paragraph.slice(0, 28)}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={MOTION_VIEWPORT}
                    transition={{ duration: 0.45, delay: idx * 0.06, ease: MOTION_EASE.standard }}
                    className="flex items-start gap-4 rounded-2xl border border-border bg-white p-5 shadow-xs"
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-surface-mist font-mono text-xs font-bold text-forest">
                      0{idx + 1}
                    </span>
                    <p className="text-sm leading-relaxed text-foreground-secondary sm:text-base">
                      {paragraph}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Right Animated Rings + New Delhi HQ Architectural Card */}
            <div className="space-y-5 lg:col-span-5">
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

              <Reveal delay={0.1}>
                <div className="rounded-3xl border border-border bg-[#0A3A28] p-7 text-white shadow-xl">
                  <span className="inline-block rounded-full bg-[#55E6A0]/15 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-widest text-[#7AF0B6]">
                    CII National Headquarters
                  </span>
                  <div className="mt-4 space-y-3 text-sm text-white/85">
                    <p className="flex items-start gap-2.5">
                      <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#55E6A0]" aria-hidden="true" />
                      <span>{ciiOverview.address}</span>
                    </p>
                    <p className="flex items-center gap-2.5">
                      <Phone className="h-4 w-4 shrink-0 text-[#55E6A0]" aria-hidden="true" />
                      <a href="tel:+911145771000" className="transition-colors hover:text-[#7AF0B6]">
                        {ciiOverview.phone}
                      </a>
                    </p>
                    <p className="flex items-center gap-2.5">
                      <Mail className="h-4 w-4 shrink-0 text-[#55E6A0]" aria-hidden="true" />
                      <a
                        href={`mailto:${ciiOverview.email}`}
                        className="transition-colors hover:text-[#7AF0B6]"
                      >
                        {ciiOverview.email}
                      </a>
                    </p>
                    <p className="flex items-center gap-2.5 pt-1">
                      <Globe className="h-4 w-4 shrink-0 text-[#55E6A0]" aria-hidden="true" />
                      <a
                        href={ciiOverview.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-semibold text-[#C7F9DF] underline decoration-[#55E6A0]/45 underline-offset-4 hover:text-white"
                      >
                        www.cii.in
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </p>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </Container>
      </section>

      {/* Section 2: Deep Forest CII-Godrej GBC & Core Founding Pillars */}
      <section
        id="gbc-mission"
        className="relative overflow-hidden bg-[#082E20] py-20 text-white sm:py-24"
      >
        <BotanicalWaveBackdrop variant="dark" />
        <Container size="wide" className="relative z-10 space-y-14">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <Reveal className="space-y-4 lg:col-span-7">
              <span className="inline-block font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#55E6A0]">
                {gbcSection.eyebrow}
              </span>
              <h2 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                {gbcSection.title}
              </h2>
              <p className="max-w-2xl text-sm leading-relaxed text-white/80 sm:text-base">
                {gbcSection.description}
              </p>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-5">
              <div className="overflow-hidden rounded-3xl border border-white/15 bg-white/[0.06] p-3 backdrop-blur-sm">
                <ParallaxFrame distancePercent={6} className="overflow-hidden rounded-2xl">
                  <ImageReveal>
                    <img
                      src={ABOUT_GREENCO_DATA.image.src}
                      alt={ABOUT_GREENCO_DATA.image.alt}
                      className="h-48 w-full object-cover"
                    />
                  </ImageReveal>
                </ParallaxFrame>
              </div>
            </Reveal>
          </div>

          {/* 3 GBC Capability Highlights */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {gbcSection.highlights.map((item, idx) => (
              <motion.div
                key={item.title}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={MOTION_VIEWPORT}
                transition={{ duration: 0.45, delay: idx * 0.08, ease: MOTION_EASE.standard }}
                whileHover={prefersReducedMotion ? undefined : { y: -5 }}
                className="flex flex-col justify-between rounded-3xl border border-white/15 bg-white/[0.06] p-6 backdrop-blur-sm transition-colors hover:border-[#55E6A0]/50 hover:bg-white/[0.1]"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#55E6A0]/15 text-[#7AF0B6]">
                      <Building2 className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="font-mono text-xs font-bold text-[#55E6A0]">0{idx + 1}</span>
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold text-white">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/75">{item.text}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* 4 Guiding Pillars Deck (Purpose, Vision, Mission, Strategy) */}
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
            {ABOUT_GREENCO_DATA.pillars.map((pillar, idx) => (
              <motion.div
                key={pillar.key}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={MOTION_VIEWPORT}
                transition={{ duration: 0.4, delay: idx * 0.06, ease: MOTION_EASE.standard }}
                className="rounded-3xl border border-white/15 bg-[#052116]/85 p-6 backdrop-blur-md transition-colors hover:border-[#55E6A0]/45"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#55E6A0]">
                    {pillar.label}
                  </span>
                  <Compass className="h-4 w-4 text-[#7AF0B6]" aria-hidden="true" />
                </div>
                {pillar.text ? (
                  <p className="mt-3 text-sm leading-relaxed text-white/90">{pillar.text}</p>
                ) : (
                  <ul className="mt-3 space-y-2 text-sm text-white/90">
                    {pillar.points?.map((point) => (
                      <li key={point} className="flex items-start gap-2">
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#4FE39C]"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      {/* Section 3: Careers & Technical Leadership (#careers) */}
      <section id="careers" className="relative overflow-hidden bg-white py-20 sm:py-24">
        <Container size="wide" className="space-y-12">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <Reveal className="max-w-2xl space-y-2">
              <span className="inline-block font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-primary">
                {careers.eyebrow}
              </span>
              <h2 className="font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
                {careers.title}
              </h2>
              <p className="text-sm leading-relaxed text-foreground-secondary sm:text-base">
                {careers.description}
              </p>
            </Reveal>

            <Reveal delay={0.08}>
              <Button asChild size="lg" className="rounded-full bg-[#0A3A28] hover:bg-primary">
                <Link to={`${ROUTES.CONTACT}?service=Careers%20%26%20Fellowship`}>
                  Submit Career Inquiry
                  <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>
            </Reveal>
          </div>

          {/* Executive Leadership Featured Dark-Emerald Banner */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={MOTION_VIEWPORT}
            transition={{ duration: 0.45, ease: MOTION_EASE.standard }}
            className="rounded-3xl border border-border bg-[#0A3A28] p-7 text-white shadow-xl sm:p-8"
          >
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="space-y-1.5">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#55E6A0]/15 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-widest text-[#7AF0B6]">
                  <Users className="h-3.5 w-3.5" aria-hidden="true" />
                  Centre Leadership
                </span>
                <h3 className="font-display text-2xl font-extrabold text-white">
                  {careers.executiveDirector.name}
                </h3>
                <p className="text-sm text-white/80">{careers.executiveDirector.role}</p>
              </div>
              <div className="space-y-1.5 text-sm sm:text-right">
                <p>
                  <a
                    href={`mailto:${careers.executiveDirector.email}`}
                    className="font-semibold text-[#C7F9DF] transition-colors hover:text-white"
                  >
                    {careers.executiveDirector.email}
                  </a>
                </p>
                <p className="text-white/80">{careers.executiveDirector.phone}</p>
              </div>
            </div>
            <p className="mt-5 border-t border-white/10 pt-4 text-xs leading-relaxed text-white/75">
              {careers.note} Campus: {careers.address}
            </p>
          </motion.div>

          {/* 4 Secretariat Division Cards */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {careers.contacts.map((member, idx) => (
              <motion.div
                key={member.email}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={MOTION_VIEWPORT}
                transition={{ duration: 0.4, delay: idx * 0.06, ease: MOTION_EASE.standard }}
                whileHover={prefersReducedMotion ? undefined : { y: -4 }}
                className="flex flex-col justify-between rounded-3xl border border-border bg-surface-natural p-6 shadow-xs transition-all hover:border-primary/40 hover:bg-white hover:shadow-md"
              >
                <div>
                  <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-primary">
                    {member.area}
                  </span>
                  <h3 className="mt-2 font-display text-lg font-bold text-forest">{member.name}</h3>
                  <p className="mt-0.5 text-xs text-foreground-secondary">{member.role}</p>
                </div>

                <div className="mt-5 space-y-2 border-t border-border pt-4 text-xs text-foreground-secondary">
                  <a
                    href={`mailto:${member.email}`}
                    className="flex items-center gap-2 transition-colors hover:text-forest"
                  >
                    <Mail className="h-3.5 w-3.5 shrink-0 text-primary" aria-hidden="true" />
                    <span className="truncate">{member.email}</span>
                  </a>
                  <a
                    href={`tel:${member.phone.replace(/[^+\d]/g, '')}`}
                    className="flex items-center gap-2 transition-colors hover:text-forest"
                  >
                    <Phone className="h-3.5 w-3.5 shrink-0 text-primary" aria-hidden="true" />
                    <span>{member.phone}</span>
                  </a>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Assessment Portal CTA Band */}
          <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-[#082E20] p-8 text-white shadow-xl sm:p-11">
            <BotanicalWaveBackdrop variant="dark" />
            <div className="relative z-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
              <div className="max-w-2xl space-y-2">
                <span className="inline-block font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#55E6A0]">
                  GreenCo Assessment Portal
                </span>
                <h2 className="font-display text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                  Explore the 1,000-Point GreenCo Rating System
                </h2>
                <p className="text-sm leading-relaxed text-white/75 sm:text-base">
                  Review parameter breakdowns, certification timelines, and State Pollution Control
                  Board incentives.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <Button
                  asChild
                  size="lg"
                  className="rounded-full bg-[#C7F9DF] px-6 font-semibold text-[#082D1E] hover:bg-white"
                >
                  <Link to={ROUTES.RATING}>
                    View Rating System
                    <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                  </Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="rounded-full border-white/30 bg-transparent px-6 text-white hover:border-[#55E6A0] hover:bg-white/10 hover:text-white"
                >
                  <a href={EXTERNAL_PORTALS.PORTAL_LOGIN} target="_blank" rel="noopener noreferrer">
                    Portal Registration
                    <ExternalLink className="ml-2 h-4 w-4" aria-hidden="true" />
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
