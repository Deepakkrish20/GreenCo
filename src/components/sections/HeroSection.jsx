import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowDown,
  ArrowRight,
  Award,
  Calendar,
  Droplets,
  Factory,
  Leaf,
  Play,
  Recycle,
  TrendingUp,
} from 'lucide-react';
import { Container } from '@/components/layout/Container';
import { HERO_DATA, HERO_FOOTPRINT_METRICS, HERO_OVERLAY_CARDS } from '@/data/home';
import { useCountUp } from '@/hooks/useCountUp';
import { GSAP_MEDIA_QUERIES, getGsap } from '@/utils/gsap';
import { cn } from '@/utils/cn';

function HeroMetricTile({ metric }) {
  const { elementRef, displayValue } = useCountUp(metric.value, { duration: 1.4 });

  return (
    <div className="flex flex-col border-l border-border pl-5 first:border-l-0 first:pl-0">
      <span
        ref={elementRef}
        className="font-display text-2xl font-bold tracking-tight text-forest sm:text-3xl"
      >
        {metric.prefix ?? ''}
        {Number(displayValue).toLocaleString()}
        {metric.suffix ?? ''}
      </span>
      <span className="mt-1 text-xs font-semibold text-foreground sm:text-sm">{metric.label}</span>
      <span className="mt-0.5 text-xs text-foreground-muted">{metric.helper}</span>
    </div>
  );
}

/**
 * EcoVadis-inspired full-bleed background video hero that pins and shrinks smoothly
 * into a centered rounded showcase surrounded by authentic GreenCo floating data cards,
 * with seamless bidirectional scroll reversal and responsive fallback.
 */
