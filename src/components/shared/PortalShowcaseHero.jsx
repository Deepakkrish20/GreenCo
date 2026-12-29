import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'motion/react';
import { Container } from '@/components/layout/Container';
import { BotanicalWaveBackdrop } from '@/components/about/AboutVisualBlocks';
import { MOTION_EASE } from '@/constants/motion';
import { ROUTES } from '@/constants/routes';

/**
 * Rich deep-forest showcase hero featuring:
 * 1) Curtain-masked editorial headline entrance (clip-style y-mask reveal),
 * 2) Subtle luminous spotlight ring & curved botanical backdrop,
 * 3) Desktop 3D perspective magnetic tilt showcase stage on the right.
 */
export function PortalShowcaseHero({
  eyebrow,
  title,
  accentLine,
  description,
  breadcrumbLabel,
  anchors = [],
  actions = null,
  spotlightCard = null,
}) {
  const prefersReducedMotion = useReducedMotion();
  const cardRef = useRef(null);

  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const glowX = useMotionValue(50);
  const glowY = useMotionValue(50);

  const smoothTiltX = useSpring(tiltX, { stiffness: 180, damping: 24 });
  const smoothTiltY = useSpring(tiltY, { stiffness: 180, damping: 24 });
  const spotBackground = useMotionTemplate`radial-gradient(280px circle at ${glowX}% ${glowY}%, rgba(79, 227, 156, 0.22), transparent 72%)`;

  const handleCardMove = (event) => {
    if (prefersReducedMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;
    tiltX.set((0.5 - py) * 9);
    tiltY.set((px - 0.5) * 11);
    glowX.set(px * 100);
    glowY.set(py * 100);
  };

  const handleCardLeave = () => {
    tiltX.set(0);
    tiltY.set(0);
    glowX.set(50);
    glowY.set(50);
  };

  return (
    <section className="relative overflow-hidden bg-[#082E20] pb-16 pt-8 text-white sm:pb-20 sm:pt-10 lg:pb-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-[420px] w-[420px] rounded-full bg-[#4FE39C]/10 blur-3xl"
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
            <span className="font-semibold text-[#55E6A0]">{breadcrumbLabel || title}</span>
          </nav>

          {anchors.length > 0 && (
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="mr-1 font-mono text-[10px] font-bold uppercase tracking-wider text-white/50">
                Jump to:
              </span>
              {anchors.map((anchor) => (
                <a
                  key={anchor.href}
                  href={anchor.href}
                  className="rounded-full border border-white/15 bg-white/[0.05] px-3 py-1 text-[11px] font-medium text-white/85 transition-colors hover:border-[#55E6A0]/55 hover:bg-white/10 hover:text-white"
                >
                  {anchor.label}
                </a>
              ))}
            </div>
          )}
        </div>

        {/* 12-Column Split With Masked Typography & 3D Magnetic Tilt Card */}
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="space-y-6 lg:col-span-7">
            {eyebrow && (
              <motion.span
                initial={
                  prefersReducedMotion ? false : { opacity: 0, clipPath: 'inset(0 100% 0 0)' }
                }
                animate={{ opacity: 1, clipPath: 'inset(0 0% 0 0)' }}
                transition={{ duration: 0.55, ease: MOTION_EASE.standard }}
                className="inline-flex items-center gap-2 rounded-full border border-[#55E6A0]/30 bg-white/[0.06] px-4 py-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#7AF0B6]"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#4FE39C]" aria-hidden="true" />
                {eyebrow}
              </motion.span>
            )}

            {/* Curtain Masked Heading Reveal */}
            <div className="overflow-hidden">
              <motion.h1
                initial={prefersReducedMotion ? false : { y: '100%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{ duration: 0.6, ease: MOTION_EASE.standard }}
                className="font-display text-4xl font-extrabold leading-[1.06] tracking-tight text-white sm:text-5xl lg:text-[3.4rem]"
              >
                {title}
              </motion.h1>
            </div>

            {accentLine && (
              <motion.p
                initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.14, ease: MOTION_EASE.standard }}
                className="font-display text-lg font-bold leading-snug text-[#4AE39A] sm:text-xl lg:text-2xl"
              >
                {accentLine}
              </motion.p>
            )}

            {description && (
              <motion.p
                initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2, ease: MOTION_EASE.standard }}
                className="max-w-2xl text-sm leading-relaxed text-white/80 sm:text-base"
              >
                {description}
              </motion.p>
            )}

            {actions && (
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.26, ease: MOTION_EASE.standard }}
                className="flex flex-wrap items-center gap-3 pt-1"
              >
                {actions}
              </motion.div>
            )}
          </div>

          {spotlightCard && (
            <div className="lg:col-span-5" style={{ perspective: 1000 }}>
              <motion.div
                ref={cardRef}
                onMouseMove={handleCardMove}
                onMouseLeave={handleCardLeave}
                style={
                  prefersReducedMotion
                    ? undefined
                    : { rotateX: smoothTiltX, rotateY: smoothTiltY, transformStyle: 'preserve-3d' }
                }
                initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.94, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.12, ease: MOTION_EASE.standard }}
                className="relative overflow-hidden rounded-[30px] border border-white/20 bg-[#052116]/85 p-3 shadow-2xl backdrop-blur-xl"
              >
                {!prefersReducedMotion && (
                  <motion.div
                    aria-hidden="true"
                    style={{ background: spotBackground }}
                    className="pointer-events-none absolute inset-0 z-10"
                  />
                )}
                <div className="relative z-20">{spotlightCard}</div>
              </motion.div>
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}
