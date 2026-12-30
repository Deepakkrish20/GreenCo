import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowDown, ArrowRight, Compass, Eye, Flag, Target } from 'lucide-react';
import { Container } from '@/components/layout/Container';
import { Reveal } from '@/components/animations/Reveal';
import { GoldBrushAccent } from '@/components/shared/GoldBrushAccent';
import { WaveHoverLayer } from '@/components/shared/WaveHoverLayer';
import { Button } from '@/components/ui/Button';
import { MOTION_DURATION, MOTION_EASE } from '@/constants/motion';
import { ROUTES } from '@/constants/routes';
import { ABOUT_GREENCO_DATA } from '@/data/home';
import { useCountUp } from '@/hooks/useCountUp';
import { GSAP_MEDIA_QUERIES, getGsap } from '@/utils/gsap';
import { cn } from '@/utils/cn';

const PILLAR_ICONS = {
  purpose: Target,
  vision: Eye,
  mission: Flag,
  strategy: Compass,
};

function FeaturedStatItem({ item }) {
  const { elementRef, displayValue } = useCountUp(item.value, { duration: 1.4 });

  return (
    <div className="group flex flex-col justify-between px-6 py-6 first:pl-0 last:pr-0 md:px-8">
      <div
        ref={elementRef}
        className="font-display text-4xl font-semibold tracking-tight tabular-nums text-forest transition-transform duration-base group-hover:-translate-y-0.5 sm:text-[2.75rem]"
      >
        {item.prefix ?? ''}
        {Number(displayValue).toLocaleString()}
        {item.suffix ?? ''}
      </div>
      <p className="mt-2 text-sm font-medium text-foreground-secondary">{item.label}</p>
    </div>
  );
}

function SecondaryStatItem({ item }) {
  const { elementRef, displayValue } = useCountUp(item.value, { duration: 1.3 });

  return (
    <div className="group wave-hover-card relative overflow-hidden rounded-2xl border border-border/80 bg-white/80 px-4 py-3.5 transition-all duration-fast hover:-translate-y-0.5 hover:border-primary/40 hover:bg-white hover:shadow-sm">
      <WaveHoverLayer />
      <div
        ref={elementRef}
        className="font-display text-xl font-bold tracking-tight tabular-nums text-forest"
      >
        {item.prefix ?? ''}
        {Number(displayValue).toLocaleString()}
        {item.suffix ?? ''}
      </div>
      <p className="mt-1 text-xs font-medium leading-snug text-foreground-secondary">
        {item.label}
      </p>
    </div>
  );
}

/**
 * Elevated One-Medical-inspired editorial About GreenCo showcase rendered inside
 * GreenCo's signature forest-green palette with organic wave geometry, GSAP scroll depth,
 * overlapping elevated editorial stage, and Motion-driven pillar choreography.
 */