export function HeroSection() {
  const pinStageRef = useRef(null);
  const [activeAnnouncementIdx, setActiveAnnouncementIdx] = useState(0);
  const [activeSceneIdx, setActiveSceneIdx] = useState(0);

  const announcements = HERO_DATA.announcements;
  const activeAnnouncement = announcements[activeAnnouncementIdx];
  const reelScenes = HERO_DATA.video.reel;
  const activeScene = reelScenes[activeSceneIdx];

  // Auto-cycle the 4 real-world GreenCo sustainability video frames seamlessly
  useEffect(() => {
    const reelTimer = window.setInterval(() => {
      setActiveSceneIdx((prev) => (prev + 1) % reelScenes.length);
    }, 4500);
    return () => window.clearInterval(reelTimer);
  }, [reelScenes.length]);

  // Auto-cycle the 3 official https://greenco.in/index.php announcements subtly
  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveAnnouncementIdx((prev) => (prev + 1) % announcements.length);
    }, 5500);
    return () => window.clearInterval(timer);
  }, [announcements.length]);

  useLayoutEffect(() => {
    const stageEl = pinStageRef.current;
    if (!stageEl) return undefined;

    const { gsap } = getGsap();
    const mm = gsap.matchMedia();

    const buildEntranceTimeline = (stageNode) => {
      const videoShell = stageNode.querySelector('[data-hero-video-shell]');
      const apertureRing = stageNode.querySelector('[data-hero-aperture]');
      const eyebrow = stageNode.querySelector('[data-hero-eyebrow]');
      const headlineLines = stageNode.querySelectorAll('[data-hero-line]');
      const enterItems = stageNode.querySelectorAll('[data-hero-enter]');
      const dockItems = stageNode.querySelectorAll('[data-hero-dock]');

      // Hold background video hidden initially so crisp typography establishes first
      if (videoShell) {
        gsap.set(videoShell, { opacity: 0, scale: 1.07, transformOrigin: '50% 50%' });
      }
      if (apertureRing) {
        gsap.set(apertureRing, { opacity: 0.5, scale: 0.88, transformOrigin: '50% 50%' });
      }

      const introTl = gsap.timeline({ defaults: { force3D: true } });

      // Phase 1: Pure, glitch-free typography reveal over deep forest studio canvas
      if (eyebrow) {
        introTl.fromTo(
          eyebrow,
          { y: 12, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.55, ease: 'power3.out', clearProps: 'transform,opacity' },
          0
        );
      }

      if (headlineLines.length) {
        introTl.fromTo(
          headlineLines,
          { yPercent: 108 },
          {
            yPercent: 0,
            duration: 0.72,
            stagger: 0.11,
            ease: 'power4.out',
            clearProps: 'transform',
          },
          0.06
        );
      }

      if (enterItems.length) {
        introTl.fromTo(
          enterItems,
          { y: 16, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            stagger: 0.08,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          },
          0.34
        );
      }

      // Phase 2: After text settles, slowly fade and de-zoom real industrial video behind it
      if (videoShell) {
        introTl.to(
          videoShell,
          {
            opacity: 1,
            scale: 1,
            duration: 1.5,
            ease: 'power2.inOut',
            clearProps: 'transform',
          },
          0.85
        );
      }

      if (apertureRing) {
        introTl.to(
          apertureRing,
          {
            scale: 1.24,
            opacity: 0,
            duration: 1.25,
            ease: 'power2.out',
          },
          0.85
        );
      }

      if (dockItems.length) {
        introTl.fromTo(
          dockItems,
          { y: 14, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.58,
            stagger: 0.08,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          },
          1.12
        );
      }

      return introTl;
    };

    // Mobile & tablet choreography (same text-first -> slow video reveal without ScrollTrigger pin)
    mm.add('(max-width: 1023px) and (prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        buildEntranceTimeline(stageEl);
      }, stageEl);
      return () => ctx.revert();
    });

    // Desktop scroll-driven pin, shrink, card reveal, and seamless reverse playback
    mm.add(GSAP_MEDIA_QUERIES.desktopMotion, () => {
      const ctx = gsap.context(() => {
        const mediaFrame = stageEl.querySelector('[data-hero-media-frame]');
        const videoLayer = stageEl.querySelector('[data-hero-video-layer]');
        const scrimLayer = stageEl.querySelector('[data-hero-scrim]');
        const introLayer = stageEl.querySelector('[data-hero-intro]');
        const cardsStage = stageEl.querySelector('[data-hero-cards]');
        const overlayCards = stageEl.querySelectorAll('[data-overlay-card]');
        const scrollRing = stageEl.querySelector('[data-hero-scroll-ring]');

        // Reset initial container geometry before timeline setup
        if (mediaFrame) {
          gsap.set(mediaFrame, {
            width: '100%',
            height: '100%',
            borderRadius: '0px',
            boxShadow: '0 0 0 rgba(14, 27, 18, 0)',
          });
        }
        if (cardsStage) {
          gsap.set(cardsStage, { autoAlpha: 0 });
        }

        const introTl = buildEntranceTimeline(stageEl);

        if (scrollRing) {
          gsap.to(scrollRing, {
            rotation: 360,
            duration: 10,
            repeat: -1,
            ease: 'none',
            transformOrigin: '50% 50%',
          });
        }

        // Master bidirectional ScrollTrigger timeline
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: stageEl,
            start: 'top top',
            end: '+=165%',
            scrub: 0.65,
            pin: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              if (self.progress > 0.015 && introTl.progress() < 1) {
                introTl.progress(1);
              }
            },
          },
        });

        // Step 1: Intro text & bottom cards gracefully fade upward
        if (introLayer) {
          tl.to(
            introLayer,
            {
              autoAlpha: 0,
              y: -48,
              ease: 'power2.inOut',
              duration: 0.34,
            },
            0
          );
        }

        // Step 2: Lighten dark vignette slightly as video shrinks onto clean light canvas
        if (scrimLayer) {
          tl.to(
            scrimLayer,
            {
              opacity: 0.5,
              ease: 'power2.inOut',
              duration: 0.45,
            },
            0.08
          );
        }

        // Step 3: Smoothly shrink centered full-bleed video box into a rounded square card
        if (mediaFrame) {
          tl.to(
            mediaFrame,
            {
              width: 'clamp(380px, 34vw, 480px)',
              height: 'clamp(390px, 56vh, 490px)',
              borderRadius: '32px',
              boxShadow: '0 24px 64px -16px rgba(14, 27, 18, 0.25)',
              ease: 'power2.inOut',
              duration: 0.56,
            },
            0.06
          );
        }

        if (videoLayer) {
          tl.fromTo(
            videoLayer,
            { scale: 1.04 },
            {
              scale: 1,
              ease: 'power2.inOut',
              duration: 0.56,
            },
            0.06
          );
        }

        // Step 4: Reveal authentic GreenCo overlay detail cards over & around the shrunken video
        if (cardsStage) {
          tl.to(
            cardsStage,
            {
              autoAlpha: 1,
              duration: 0.2,
              ease: 'power1.out',
            },
            0.42
          );
        }

        if (overlayCards.length) {
          tl.fromTo(
            overlayCards,
            {
              opacity: 0,
              y: 28,
              scale: 0.92,
            },
            {
              opacity: 1,
              y: 0,
              scale: 1,
              stagger: 0.06,
              duration: 0.38,
              ease: 'power3.out',
            },
            0.44
          );
        }

        // Slight hold at peak composition before releasing into page sections
        tl.to({}, { duration: 0.16 });
      }, stageEl);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <section aria-label="GreenCo Hero Showcase" className="relative bg-[#F7F9F5]">
      {/* Pinned Full-Bleed -> Shrunken Showcase Stage */}
      <div
        ref={pinStageRef}
        data-hero-stage
        className="relative flex min-h-[680px] w-full items-center justify-center overflow-hidden bg-[#F7F9F5] lg:h-screen"
      >
        {/* Centered Shrinking Background Video Container */}
        <div
          data-hero-media-frame
          className="absolute inset-0 m-auto h-full w-full overflow-hidden bg-[#071D12]"
        >
          {/* Rich studio botanical backdrop visible during Phase 1 text-first reveal */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              backgroundImage:
                'radial-gradient(ellipse 78% 62% at 50% 42%, rgba(34,197,94,0.16), rgba(16,83,45,0.28) 46%, rgba(6,22,13,0.96) 86%)',
            }}
          />

          {/* Subtle optical aperture ring expanding right as the video fades in */}
          <div
            data-hero-aperture
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-[44%] h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#4ADE80]/20 sm:h-[580px] sm:w-[580px]"
          />

          <div data-hero-video-layer className="relative h-full w-full will-change-transform">
            <div data-hero-video-shell className="relative h-full w-full will-change-[transform,opacity]">
              {reelScenes.map((scene, idx) => {
                const isActive = idx === activeSceneIdx;
                return (
                  <video
                    key={scene.id}
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload={idx === 0 ? 'auto' : 'metadata'}
                    poster={idx === 0 ? HERO_DATA.video.poster : undefined}
                    aria-label={scene.label}
                    className={cn(
                      'absolute inset-0 h-full w-full object-cover object-center transition-all duration-1000 ease-out',
                      isActive ? 'scale-100 opacity-100' : 'scale-105 opacity-0'
                    )}
                  >
                    <source src={scene.src} type="video/mp4" />
                  </video>
                );
              })}
            </div>
          </div>

          {/* Balanced natural botanical vignette for crisp text contrast over sunlit horizon */}
          <div
            data-hero-scrim
            className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#09150E]/70 via-[#0B1A12]/50 to-[#09150E]/75"
            aria-hidden="true"
          />
        </div>

        {/* Initial Full-Bleed Hero Foreground (Fades upward seamlessly on scroll) */}
        <div
          data-hero-intro
          className="relative z-20 flex h-full w-full flex-col justify-between px-4 pb-8 pt-24 sm:px-8 sm:pb-10 sm:pt-28 lg:px-12 lg:pt-28"
        >
          {/* Centered Main Headline + Dual Pill CTAs */}
          <div className="mx-auto my-auto flex max-w-4xl flex-col items-center text-center">
            <p
              data-hero-eyebrow
              className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/25 bg-black/30 px-4 py-1.5 text-xs font-medium tracking-wide text-white/95 backdrop-blur-md"
            >
              <Leaf className="h-3.5 w-3.5 text-[#4ADE80]" aria-hidden="true" />
              <span>{HERO_DATA.eyebrow}</span>
            </p>

            <h1
              aria-label={HERO_DATA.headline}
              className="font-display text-3xl font-semibold leading-[1.08] tracking-[-0.03em] text-white drop-shadow-sm sm:text-5xl lg:text-[4rem] xl:text-[4.35rem]"
            >
              <span className="block overflow-hidden pb-[0.06em]">
                <span data-hero-line className="inline-block will-change-transform">
                  Transforming Industry.
                </span>
              </span>{' '}
              <span className="block overflow-hidden pb-[0.08em]">
                <span data-hero-line className="inline-block text-[#B8FAD6] will-change-transform">
                  Advancing Sustainability.
                </span>
              </span>
            </h1>

            <p
              data-hero-enter
              className="mt-4 max-w-2xl text-sm font-normal leading-relaxed text-white/90 sm:text-base lg:text-lg"
            >
              {HERO_DATA.subheadline}
            </p>

            <div
              data-hero-enter
              className="mt-8 flex flex-wrap items-center justify-center gap-3.5 sm:gap-4"
            >
              <a
                href={HERO_DATA.primaryCta.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2.5 rounded-full bg-[#22C55E] px-6 py-3.5 text-sm font-semibold text-[#0B1910] shadow-lg transition-all duration-fast hover:-translate-y-0.5 hover:bg-[#4ADE80] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <span>{HERO_DATA.primaryCta.label}</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-fast group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </a>

              <Link
                to={HERO_DATA.secondaryCta.to}
                className="group inline-flex items-center gap-2.5 rounded-full bg-[#DCFCE7] px-6 py-3.5 text-sm font-semibold text-[#14532D] shadow-lg transition-all duration-fast hover:-translate-y-0.5 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <span>{HERO_DATA.secondaryCta.label}</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-fast group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>

          {/* Bottom Row: Video Card + Scroll Ring + Official 2026 Events Switcher */}
          <div className="mt-8 flex flex-col items-center justify-between gap-4 sm:flex-row sm:items-end">
            {/* Bottom-left Interactive 4-Frame Reel Widget + Video Archive Link */}
            <div
              data-hero-dock
              className="hidden items-center gap-3 rounded-xl border border-white/25 bg-black/50 p-2.5 pr-4 text-left backdrop-blur-md md:inline-flex"
            >
              <Link
                to={HERO_DATA.video.href}
                aria-label="Open GreenCo Video Archive"
                className="group relative h-14 w-24 shrink-0 overflow-hidden rounded-lg"
              >
                <img
                  src={HERO_DATA.video.poster}
                  alt="GreenCo facility aerial preview"
                  width={96}
                  height={56}
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-base group-hover:scale-105"
                />
                <span className="absolute inset-0 flex items-center justify-center bg-black/30">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#14532D] shadow">
                    <Play className="ml-0.5 h-3.5 w-3.5 fill-current" aria-hidden="true" />
                  </span>
                </span>
              </Link>

              <div className="min-w-[165px]">
                <div className="flex items-center justify-between gap-2 text-[10px] font-semibold uppercase tracking-wider text-[#4ADE80]">
                  <span>
                    Scene 0{activeSceneIdx + 1} / 0{reelScenes.length}
                  </span>
                  <Link to={HERO_DATA.video.href} className="text-white/75 hover:text-white">
                    Archive →
                  </Link>
                </div>
                <span className="mt-0.5 block truncate text-xs font-semibold text-white">
                  {activeScene.label}
                </span>
                <div
                  role="tablist"
                  aria-label="Hero sustainability scenes"
                  className="mt-2 flex items-center gap-1.5"
                >
                  {reelScenes.map((scene, idx) => (
                    <button
                      key={scene.id}
                      type="button"
                      role="tab"
                      aria-label={`Play ${scene.label}`}
                      aria-selected={idx === activeSceneIdx}
                      onClick={() => setActiveSceneIdx(idx)}
                      className={cn(
                        'h-1.5 rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white',
                        idx === activeSceneIdx ? 'w-7 bg-[#4ADE80]' : 'w-3 bg-white/35 hover:bg-white/65'
                      )}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Center Circular Scroll Ring */}
            <button
              type="button"
              data-hero-dock
              onClick={() => window.scrollTo({ top: window.innerHeight * 0.92, behavior: 'smooth' })}
              aria-label="Scroll to GreenCo Overview"
              className="group hidden cursor-pointer flex-col items-center gap-1.5 text-white/80 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4ADE80] lg:flex"
            >
              <div className="relative flex h-12 w-12 items-center justify-center rounded-full border border-white/25 bg-black/25 backdrop-blur-sm transition-transform duration-300 group-hover:scale-105">
                <svg
                  data-hero-scroll-ring
                  viewBox="0 0 48 48"
                  className="absolute inset-0 h-full w-full -rotate-90"
                  aria-hidden="true"
                >
                  <circle
                    cx="24"
                    cy="24"
                    r="21"
                    fill="none"
                    stroke="rgba(34,197,94,0.85)"
                    strokeWidth="2"
                    strokeDasharray="44 132"
                    strokeLinecap="round"
                  />
                </svg>
                <ArrowDown className="h-4 w-4 text-white transition-transform duration-300 group-hover:translate-y-0.5" />
              </div>
              <span className="text-[10px] font-medium uppercase tracking-widest text-white/75">
                Scroll
              </span>
            </button>

            {/* Bottom-right Official 2026 Events Card */}
            <div
              data-hero-dock
              className="w-full max-w-xs rounded-xl border border-black/10 bg-white/95 p-3.5 text-left text-foreground shadow-xl backdrop-blur-md"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-primary">
                    <Calendar className="h-3 w-3" aria-hidden="true" />
                    {activeAnnouncement.date}
                  </span>
                  {activeAnnouncement.external ? (
                    <a
                      href={activeAnnouncement.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 block text-xs font-bold leading-snug text-forest hover:text-primary"
                    >
                      {activeAnnouncement.title}
                    </a>
                  ) : (
                    <Link
                      to={activeAnnouncement.href}
                      className="mt-1 block text-xs font-bold leading-snug text-forest hover:text-primary"
                    >
                      {activeAnnouncement.title}
                    </Link>
                  )}
                  <p className="mt-0.5 line-clamp-1 text-[11px] text-foreground-secondary">
                    {activeAnnouncement.subtitle}
                  </p>
                </div>
              </div>

              {/* Carousel Dots */}
              <div className="mt-2.5 flex items-center justify-between border-t border-border pt-2">
                <span className="text-[10px] font-semibold uppercase tracking-wider text-foreground-muted">
                  {activeAnnouncement.tag}
                </span>
                <div className="flex items-center gap-1.5" role="tablist" aria-label="Events">
                  {announcements.map((item, idx) => (
                    <button
                      key={item.id}
                      type="button"
                      aria-label={`Show ${item.title}`}
                      aria-selected={idx === activeAnnouncementIdx}
                      onClick={() => setActiveAnnouncementIdx(idx)}
                      className={cn(
                        'h-1.5 rounded-full transition-all duration-fast',
                        idx === activeAnnouncementIdx
                          ? 'w-4 bg-forest'
                          : 'w-1.5 bg-border-strong hover:bg-primary/50'
                      )}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Floating Original GreenCo Cards Stage (Desktop scroll-pinned showcase) */}
        <div
          data-hero-cards
          className="pointer-events-none absolute inset-0 z-30 hidden items-center justify-center lg:flex"
        >
          <div className="relative h-[74vh] w-full max-w-5xl">
            {/* 1. Center Radial Score / Adoption Ring overlaid on shrunken video */}
            <div
              data-overlay-card
              className="pointer-events-auto absolute left-1/2 top-1/2 flex w-60 -translate-x-1/2 -translate-y-1/2 flex-col items-center rounded-3xl border border-white/25 bg-[#101D15]/55 px-5 py-6 text-center text-white shadow-2xl backdrop-blur-md"
            >
              <span className="text-[11px] font-medium uppercase tracking-wider text-white/80">
                {HERO_OVERLAY_CARDS.centerScore.eyebrow}
              </span>

              <div className="relative my-3 flex h-32 w-32 items-center justify-center">
                <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90">
                  <circle
                    cx="60"
                    cy="60"
                    r="50"
                    fill="none"
                    stroke="rgba(255,255,255,0.2)"
                    strokeWidth="7"
                  />
                  <circle
                    cx="60"
                    cy="60"
                    r="50"
                    fill="none"
                    stroke="#22C55E"
                    strokeWidth="7"
                    strokeDasharray="248 314"
                    strokeLinecap="round"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="font-display text-2xl font-bold tracking-tight text-white">
                    {HERO_OVERLAY_CARDS.centerScore.value}
                  </span>
                  <span className="text-[11px] font-medium text-white/80">
                    {HERO_OVERLAY_CARDS.centerScore.unit}
                  </span>
                </div>
              </div>

              <span className="text-[11px] font-medium text-white/85">
                {HERO_OVERLAY_CARDS.centerScore.sublabel}
              </span>

              {/* 4 Pillar Icon Badges */}
              <div className="mt-4 flex items-center gap-2.5">
                {[Factory, Droplets, Recycle, Leaf].map((IconComponent, idx) => (
                  <span
                    key={idx}
                    className="flex h-7 w-7 items-center justify-center rounded-full border border-white/25 bg-white/10 text-[#4ADE80]"
                    aria-hidden="true"
                  >
                    <IconComponent className="h-3.5 w-3.5" />
                  </span>
                ))}
              </div>
            </div>

            {/* 2. Top-Left Footprint Bars Card (Verified greenco.in counts) */}
            <div
              data-overlay-card
              className="pointer-events-auto absolute left-6 top-[10%] w-64 rounded-2xl border border-white/25 bg-[#4B5850]/85 p-4 text-white shadow-xl backdrop-blur-md xl:left-12"
            >
              <span className="mb-3 block text-[11px] font-semibold uppercase tracking-wider text-white/80">
                National Footprint
              </span>
              <div className="space-y-2.5">
                {HERO_OVERLAY_CARDS.footprintBars.map((item) => (
                  <div key={item.label} className="flex items-center gap-2.5 text-xs">
                    <span className="w-24 shrink-0 truncate text-[11px] text-white/85">
                      {item.label}
                    </span>
                    <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/20">
                      <div
                        className={cn('h-full rounded-full', item.tone)}
                        style={{ width: item.barWidth }}
                      />
                    </div>
                    <span className="w-10 text-right font-semibold tabular-nums text-white">
                      {item.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* 3. Bottom-Left Vision Gauge Card */}
            <div
              data-overlay-card
              className="pointer-events-auto absolute bottom-[12%] left-10 w-44 rounded-2xl border border-white/25 bg-[#5D6B62]/85 p-3.5 text-center text-white shadow-lg backdrop-blur-md xl:left-16"
            >
              <span className="block text-[10px] font-semibold uppercase tracking-wider text-white/80">
                {HERO_OVERLAY_CARDS.missionMini.label}
              </span>
              <div className="mx-auto my-2 flex h-10 w-24 items-end justify-center overflow-hidden">
                <svg viewBox="0 0 100 55" className="h-full w-full">
                  <path
                    d="M 10 50 A 40 40 0 0 1 90 50"
                    fill="none"
                    stroke="rgba(255,255,255,0.22)"
                    strokeWidth="8"
                    strokeLinecap="round"
                  />
                  <path
                    d="M 10 50 A 40 40 0 0 1 78 20"
                    fill="none"
                    stroke="#22C55E"
                    strokeWidth="8"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
              <span className="block text-xs font-semibold text-white">
                {HERO_OVERLAY_CARDS.missionMini.value}
              </span>
            </div>

            {/* 4. Top-Right Flagship Certifications Card */}
            <div
              data-overlay-card
              className="pointer-events-auto absolute right-6 top-[12%] w-64 rounded-2xl border border-white/25 bg-[#4E5C53]/85 p-4 text-white shadow-xl backdrop-blur-md xl:right-12"
            >
              <div className="flex items-center gap-2">
                <Award className="h-4 w-4 text-[#4ADE80]" aria-hidden="true" />
                <span className="text-sm font-semibold">
                  {HERO_OVERLAY_CARDS.certifications.title}
                </span>
              </div>
              <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-white/20">
                <div className="h-full w-full rounded-full bg-[#22C55E]" />
              </div>
              <p className="mt-2 text-[11px] font-medium text-white/85">
                {HERO_OVERLAY_CARDS.certifications.status}
              </p>
              <ul className="mt-2 space-y-1 text-[11px] text-white/80">
                {HERO_OVERLAY_CARDS.certifications.items.map((cert) => (
                  <li key={cert} className="truncate">
                    • {cert}
                  </li>
                ))}
              </ul>
            </div>

            {/* 5. Middle-Right Institutional Seal Card */}
            <div
              data-overlay-card
              className="pointer-events-auto absolute right-14 top-[48%] flex items-center gap-3 rounded-2xl border border-[#166534]/20 bg-white/95 px-4 py-3 text-forest shadow-xl backdrop-blur-md xl:right-24"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 border-[#22C55E] bg-[#DCFCE7] text-[10px] font-extrabold tracking-tight text-forest">
                CII
              </span>
              <div>
                <span className="inline-block rounded bg-[#22C55E] px-1.5 py-0.5 text-[10px] font-bold uppercase text-white">
                  {HERO_OVERLAY_CARDS.benchmarkBadge.value}
                </span>
                <p className="mt-1 text-xs font-bold text-forest">GreenCo Rating</p>
                <p className="text-[10px] text-foreground-secondary">Life-Cycle Standard</p>
              </div>
            </div>

            {/* 6. Bottom-Right Financial & RE Savings Card */}
            <div
              data-overlay-card
              className="pointer-events-auto absolute bottom-[12%] right-6 flex items-center gap-3 rounded-2xl border border-white/25 bg-[#526057]/85 px-4 py-3 text-white shadow-xl backdrop-blur-md xl:right-14"
            >
              <div>
                <span className="block text-[11px] text-white/80">
                  {HERO_OVERLAY_CARDS.savingsCallout.label}
                </span>
                <span className="font-display text-lg font-bold text-white">
                  {HERO_OVERLAY_CARDS.savingsCallout.value}
                </span>
              </div>
              <span className="inline-flex items-center gap-1 rounded-lg bg-[#DCFCE7] px-2.5 py-1 text-xs font-bold text-[#14532D]">
                <TrendingUp className="h-3.5 w-3.5" aria-hidden="true" />
                {HERO_OVERLAY_CARDS.savingsCallout.highlight}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Responsive Metrics Strip & Mobile Card Summary Below Stage */}
      <div className="border-t border-border bg-white py-10">
        <Container size="wide">
          <div className="grid grid-cols-2 gap-6 lg:grid-cols-4 lg:gap-8">
            {HERO_FOOTPRINT_METRICS.map((metric) => (
              <HeroMetricTile key={metric.label} metric={metric} />
            ))}
          </div>
        </Container>
      </div>
    </section>
  );
}
