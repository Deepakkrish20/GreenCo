import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { Container } from '@/components/layout/Container';
import { Button } from '@/components/ui/Button';
import { MOTION_EASE, MOTION_VIEWPORT } from '@/constants/motion';
import { cn } from '@/utils/cn';

/**
 * Ambient organic wave silhouettes matching the deep forest foreign-agency aesthetic.
 */
export function BotanicalWaveBackdrop({ variant = 'light', className }) {
  const strokeMain = variant === 'dark' ? '#175E41' : '#DCEFE2';
  const strokeSoft = variant === 'dark' ? '#134D35' : '#EAF6EE';

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1440 420"
      fill="none"
      preserveAspectRatio="none"
      className={cn('pointer-events-none absolute inset-0 h-full w-full', className)}
    >
      <path
        d="M-60,340 C260,210 520,410 860,230 C1120,95 1300,150 1520,40"
        stroke={strokeMain}
        strokeWidth="56"
        strokeLinecap="round"
        opacity="0.65"
      />
      <path
        d="M-40,120 C240,30 560,200 920,90 C1180,10 1350,85 1510,210"
        stroke={strokeSoft}
        strokeWidth="42"
        strokeLinecap="round"
        opacity="0.7"
      />
    </svg>
  );
}

/**
 * Architectural stat card featuring an animated radial percentage indicator instead of static text boxes.
 */
export function VisualStatRing({ value, label, helper, percent = 80, dark = false, index = 0 }) {
  const prefersReducedMotion = useReducedMotion();
  const radius = 20;
  const circumference = 2 * Math.PI * radius;
  const targetOffset = circumference - (circumference * percent) / 100;

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={MOTION_VIEWPORT}
      transition={{ duration: 0.45, delay: index * 0.08, ease: MOTION_EASE.standard }}
      whileHover={prefersReducedMotion ? undefined : { y: -4 }}
      className={cn(
        'group relative overflow-hidden rounded-3xl border p-6 transition-shadow duration-base',
        dark
          ? 'border-white/15 bg-white/[0.06] text-white backdrop-blur-sm hover:border-[#4AE39A]/45 hover:bg-white/[0.1]'
          : 'border-border bg-white text-foreground shadow-sm hover:border-primary/35 hover:shadow-xl'
      )}
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <div
            className={cn(
              'font-display text-3xl font-extrabold tracking-tight',
              dark ? 'text-[#55E6A0]' : 'text-forest'
            )}
          >
            {value}
          </div>
          <div
            className={cn(
              'mt-1.5 text-sm font-semibold leading-snug',
              dark ? 'text-white' : 'text-foreground'
            )}
          >
            {label}
          </div>
          {helper && (
            <p
              className={cn(
                'mt-1 text-xs leading-relaxed',
                dark ? 'text-white/65' : 'text-muted-foreground'
              )}
            >
              {helper}
            </p>
          )}
        </div>

        <svg
          width="52"
          height="52"
          viewBox="0 0 52 52"
          className="shrink-0 -rotate-90"
          aria-hidden="true"
        >
          <circle
            cx="26"
            cy="26"
            r={radius}
            fill="none"
            strokeWidth="4"
            stroke={dark ? 'rgba(255,255,255,0.14)' : 'hsl(138 38% 92%)'}
          />
          <motion.circle
            cx="26"
            cy="26"
            r={radius}
            fill="none"
            strokeWidth="4"
            strokeLinecap="round"
            stroke={dark ? '#4FE39C' : '#166534'}
            strokeDasharray={circumference}
            initial={
              prefersReducedMotion
                ? { strokeDashoffset: targetOffset }
                : { strokeDashoffset: circumference }
            }
            whileInView={{ strokeDashoffset: targetOffset }}
            viewport={MOTION_VIEWPORT}
            transition={{ duration: 0.9, delay: 0.15 + index * 0.08, ease: MOTION_EASE.standard }}
          />
        </svg>
      </div>
    </motion.div>
  );
}

/**
 * Rich deep-forest bottom navigation band for About section pages.
 */
export function AboutNextBanner({
  eyebrow = 'Continue Exploring',
  title,
  description,
  primaryAction,
  secondaryAction,
}) {
  return (
    <section className="relative overflow-hidden bg-[#0B3B28] py-16 text-white sm:py-20">
      <BotanicalWaveBackdrop variant="dark" />
      <Container size="wide" className="relative z-10">
        <div className="flex flex-col justify-between gap-8 rounded-3xl border border-white/15 bg-white/[0.04] p-8 backdrop-blur-md lg:flex-row lg:items-center lg:p-12">
          <div className="max-w-2xl space-y-3">
            <span className="inline-block font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#55E6A0]">
              {eyebrow}
            </span>
            <h2 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
              {title}
            </h2>
            {description && (
              <p className="text-sm leading-relaxed text-white/75 sm:text-base">{description}</p>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {primaryAction && (
              <Button
                asChild
                size="lg"
                className="rounded-full bg-[#C7F9DF] px-6 font-semibold text-[#082D1E] hover:bg-white"
              >
                <Link to={primaryAction.to}>
                  {primaryAction.label}
                  <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>
            )}
            {secondaryAction && (
              <Button
                asChild
                size="lg"
                variant="outline"
                className="rounded-full border-white/30 bg-transparent px-6 text-white hover:border-[#55E6A0] hover:bg-white/10 hover:text-white"
              >
                <Link to={secondaryAction.to}>{secondaryAction.label}</Link>
              </Button>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