export function AboutGreenCoSection() {
  const stageRef = useRef(null);
  const [activePillarKey, setActivePillarKey] = useState(ABOUT_GREENCO_DATA.pillars[0].key);

  const activePillar =
    ABOUT_GREENCO_DATA.pillars.find((pillar) => pillar.key === activePillarKey) ||
    ABOUT_GREENCO_DATA.pillars[0];

  const featuredStats = [
    ABOUT_GREENCO_DATA.adoptionGrid[0], // 1,500+
    ABOUT_GREENCO_DATA.adoptionGrid[1], // 1,000+
    ABOUT_GREENCO_DATA.adoptionGrid[5], // ₹5,136 Cr
  ];

  const supportingStats = [
    ABOUT_GREENCO_DATA.adoptionGrid[2], // 102 Railway
    ABOUT_GREENCO_DATA.adoptionGrid[3], // 12 Forums
    ABOUT_GREENCO_DATA.adoptionGrid[4], // 16 Participants
    ABOUT_GREENCO_DATA.adoptionGrid[6], // 150 SMEs
    ABOUT_GREENCO_DATA.adoptionGrid[7], // 120 Rated SMEs
    ABOUT_GREENCO_DATA.adoptionGrid[8], // ₹35M/yr
  ];

  useEffect(() => {
    const stageEl = stageRef.current;
    if (!stageEl) return undefined;

    const { gsap } = getGsap();
    const mm = gsap.matchMedia();

    mm.add(GSAP_MEDIA_QUERIES.desktopMotion, () => {
      const ctx = gsap.context(() => {
        const bgMedia = stageEl.querySelector('[data-about-bg]');
        const waveLayer = stageEl.querySelector('[data-about-wave]');
        const heroCopy = stageEl.querySelector('[data-about-statement]');

        if (bgMedia) {
          gsap.fromTo(
            bgMedia,
            { scale: 1.12, yPercent: -6 },
            {
              scale: 1,
              yPercent: 6,
              ease: 'none',
              scrollTrigger: {
                trigger: stageEl,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.7,
              },
            }
          );
        }

        if (waveLayer) {
          gsap.fromTo(
            waveLayer,
            { xPercent: -3 },
            {
              xPercent: 3,
              ease: 'none',
              scrollTrigger: {
                trigger: stageEl,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true,
              },
            }
          );
        }

        if (heroCopy) {
          gsap.fromTo(
            heroCopy,
            { y: 24, opacity: 0.85 },
            {
              y: -18,
              opacity: 1,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: stageEl,
                start: 'top 80%',
                end: 'center center',
                scrub: 0.5,
              },
            }
          );
        }
      }, stageEl);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <section id="about-greenco" aria-label="About GreenCo" className="relative bg-white">
      {/* Top Organic Transition Wave from Hero Metrics Strip into Forest Editorial Band */}
      <div className="relative -mb-px overflow-hidden bg-white leading-none" aria-hidden="true">
        <svg
          viewBox="0 0 1440 72"
          preserveAspectRatio="none"
          className="h-10 w-full sm:h-14 lg:h-[72px]"
        >
          <path
            d="M0,32 C320,82 640,-8 1020,38 C1240,64 1360,44 1440,24 L1440,72 L0,72 Z"
            fill="#143D25"
          />
        </svg>
      </div>

      {/* Part 1: One-Medical-Inspired Full-Width Forest Editorial Statement Band */}
      <div
        ref={stageRef}
        className="relative overflow-hidden bg-[#143D25] pb-28 pt-16 text-white sm:pb-36 sm:pt-24 lg:pb-44 lg:pt-28"
      >
        <GoldBrushAccent variant="cornerTopRight" tone="dark" />
        <GoldBrushAccent variant="dividerRibbon" tone="dark" />

        {/* Subtle Parallax Campus Texture Masked into Soft Botanical Sage Canvas */}
        <div
          data-about-bg
          className="pointer-events-none absolute inset-0 opacity-25 will-change-transform"
          aria-hidden="true"
        >
          <img
            src={ABOUT_GREENCO_DATA.image.src}
            alt=""
            decoding="async"
            className="h-full w-full object-cover object-center mix-blend-luminosity"
          />
        </div>

        {/* Multi-layered Emerald Radial Glow & Soft Vignette */}
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#143D25]/95 via-[#184B2E]/75 to-[#102E1C]"
          aria-hidden="true"
        />

        {/* Animated Organic Atmospheric Wave Strata */}
        <svg
          data-about-wave
          viewBox="0 0 1600 420"
          preserveAspectRatio="none"
          className="pointer-events-none absolute -bottom-1 left-[-5%] h-72 w-[110%] opacity-25 will-change-transform"
          aria-hidden="true"
        >
          <path
            d="M0,180 C260,70 520,270 840,160 C1140,55 1380,220 1600,130 L1600,420 L0,420 Z"
            fill="url(#aboutWaveGrad)"
          />
          <path
            d="M0,250 C340,160 660,330 980,220 C1250,130 1440,260 1600,210 L1600,420 L0,420 Z"
            fill="rgba(220, 252, 231, 0.25)"
          />
          <defs>
            <linearGradient id="aboutWaveGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#22C55E" stopOpacity="0.45" />
              <stop offset="50%" stopColor="#86EFAC" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#166534" stopOpacity="0.45" />
            </linearGradient>
          </defs>
        </svg>

        {/* Centered Editorial Hero Statement */}
        <Container size="wide" className="relative z-10">
          <div
            data-about-statement
            className="mx-auto flex max-w-4xl flex-col items-center text-center"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-medium tracking-widest text-[#DCFCE7] uppercase backdrop-blur-sm">
              {ABOUT_GREENCO_DATA.eyebrow} • Since 2011
            </span>

            <h2 className="mt-6 font-display text-3xl font-medium leading-[1.12] tracking-[-0.025em] text-white sm:text-5xl lg:text-[3.65rem]">
              {ABOUT_GREENCO_DATA.title}
            </h2>

            <p className="mt-6 max-w-2xl text-sm leading-relaxed text-[#DCFCE7]/90 sm:text-base lg:text-lg">
              {ABOUT_GREENCO_DATA.description}
            </p>

            {/* Signature Light Editorial Pill CTA + Secondary Action */}
            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <Button
                asChild
                size="lg"
                className="rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-forest shadow-xl transition-all duration-fast hover:-translate-y-0.5 hover:bg-[#DCFCE7]"
              >
                <Link to={ROUTES.ABOUT}>Explore CII & GreenCo</Link>
              </Button>

              <Link
                to={`${ROUTES.COMPANIES}#forum`}
                className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 py-3 text-sm font-medium text-white backdrop-blur-sm transition-all duration-fast hover:border-white/50 hover:bg-white/20"
              >
                <span>Discover GreenCo Forums</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            {/* Minimal Editorial Down Cue (mirroring reference cue) */}
            <a
              href="#about-pillars"
              aria-label="Jump to GreenCo pillars and national adoption"
              className="mt-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25 text-white/80 transition-colors hover:border-white hover:text-white"
            >
              <ArrowDown className="h-4 w-4 animate-bounce" aria-hidden="true" />
            </a>
          </div>
        </Container>
      </div>

      {/* Part 2: Floating Elevated Editorial Card Overlapping the Forest Wave Canvas */}
      <div id="about-pillars" className="relative z-20 -mt-16 overflow-x-clip pb-20 sm:-mt-24 sm:pb-24">
        <GoldBrushAccent variant="cornerBottomLeft" tone="light" />
        <Container size="wide" className="relative z-10">
          <Reveal>
            <div className="overflow-hidden rounded-[2rem] border border-[#C6A464]/35 bg-[#F7F9F5] shadow-[0_32px_80px_-24px_rgba(20,83,45,0.22)]">
              {/* Top Interactive Pillars Spread */}
              <div className="grid grid-cols-1 border-b border-border lg:grid-cols-12">
                {/* Left Column: Frosted Forest Architectural Pillar Tab Selector */}
                <div className="flex flex-col justify-between border-b border-border bg-white p-7 sm:p-10 lg:col-span-5 lg:border-b-0 lg:border-r">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-widest text-primary">
                      Founding Ethos & Mandate
                    </span>
                    <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-forest">
                      Guided by Clarity of Purpose
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-foreground-secondary">
                      Built through stakeholder consensus across industry leaders, policymakers, and
                      environmental specialists.
                    </p>
                  </div>

                  {/* Animated Motion Indicator Pill Tabs */}
                  <div
                    role="tablist"
                    aria-label="GreenCo Core Pillars"
                    className="mt-7 grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap"
                  >
                    {ABOUT_GREENCO_DATA.pillars.map((pillar) => {
                      const Icon = PILLAR_ICONS[pillar.key] || Target;
                      const isSelected = pillar.key === activePillar.key;

                      return (
                        <button
                          key={pillar.key}
                          type="button"
                          role="tab"
                          aria-selected={isSelected}
                          onClick={() => setActivePillarKey(pillar.key)}
                          className={cn(
                            'relative inline-flex items-center justify-center gap-2 rounded-full px-4 py-2.5 text-xs font-semibold uppercase tracking-wider transition-colors duration-fast focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                            isSelected
                              ? 'text-white'
                              : 'border border-border bg-surface-natural text-foreground-secondary hover:border-primary/40 hover:text-forest'
                          )}
                        >
                          {isSelected && (
                            <motion.span
                              layoutId="aboutPillarPill"
                              transition={{
                                type: 'spring',
                                stiffness: 360,
                                damping: 32,
                              }}
                              className="absolute inset-0 rounded-full bg-forest shadow-sm"
                              aria-hidden="true"
                            />
                          )}
                          <Icon className="relative z-10 h-3.5 w-3.5" aria-hidden="true" />
                          <span className="relative z-10">{pillar.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Right Column: Rich Smoothly Transitioning Pillar Stage + Facility Crest */}
                <div className="relative flex flex-col justify-between bg-[#F7F9F5] p-7 sm:p-10 lg:col-span-7">
                  <div role="tabpanel" className="min-h-[156px]">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={activePillar.key}
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{
                          duration: MOTION_DURATION.fast,
                          ease: MOTION_EASE.standard,
                        }}
                      >
                        <span className="inline-flex items-center gap-2 rounded-full bg-[#DCFCE7] px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-forest">
                          {activePillar.label}
                        </span>

                        {activePillar.text && (
                          <blockquote className="mt-4 font-display text-xl font-semibold leading-snug tracking-tight text-forest sm:text-2xl lg:text-[1.7rem]">
                            “{activePillar.text}”
                          </blockquote>
                        )}

                        {activePillar.points && (
                          <ol className="mt-4 space-y-3">
                            {activePillar.points.map((point, idx) => (
                              <li
                                key={point}
                                className="flex items-start gap-3.5 text-sm font-medium text-forest sm:text-base"
                              >
                                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-forest text-xs font-bold text-white">
                                  {idx + 1}
                                </span>
                                <span className="pt-0.5">{point}</span>
                              </li>
                            ))}
                          </ol>
                        )}
                      </motion.div>
                    </AnimatePresence>
                  </div>

                  {/* Embedded Whole-GreenCo Institutional Showcase & Layered Photo Stack */}
                  <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-border pt-6 sm:flex-row sm:items-center">
                    <div className="group/photos flex items-center gap-4">
                      <div className="relative flex h-14 w-28 shrink-0 items-center">
                        <img
                          src={ABOUT_GREENCO_DATA.showcaseVisuals[1].src}
                          alt={ABOUT_GREENCO_DATA.showcaseVisuals[1].alt}
                          width={72}
                          height={48}
                          loading="lazy"
                          decoding="async"
                          className="absolute left-0 top-1.5 h-11 w-16 -rotate-6 rounded-xl border-2 border-white object-cover shadow-sm transition-transform duration-300 group-hover/photos:-translate-x-1 group-hover/photos:-rotate-10"
                        />
                        <img
                          src={ABOUT_GREENCO_DATA.showcaseVisuals[0].src}
                          alt={ABOUT_GREENCO_DATA.showcaseVisuals[0].alt}
                          width={84}
                          height={52}
                          loading="lazy"
                          decoding="async"
                          className="relative z-10 ml-7 h-13 w-20 rounded-xl border-2 border-[#C6A464]/50 bg-white object-cover shadow-md transition-transform duration-300 group-hover/photos:translate-x-1 group-hover/photos:scale-105"
                        />
                      </div>
                      <div>
                        <span className="block text-xs font-bold text-forest">
                          CII–Godrej GBC Ecosystem
                        </span>
                        <span className="block text-xs text-foreground-secondary">
                          Advisory, decarbonization, circularity & voluntary benchmarks
                        </span>
                      </div>
                    </div>

                    <Link
                      to={ROUTES.ABOUT}
                      className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-primary hover:text-forest"
                    >
                      <span>Explore CII GreenCo</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>

              {/* Bottom Curated Two-Tier National Adoption & Financial Savings Ribbon */}
              <div className="bg-white/70 px-7 py-6 sm:px-10 sm:py-8">
                {/* Tier 1: Oversized Editorial Anchor KPIs separated by vertical hairlines */}
                <div className="grid grid-cols-1 divide-y divide-border md:grid-cols-3 md:divide-x md:divide-y-0">
                  {featuredStats.map((item) => (
                    <FeaturedStatItem key={item.label} item={item} />
                  ))}
                </div>

                {/* Tier 2: Verified Ecosystem Breakdown Strip */}
                <div className="mt-6 grid grid-cols-2 gap-3 border-t border-border pt-6 sm:grid-cols-3 lg:grid-cols-6">
                  {supportingStats.map((item) => (
                    <SecondaryStatItem key={item.label} item={item} />
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </Container>
      </div>
    </section>
  );
}
