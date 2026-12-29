import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, ChevronRight, ExternalLink, Sparkles } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { Container } from '@/components/layout/Container';
import { BotanicalWaveBackdrop } from '@/components/about/AboutVisualBlocks';
import { Button } from '@/components/ui/Button';
import { EXTERNAL_PORTALS } from '@/constants/navigation';
import { MOTION_EASE } from '@/constants/motion';
import { ROUTES } from '@/constants/routes';
import { cn } from '@/utils/cn';

const SOLUTION_NAV_PILLS = [
  { label: 'Sustainability Strategy', to: ROUTES.SOLUTIONS_STRATEGY },
  { label: 'Net Zero & Decarbonisation', to: ROUTES.SOLUTIONS_NET_ZERO },
  { label: 'Water, Waste & Circularity', to: ROUTES.SOLUTIONS_WATER_WASTE },
  { label: 'LCA, Carbon & Supply Chain', to: ROUTES.SOLUTIONS_LCA_CARBON },
  { label: 'Training & Implementation', to: ROUTES.SOLUTIONS_TRAINING },
];

/**
 * Solutions & Services command-deck hero keeping 65% botanical forest-mint
 * identity while introducing an integrated media showcase & suite dock switcher.
 */
export function SolutionEditorialHero({
  eyebrow,
  title,
  accentLine,
  description,
  breadcrumbLabel,
  action = null,
  secondaryAction = null,
  media = { type: 'image', src: '/images/hero-sustainable-facility.jpg', alt: '' },
  dockStats = [],
  dockTag = 'CII–Godrej GBC Advisory',
}) {
  const { pathname } = useLocation();
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden bg-[#082E20] pb-16 pt-8 text-white sm:pb-20 sm:pt-10">
      {/* Subtle radial spotlight + organic botanical ribbons */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 top-0 h-[440px] w-[440px] rounded-full bg-[#3CD68D]/10 blur-3xl"
      />
      <BotanicalWaveBackdrop variant="dark" />

      <Container size="wide" className="relative z-10 space-y-10">
        {/* Top Breadcrumb + Quick Advisory Suite Switcher */}
        <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-5 lg:flex-row lg:items-center">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-xs text-white/75"
          >
            <Link to={ROUTES.HOME} className="transition-colors hover:text-[#55E6A0]">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-white/40" aria-hidden="true" />
            <Link
              to={`${ROUTES.RATING}#certifications`}
              className="transition-colors hover:text-[#55E6A0]"
            >
              Solutions & Services
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-white/40" aria-hidden="true" />
            <span className="font-semibold text-[#55E6A0]">{breadcrumbLabel || title}</span>
          </nav>

          {/* Horizontal Solutions Dock Pills */}
          <div className="flex flex-wrap items-center gap-1.5" aria-label="Solutions navigation">
            {SOLUTION_NAV_PILLS.map((pill) => {
              const active = pathname === pill.to;
              return (
                <Link
                  key={pill.to}
                  to={pill.to}
                  className={cn(
                    'rounded-full px-3 py-1 text-[11px] font-medium transition-all',
                    active
                      ? 'bg-[#C7F9DF] font-semibold text-[#082D1E] shadow-sm'
                      : 'border border-white/15 bg-white/[0.04] text-white/75 hover:border-[#55E6A0]/45 hover:text-white'
                  )}
                >
                  {pill.label}
                </Link>
              );
            })}
          </div>
        </div>

        {/* Bento Hero Split */}
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="space-y-6 lg:col-span-6">
            {eyebrow && (
              <motion.span
                initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, ease: MOTION_EASE.standard }}
                className="inline-flex items-center gap-2 rounded-full border border-[#55E6A0]/30 bg-white/[0.06] px-4 py-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#7AF0B6]"
              >
                <Sparkles className="h-3.5 w-3.5 text-[#4FE39C]" aria-hidden="true" />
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
          </div>

          {/* Right Live Media & Telemetry Command Dock */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.97, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.14, ease: MOTION_EASE.standard }}
            className="lg:col-span-6"
          >
            <div className="overflow-hidden rounded-[30px] border border-white/15 bg-[#052116]/85 p-3 shadow-2xl backdrop-blur-xl">
              <div className="relative overflow-hidden rounded-[22px]">
                {media.type === 'video' ? (
                  <video
                    autoPlay
                    muted
                    loop
                    playsInline
                    poster="/images/hero-sustainable-facility.jpg"
                    aria-label={media.alt}
                    className="h-60 w-full object-cover sm:h-72"
                  >
                    <source src={media.src} type="video/mp4" />
                  </video>
                ) : (
                  <img
                    src={media.src}
                    alt={media.alt}
                    className="h-60 w-full object-cover sm:h-72"
                  />
                )}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#052116] via-[#052116]/25 to-transparent" />
                <div className="absolute left-4 top-4 rounded-full border border-white/20 bg-[#052116]/75 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-widest text-[#7AF0B6] backdrop-blur-md">
                  {dockTag}
                </div>
              </div>

              {dockStats.length > 0 && (
                <div className="mt-3 grid grid-cols-3 gap-2.5">
                  {dockStats.map((stat) => (
                    <div
                      key={stat.label}
                      className="rounded-2xl border border-white/10 bg-white/[0.05] p-3.5"
                    >
                      <div className="font-display text-lg font-extrabold text-[#55E6A0] sm:text-xl">
                        {stat.value}
                      </div>
                      <div className="mt-0.5 text-[11px] font-medium leading-tight text-white/75">
                        {stat.label}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}

/**
 * High-contrast advisory conversion band for Solutions & Services pages.
 */
export function SolutionNextBanner({
  eyebrow = 'CII-Godrej GBC Practice',
  title,
  description,
  primaryAction,
  secondaryAction,
}) {
  const resolveHref = (action) =>
    action?.to === ROUTES.RATING_APPLY
      ? { ...action, href: EXTERNAL_PORTALS.PORTAL_LOGIN, external: true }
      : action;

  const primary = resolveHref(primaryAction);
  const secondary = resolveHref(secondaryAction);

  return (
    <section className="relative overflow-hidden bg-[#082E20] py-16 text-white sm:py-20">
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
            {primary &&
              (primary.external ? (
                <Button
                  asChild
                  size="lg"
                  className="rounded-full bg-[#C7F9DF] px-6 font-semibold text-[#082D1E] hover:bg-white"
                >
                  <a href={primary.href} target="_blank" rel="noopener noreferrer">
                    {primary.label}
                    <ExternalLink className="ml-2 h-4 w-4" aria-hidden="true" />
                  </a>
                </Button>
              ) : (
                <Button
                  asChild
                  size="lg"
                  className="rounded-full bg-[#C7F9DF] px-6 font-semibold text-[#082D1E] hover:bg-white"
                >
                  <Link to={primary.to}>
                    {primary.label}
                    <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                  </Link>
                </Button>
              ))}

            {secondary &&
              (secondary.external ? (
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="rounded-full border-white/30 bg-transparent px-6 text-white hover:border-[#55E6A0] hover:bg-white/10 hover:text-white"
                >
                  <a href={secondary.href} target="_blank" rel="noopener noreferrer">
                    {secondary.label}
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
                  <Link to={secondary.to}>{secondary.label}</Link>
                </Button>
              ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
