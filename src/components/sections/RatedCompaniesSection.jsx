import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, ArrowUpRight, MapPin } from 'lucide-react';
import { Container } from '@/components/layout/Container';
import { Section } from '@/components/layout/Section';
import { Reveal } from '@/components/animations/Reveal';
import { SectionHeading } from '@/components/sections/SectionHeading';
import { GoldBrushAccent } from '@/components/shared/GoldBrushAccent';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { MOTION_DURATION, MOTION_EASE } from '@/constants/motion';
import { ROUTES } from '@/constants/routes';
import { INDUSTRY_LEADERS_META, RECENT_RATED_COMPANIES } from '@/data/home';
import { cn } from '@/utils/cn';

const TIER_FILTERS = ['All', 'Platinum+', 'Platinum', 'Gold & Silver'];

const TIER_BADGE_VARIANT = {
  'Platinum+': 'forest',
  Platinum: 'emerald',
  Gold: 'gold',
  Silver: 'silver',
};

/**
 * Compact Gen-Z international editorial Rated Companies showcase featuring a
 * spring-filtered compact micro-grid paired with an interactive tilted Spotlight stage
 * and ticker strip. Preserves semantic article elements for all 9 verified facilities.
 */
export function RatedCompaniesSection() {
  const [selectedTier, setSelectedTier] = useState('All');
  const [spotlightId, setSpotlightId] = useState(RECENT_RATED_COMPANIES[0].id);

  const filteredCompanies = RECENT_RATED_COMPANIES.filter((item) => {
    if (selectedTier === 'All') return true;
    if (selectedTier === 'Gold & Silver') return item.tier === 'Gold' || item.tier === 'Silver';
    return item.tier === selectedTier;
  });

  const activeSpotlight =
    filteredCompanies.find((entry) => entry.id === spotlightId) ||
    filteredCompanies[0] ||
    RECENT_RATED_COMPANIES[0];

  return (
    <Section
      id="rated-companies"
      surface="mist"
      spacing="lg"
      className="relative overflow-hidden border-t border-[#C6A464]/30"
    >
      <GoldBrushAccent variant="sweepTop" tone="light" />
      <GoldBrushAccent variant="cornerBottomLeft" tone="light" />

      {/* Oversized Subtle Editorial Watermark */}
      <div
        className="pointer-events-none absolute -right-10 top-8 select-none font-display text-[7rem] font-extrabold tracking-tighter text-forest opacity-5 sm:text-[11rem]"
        aria-hidden="true"
      >
        GREENCO
      </div>

      <Container size="wide" className="relative z-10 space-y-10">
        {/* Header Row + Motion-Pill Tier Filter */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <Reveal>
            <SectionHeading
              eyebrow={INDUSTRY_LEADERS_META.eyebrow}
              title={INDUSTRY_LEADERS_META.title}
              description={INDUSTRY_LEADERS_META.description}
            />
          </Reveal>

          <Reveal delay={0.08}>
            <div
              role="tablist"
              aria-label="Filter rated companies by tier"
              className="flex flex-wrap gap-1 rounded-full border border-border bg-white/90 p-1.5 shadow-xs backdrop-blur-sm"
            >
              {TIER_FILTERS.map((tier) => {
                const isSelected = selectedTier === tier;
                return (
                  <button
                    key={tier}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => {
                      setSelectedTier(tier);
                      const firstMatch = RECENT_RATED_COMPANIES.find((item) => {
                        if (tier === 'All') return true;
                        if (tier === 'Gold & Silver') {
                          return item.tier === 'Gold' || item.tier === 'Silver';
                        }
                        return item.tier === tier;
                      });
                      if (firstMatch) setSpotlightId(firstMatch.id);
                    }}
                    className={cn(
                      'relative rounded-full px-4 py-1.5 text-xs font-semibold transition-colors duration-fast focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                      isSelected ? 'text-white' : 'text-foreground-secondary hover:text-forest'
                    )}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="ratedTierPill"
                        transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-forest shadow-xs"
                        aria-hidden="true"
                      />
                    )}
                    <span className="relative z-10">{tier}</span>
                  </button>
                );
              })}
            </div>
          </Reveal>
        </div>

        {/* Gen-Z Editorial Asymmetric Stage: Compact Tilted Spotlight + Sleek Micro-Card Index */}
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left: Compact Kinetic Facility Spotlight */}
          <div className="lg:sticky lg:top-28 lg:col-span-4">
            <div className="relative overflow-hidden rounded-[2rem] border border-[#14532D]/15 bg-[#12261A] p-6 text-white shadow-[0_28px_60px_-24px_rgba(18,38,26,0.5)]">
              <div
                className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-[#4ADE80]/15 blur-2xl"
                aria-hidden="true"
              />

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeSpotlight.id}
                  initial={{ opacity: 0, y: 12, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -10, scale: 0.98 }}
                  transition={{ duration: MOTION_DURATION.fast, ease: MOTION_EASE.standard }}
                  className="relative z-10 flex flex-col items-center text-center"
                >
                  {/* Compact Tilted Cropped Card Image */}
                  <div className="w-48 overflow-hidden rounded-2xl border border-white/20 bg-white shadow-xl transition-transform duration-500 hover:rotate-0 sm:w-52 lg:-rotate-1">
                    <img
                      src={activeSpotlight.image}
                      alt={`${activeSpotlight.company} — ${activeSpotlight.tier} Spotlight`}
                      width={208}
                      height={208}
                      decoding="async"
                      className="h-44 w-full object-cover object-top"
                    />
                  </div>

                  <div className="mt-5 flex items-center gap-2">
                    <span className="rounded-full bg-[#DCFCE7] px-3 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#14532D]">
                      {activeSpotlight.tier}
                    </span>
                    <span className="text-[11px] font-medium text-white/75">
                      {activeSpotlight.sector}
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-lg font-bold leading-snug text-white">
                    {activeSpotlight.company}
                  </h3>

                  <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs text-white/80">
                    <MapPin className="h-3.5 w-3.5 text-[#4ADE80]" aria-hidden="true" />
                    <span>{activeSpotlight.location}</span>
                  </p>

                  {activeSpotlight.website && (
                    <a
                      href={activeSpotlight.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold text-white transition-colors hover:border-[#4ADE80]/60 hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4ADE80]"
                    >
                      <span>Visit Company Website</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-[#4ADE80]" aria-hidden="true" />
                    </a>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Right: Compact 3-Column Bento Micro-Cards Grid (Small Crisp Thumbnails) */}
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 xl:grid-cols-3 lg:col-span-8">
            {filteredCompanies.map((entry, idx) => {
              const isSpotlight = entry.id === activeSpotlight.id;
              const numCode = String(idx + 1).padStart(2, '0');

              return (
                <motion.article
                  key={entry.id}
                  layout
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{
                    duration: MOTION_DURATION.fast,
                    delay: Math.min(idx * 0.03, 0.18),
                    ease: MOTION_EASE.standard,
                  }}
                  onMouseEnter={() => setSpotlightId(entry.id)}
                  className={cn(
                    'group rounded-2xl border bg-white transition-all duration-300',
                    isSpotlight
                      ? '-translate-y-0.5 border-forest shadow-[0_14px_32px_-16px_rgba(20,83,45,0.28)]'
                      : 'border-border/90 hover:-translate-y-0.5 hover:border-primary/45 hover:shadow-md'
                  )}
                >
                  <a
                    href={entry.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    onFocus={() => setSpotlightId(entry.id)}
                    aria-label={`Visit ${entry.company} official website`}
                    className="block h-full rounded-2xl p-3.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                  {/* Top Compact Row: Small Crisp Cropped Plant Thumb + Tier Badge */}
                  <div className="flex items-start gap-3">
                    <div className="h-16 w-16 shrink-0 overflow-hidden rounded-xl border border-border bg-surface-natural">
                      <img
                        src={entry.image}
                        alt={`${entry.company} — ${entry.tier} Certified`}
                        width={64}
                        height={64}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-110"
                      />
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-1.5">
                        <Badge
                          variant={TIER_BADGE_VARIANT[entry.tier] || 'mint'}
                          className="px-2 py-0 text-[10px]"
                        >
                          {entry.tier}
                        </Badge>
                        <span className="font-mono text-[10px] font-bold text-foreground-muted">
                          {numCode}
                        </span>
                      </div>

                      <h4 className="mt-1.5 line-clamp-2 font-display text-xs font-bold leading-snug text-forest group-hover:text-primary">
                        {entry.company}
                      </h4>
                    </div>
                  </div>

                  {/* Bottom Micro Metadata Strip */}
                  <div className="mt-3 flex items-center justify-between gap-2 border-t border-border/70 pt-2.5 text-[11px] text-foreground-secondary">
                    <span className="inline-flex min-w-0 items-center gap-1 truncate">
                      <MapPin className="h-3 w-3 shrink-0 text-primary" aria-hidden="true" />
                      <span className="truncate">{entry.location}</span>
                    </span>
                    <ArrowUpRight
                      className={cn(
                        'h-3.5 w-3.5 shrink-0 transition-transform duration-fast',
                        isSpotlight
                          ? 'translate-x-0.5 -translate-y-0.5 text-forest'
                          : 'text-foreground-muted group-hover:text-primary'
                      )}
                      aria-hidden="true"
                    />
                  </div>
                  </a>
                </motion.article>
              );
            })}
          </div>
        </div>

        {/* Collaborative Field Walkthrough Feature Strip + Full Directory Action */}
        <Reveal delay={0.1}>
          <div className="flex flex-col justify-between gap-5 rounded-3xl border border-[#C6A464]/35 bg-white/90 p-5 shadow-xs backdrop-blur-sm lg:flex-row lg:items-center">
            <div className="flex items-center gap-4">
              <div className="h-16 w-28 shrink-0 overflow-hidden rounded-2xl border border-[#C6A464]/30 shadow-xs sm:h-20 sm:w-36">
                <img
                  src={INDUSTRY_LEADERS_META.walkthroughVisual.src}
                  alt={INDUSTRY_LEADERS_META.walkthroughVisual.alt}
                  width={144}
                  height={80}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-center"
                />
              </div>
              <div>
                <span className="inline-block rounded-full bg-[#E9F3EC] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-forest">
                  {INDUSTRY_LEADERS_META.walkthroughVisual.tag}
                </span>
                <p className="mt-1 font-display text-sm font-bold text-forest sm:text-base">
                  {INDUSTRY_LEADERS_META.walkthroughVisual.caption}
                </p>
                <p className="text-xs text-foreground-secondary">
                  Previewing {RECENT_RATED_COMPANIES.length} benchmarked multi-sector facilities
                  across India.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Button asChild variant="outline" size="lg" className="rounded-full bg-white">
                <Link to={ROUTES.IMPACT_SUCCESS_STORIES}>
                  Explore Case Studies
                  <ArrowRight className="ml-1.5 h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>
              <Button asChild size="lg" className="rounded-full">
                <Link to={ROUTES.COMPANIES}>
                  View Rated Directory
                  <ArrowRight className="ml-1.5 h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>
            </div>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
