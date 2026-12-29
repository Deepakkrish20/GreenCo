import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowDown, ArrowRight, ChevronRight, ExternalLink } from 'lucide-react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react';
import { Container } from '@/components/layout/Container';
import { Button } from '@/components/ui/Button';
import { MOTION_EASE } from '@/constants/motion';
import { ROUTES } from '@/constants/routes';

/**
 * Rich foreign-editorial forest hero inspired by the botanical green visual reference:
 * curved translucent leaf-ribbon swooshes, oversized mint-highlighted typography,
 * tactile scroll cue, and asymmetric floating facility vignettes with subtle pointer parallax.
 */
export function AboutVisualHero({
  eyebrow,
  title,
  accentLine,
  description,
  breadcrumbLabel,
  parentBreadcrumb = { label: 'About Us', to: ROUTES.ABOUT },
  action = null,
  vignettes = [],
  nextSectionId = 'about-stage',
}) {
  const heroRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const springX = useSpring(rawX, { stiffness: 120, damping: 24, mass: 0.5 });
  const springY = useSpring(rawY, { stiffness: 120, damping: 24, mass: 0.5 });

  const handlePointerMove = (event) => {
    if (prefersReducedMotion || !heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    const normX = (event.clientX - rect.left) / rect.width - 0.5;
    const normY = (event.clientY - rect.top) / rect.height - 0.5;
    rawX.set(normX * 18);
    rawY.set(normY * 14);
  };

  const handlePointerLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  const scrollToStage = () => {
    const target = document.getElementById(nextSectionId);
    if (target) {
      target.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' });
    }
  };

  const leftTop = vignettes[0];
  const leftOverlap = vignettes[1];
  const rightTile = vignettes[2];

  return (
    <section
      ref={heroRef}
      onMouseMove={handlePointerMove}
      onMouseLeave={handlePointerLeave}
      className="relative overflow-hidden bg-[#0A3A28] pb-20 pt-8 text-white sm:pb-24 sm:pt-10 lg:min-h-[600px] lg:pb-28 lg:pt-12"
    >
      {/* Curved organic botanical ribbon shapes matching reference visual depth */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 700"
        fill="none"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        <defs>
          <radialGradient id="aboutHeroGlow" cx="50%" cy="42%" r="60%">
            <stop offset="0%" stopColor="#176B48" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#082D1E" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="1440" height="700" fill="url(#aboutHeroGlow)" />
        {/* Left flowing botanical arcs */}
        <path
          d="M-80,140 C120,230 220,470 310,730"
          stroke="#186043"
          strokeWidth="92"
          strokeLinecap="round"
          opacity="0.42"
        />
        <path
          d="M-110,360 C40,420 120,560 160,740"
          stroke="#15573D"
          strokeWidth="74"
          strokeLinecap="round"
          opacity="0.52"
        />
        {/* Right sweeping organic arcs */}
        <path
          d="M1510,160 C1240,260 1120,480 1020,730"
          stroke="#176042"
          strokeWidth="96"
          strokeLinecap="round"
          opacity="0.38"
        />
        <path
          d="M1520,380 C1340,430 1260,570 1190,740"
          stroke="#134C35"
          strokeWidth="68"
          strokeLinecap="round"
          opacity="0.55"
        />
      </svg>

      <Container size="wide" className="relative z-10">
        {/* Top editorial breadcrumb bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-xs text-white/75"
          >
            <Link to={ROUTES.HOME} className="transition-colors hover:text-[#55E6A0]">
              Home
            </Link>
            {parentBreadcrumb && (
              <>
                <ChevronRight className="h-3.5 w-3.5 text-white/40" aria-hidden="true" />
                <Link to={parentBreadcrumb.to} className="transition-colors hover:text-[#55E6A0]">
                  {parentBreadcrumb.label}
                </Link>
              </>
            )}
            <ChevronRight className="h-3.5 w-3.5 text-white/40" aria-hidden="true" />
            <span className="font-semibold text-[#55E6A0]">{breadcrumbLabel || title}</span>
          </nav>

          {action &&
            (action.external ? (
              <Button
                asChild
                size="sm"
                className="rounded-full bg-[#C7F9DF] px-4 text-xs font-semibold text-[#082D1E] hover:bg-white"
              >
                <a href={action.href} target="_blank" rel="noopener noreferrer">
                  {action.label}
                  <ExternalLink className="ml-1.5 h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </Button>
            ) : (
              <Button
                asChild
                size="sm"
                className="rounded-full bg-[#C7F9DF] px-4 text-xs font-semibold text-[#082D1E] hover:bg-white"
              >
                <Link to={action.to}>
                  {action.label}
                  <ArrowRight className="ml-1.5 h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </Button>
            ))}
        </div>

        {/* Editorial centered showcase stage with flanking asymmetric photo vignettes */}
        <div className="relative pt-12 sm:pt-16 lg:pt-20">
          <div className="mx-auto max-w-3xl text-center">
            {eyebrow && (
              <motion.span
                initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: MOTION_EASE.standard }}
                className="inline-flex items-center gap-2 rounded-full border border-[#55E6A0]/25 bg-white/5 px-4 py-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#7AF0B6] backdrop-blur-sm"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#4FE39C]" aria-hidden="true" />
                {eyebrow}
              </motion.span>
            )}

            <motion.h1
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08, ease: MOTION_EASE.standard }}
              className="mt-6 font-display text-4xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl"
            >
              {title}
            </motion.h1>

            {accentLine && (
              <motion.p
                initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.16, ease: MOTION_EASE.standard }}
                className="mt-4 font-display text-xl font-bold leading-snug tracking-tight text-[#4AE39A] sm:text-2xl lg:text-[1.75rem]"
              >
                {accentLine}
              </motion.p>
            )}

            {description && (
              <motion.p
                initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.24, ease: MOTION_EASE.standard }}
                className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-white/80 sm:text-base"
              >
                {description}
              </motion.p>
            )}

            {/* Centered tactile scroll button */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.45, delay: 0.34, ease: MOTION_EASE.standard }}
              className="mt-9 flex justify-center"
            >
              <button
                type="button"
                onClick={scrollToStage}
                aria-label="Scroll to page content"
                className="group inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/25 bg-white/5 text-white/90 backdrop-blur-sm transition-all duration-base hover:scale-105 hover:border-[#55E6A0] hover:bg-[#55E6A0]/15 hover:text-[#7AF0B6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#55E6A0]"
              >
                <ArrowDown
                  className="h-4 w-4 transition-transform duration-base group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </button>
            </motion.div>
          </div>

          {/* Left overlapping rounded photo vignettes (desktop editorial balance) */}
          {leftTop && (
            <motion.div
              style={prefersReducedMotion ? undefined : { x: springX, y: springY }}
              initial={prefersReducedMotion ? false : { opacity: 0, x: -26, y: 16 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={{ duration: 0.65, delay: 0.22, ease: MOTION_EASE.standard }}
              className="pointer-events-none relative mt-10 hidden lg:block xl:pointer-events-auto"
            >
              <div className="absolute -bottom-8 left-0 w-44 xl:w-52">
                <div className="overflow-hidden rounded-[22px] border border-white/20 bg-[#082D1E] shadow-2xl">
                  {leftTop.type === 'video' ? (
                    <video
                      autoPlay
                      muted
                      loop
                      playsInline
                      poster="/images/hero-sustainable-facility.jpg"
                      aria-label={leftTop.alt}
                      className="h-36 w-full object-cover xl:h-40"
                    >
                      <source src={leftTop.src} type="video/mp4" />
                    </video>
                  ) : (
                    <img
                      src={leftTop.src}
                      alt={leftTop.alt}
                      className="h-36 w-full object-cover transition-transform duration-slow hover:scale-105 xl:h-40"
                    />
                  )}
                </div>
                {leftOverlap && (
                  <div className="relative -mt-12 ml-20 w-40 overflow-hidden rounded-[18px] border border-white/25 bg-[#082D1E] shadow-2xl xl:w-44">
                    {leftOverlap.type === 'video' ? (
                      <video
                        autoPlay
                        muted
                        loop
                        playsInline
                        poster="/images/hero-sustainable-facility.jpg"
                        aria-label={leftOverlap.alt}
                        className="h-24 w-full object-cover xl:h-28"
                      >
                        <source src={leftOverlap.src} type="video/mp4" />
                      </video>
                    ) : (
                      <img
                        src={leftOverlap.src}
                        alt={leftOverlap.alt}
                        className="h-24 w-full object-cover xl:h-28"
                      />
                    )}
                  </div>
                )}
              </div>

              {rightTile && (
                <div className="absolute -bottom-6 right-0 w-48 xl:w-56">
                  <div className="overflow-hidden rounded-[22px] border border-white/20 bg-[#082D1E] shadow-2xl">
                    {rightTile.type === 'video' ? (
                      <video
                        autoPlay
                        muted
                        loop
                        playsInline
                        poster="/images/hero-sustainable-facility.jpg"
                        aria-label={rightTile.alt}
                        className="h-32 w-full object-cover xl:h-36"
                      >
                        <source src={rightTile.src} type="video/mp4" />
                      </video>
                    ) : (
                      <img
                        src={rightTile.src}
                        alt={rightTile.alt}
                        className="h-32 w-full object-cover transition-transform duration-slow hover:scale-105 xl:h-36"
                      />
                    )}
                    {rightTile.caption && (
                      <div className="border-t border-white/10 bg-[#062417]/90 px-3 py-1.5 text-[10px] font-semibold tracking-wide text-[#7AF0B6]">
                        {rightTile.caption}
                      </div>
                    )}
                  </div>
                </div>
              )}
            </motion.div>
          )}

          {/* Compact mobile/tablet strip of the vignettes so mobile gets rich visual warmth too */}
          {vignettes.length > 0 && (
            <div className="mt-10 grid grid-cols-3 gap-3 lg:hidden">
              {vignettes.slice(0, 3).map((item) => (
                <div
                  key={item.src}
                  className="overflow-hidden rounded-2xl border border-white/15 bg-[#082D1E] shadow-lg"
                >
                  {item.type === 'video' ? (
                    <video
                      autoPlay
                      muted
                      loop
                      playsInline
                      poster="/images/hero-sustainable-facility.jpg"
                      aria-label={item.alt}
                      className="h-20 w-full object-cover sm:h-28"
                    >
                      <source src={item.src} type="video/mp4" />
                    </video>
                  ) : (
                    <img
                      src={item.src}
                      alt={item.alt}
                      className="h-20 w-full object-cover sm:h-28"
                    />
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}
