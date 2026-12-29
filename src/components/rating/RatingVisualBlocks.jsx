import { Link } from 'react-router-dom';
import { ArrowRight, ChevronRight, ExternalLink } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { Container } from '@/components/layout/Container';
import { BotanicalWaveBackdrop } from '@/components/about/AboutVisualBlocks';
import { Button } from '@/components/ui/Button';
import { MOTION_EASE } from '@/constants/motion';
import { ROUTES } from '@/constants/routes';

/**
 * Asymmetric 12-column Rating editorial hero preserving the deep botanical emerald
 * palette and mint highlights while introducing an engineering telemetry showcase pane.
 */
export function RatingEditorialHero({
  eyebrow,
  title,
  accentLine,
  description,
  breadcrumbLabel,
  parentBreadcrumb = { label: 'GreenCo Rating', to: ROUTES.RATING },
  action = null,
  secondaryAction = null,
  metrics = [],
  showcaseTitle,
  showcaseBadge,
  children,
}) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden bg-[#083121] pb-16 pt-8 text-white sm:pb-20 sm:pt-10 lg:pb-24">
      {/* Subtle architectural grid + flowing botanical curves (50% evolved geometry) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(122,240,182,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(122,240,182,0.08) 1px, transparent 1px)',
          backgroundSize: '56px 56px',
        }}
      />
      <BotanicalWaveBackdrop variant="dark" />

      <Container size="wide" className="relative z-10">
        {/* Top Breadcrumb Bar */}
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-2 border-b border-white/10 pb-5 text-xs text-white/75"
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

        {/* Asymmetric 12-Column Hero Grid */}
        <div className="mt-10 grid grid-cols-1 items-center gap-10 lg:mt-14 lg:grid-cols-12 lg:gap-12">
          {/* Left Narrative & CTA Column */}
          <div className="space-y-6 lg:col-span-7">
            {eyebrow && (
              <motion.span
                initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, ease: MOTION_EASE.standard }}
                className="inline-flex items-center gap-2 rounded-full border border-[#55E6A0]/30 bg-white/[0.06] px-4 py-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#7AF0B6]"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#4FE39C]" aria-hidden="true" />
                {eyebrow}
              </motion.span>
            )}

            <motion.h1
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.06, ease: MOTION_EASE.standard }}
              className="font-display text-4xl font-extrabold leading-[1.06] tracking-tight text-white sm:text-5xl lg:text-[3.35rem]"
            >
              {title}
            </motion.h1>

            {accentLine && (
              <motion.p
                initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.14, ease: MOTION_EASE.standard }}
                className="max-w-2xl font-display text-lg font-bold leading-snug text-[#4AE39A] sm:text-xl lg:text-2xl"
              >
                {accentLine}
              </motion.p>
            )}

            {description && (
              <motion.p
                initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2, ease: MOTION_EASE.standard }}
                className="max-w-xl text-sm leading-relaxed text-white/80 sm:text-base"
              >
                {description}
              </motion.p>
            )}

            {(action || secondaryAction) && (
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.26, ease: MOTION_EASE.standard }}
                className="flex flex-wrap items-center gap-3 pt-1"
              >
                {action &&
                  (action.external ? (
                    <Button
                      asChild
                      size="lg"
                      className="rounded-full bg-[#C7F9DF] px-6 font-semibold text-[#082D1E] hover:bg-white"
                    >
                      <a href={action.href} target="_blank" rel="noopener noreferrer">
                        {action.label}
                        <ExternalLink className="ml-2 h-4 w-4" aria-hidden="true" />
                      </a>
                    </Button>
                  ) : (
                    <Button
                      asChild
                      size="lg"
                      className="rounded-full bg-[#C7F9DF] px-6 font-semibold text-[#082D1E] hover:bg-white"
                    >
                      <Link to={action.to}>
                        {action.label}
                        <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                      </Link>
                    </Button>
                  ))}

                {secondaryAction &&
                  (secondaryAction.external ? (
                    <Button
                      asChild
                      size="lg"
                      variant="outline"
                      className="rounded-full border-white/25 bg-transparent px-6 text-white hover:border-[#55E6A0] hover:bg-white/10 hover:text-white"
                    >
                      <a href={secondaryAction.href} target="_blank" rel="noopener noreferrer">
                        {secondaryAction.label}
                        <ExternalLink className="ml-2 h-4 w-4" aria-hidden="true" />
                      </a>
                    </Button>
                  ) : (
                    <Button
                      asChild
                      size="lg"
                      variant="outline"
                      className="rounded-full border-white/25 bg-transparent px-6 text-white hover:border-[#55E6A0] hover:bg-white/10 hover:text-white"
                    >
                      <Link to={secondaryAction.to}>{secondaryAction.label}</Link>
                    </Button>
                  ))}
              </motion.div>
            )}

            {/* Quick Telemetry Highlight Strip */}
            {metrics.length > 0 && (
              <div className="grid grid-cols-3 gap-3 border-t border-white/10 pt-5">
                {metrics.map((m) => (
                  <div key={m.label}>
                    <div className="font-display text-lg font-extrabold text-[#55E6A0] sm:text-2xl">
                      {m.value}
                    </div>
                    <div className="text-[11px] font-medium text-white/75">{m.label}</div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Right Engineering / Scoring Glass Panel */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.55, delay: 0.16, ease: MOTION_EASE.standard }}
            className="lg:col-span-5"
          >
            <div className="overflow-hidden rounded-[28px] border border-white/15 bg-[#052116]/80 p-6 shadow-2xl backdrop-blur-xl sm:p-7">
              {(showcaseBadge || showcaseTitle) && (
                <div className="mb-5 flex items-center justify-between gap-2 border-b border-white/10 pb-4">
                  <span className="font-display text-sm font-bold text-white">{showcaseTitle}</span>
                  {showcaseBadge && (
                    <span className="rounded-full bg-[#55E6A0]/15 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[#7AF0B6]">
                      {showcaseBadge}
                    </span>
                  )}
                </div>
              )}
              {children}
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}

/**
 * Clean next-step exploration banner tuned for GreenCo Rating pathways.
 */
export function RatingNextBanner({
  eyebrow = 'Continue Rating Pathway',
  title,
  description,
  primaryAction,
  secondaryAction,
}) {
  return (
    <section className="relative overflow-hidden bg-[#083121] py-16 text-white sm:py-20">
      <BotanicalWaveBackdrop variant="dark" />
      <Container size="wide" className="relative z-10">
        <div className="flex flex-col justify-between gap-8 rounded-3xl border border-white/15 bg-white/[0.05] p-8 backdrop-blur-md lg:flex-row lg:items-center lg:p-11">
          <div className="max-w-2xl space-y-2.5">
            <span className="inline-block font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#55E6A0]">
              {eyebrow}
            </span>
            <h2 className="font-display text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
              {title}
            </h2>
            {description && (
              <p className="text-sm leading-relaxed text-white/75 sm:text-base">{description}</p>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {primaryAction &&
              (primaryAction.external ? (
                <Button
                  asChild
                  size="lg"
                  className="rounded-full bg-[#C7F9DF] px-6 font-semibold text-[#082D1E] hover:bg-white"
                >
                  <a href={primaryAction.href} target="_blank" rel="noopener noreferrer">
                    {primaryAction.label}
                    <ExternalLink className="ml-2 h-4 w-4" aria-hidden="true" />
                  </a>
                </Button>
              ) : (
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
              ))}

            {secondaryAction &&
              (secondaryAction.external ? (
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="rounded-full border-white/30 bg-transparent px-6 text-white hover:border-[#55E6A0] hover:bg-white/10 hover:text-white"
                >
                  <a href={secondaryAction.href} target="_blank" rel="noopener noreferrer">
                    {secondaryAction.label}
                    <ExternalLink className="ml-2 h-4 w-4" aria-hidden="true" />
                  </a>
                </Button>
              ) : (
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="rounded-full border-white/30 bg-transparent px-6 text-white hover:border-[#55E6A0] hover:bg-white/10 hover:text-white"
                >
                  <Link to={secondaryAction.to}>{secondaryAction.label}</Link>
                </Button>
              ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
