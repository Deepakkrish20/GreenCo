import { useContext, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Building2,
  CheckCircle2,
  Factory,
  Layers,
  Recycle,
  ShieldCheck,
  Truck,
} from 'lucide-react';
import { Container } from '@/components/layout/Container';
import { Section } from '@/components/layout/Section';
import { Reveal } from '@/components/animations/Reveal';
import { SectionHeading } from '@/components/sections/SectionHeading';
import { GoldBrushAccent } from '@/components/shared/GoldBrushAccent';
import { SmoothScrollContext } from '@/context/scrollContext';
import { MOTION_DURATION, MOTION_EASE } from '@/constants/motion';
import { COLLECTIVE_ACTION_DATA } from '@/data/home';
import { cn } from '@/utils/cn';
import { GSAP_MEDIA_QUERIES, getGsap } from '@/utils/gsap';

const TRACK_ICONS = {
  '01': Truck,
  '02': Recycle,
  '03': Building2,
  '04': Factory,
};

const FAST_SCROLL_VELOCITY = 2800;

/**
 * Tailored solid architectural UI schematic module rendered inside the active Bento spotlight
 * for each of the four verified CII GreenCo Council collective action tracks.
 */
function TrackSchematic({ code }) {
  if (code === '01') {
    const tiers = [
      { stage: 'OEMs', role: 'Anchor Mandates', bar: '100%' },
      { stage: 'Tier 1', role: 'Core Assemblies', bar: '86%' },
      { stage: 'Tier 2', role: 'Component Clusters', bar: '72%' },
      { stage: 'Tier 3', role: 'Raw Inputs & ESG', bar: '60%' },
    ];
    return (
      <div className="rounded-2xl border border-[#14532D]/12 bg-[#F3F8F5] p-4 sm:p-5">
        <div className="mb-3 flex items-center justify-between text-[11px] font-semibold uppercase tracking-wider text-foreground-secondary">
          <span className="inline-flex items-center gap-1.5 text-forest">
            <Layers className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
            Unified Scope 3 Cascade
          </span>
          <span>OEM → Tier 1–3 Alignment</span>
        </div>
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          {tiers.map((tier, idx) => (
            <div
              key={tier.stage}
              className="rounded-xl border border-[#14532D]/10 bg-white p-3 shadow-2xs"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] font-bold text-primary">0{idx + 1}</span>
                <span className="h-1.5 w-1.5 rounded-full bg-primary" aria-hidden="true" />
              </div>
              <p className="mt-1.5 font-display text-sm font-bold text-forest">{tier.stage}</p>
              <p className="mt-0.5 text-[11px] leading-snug text-foreground-secondary">
                {tier.role}
              </p>
              <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-[#DCFCE7]">
                <div
                  className="h-full rounded-full bg-[#166534]"
                  style={{ width: tier.bar }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (code === '02') {
    const pillars = [
      'CII GreenCo Circularity Guidelines',
      'Zero Waste to Landfill Verification',
      'Closed-Loop Industrial Recovery',
    ];
    return (
      <div className="grid grid-cols-1 gap-3 rounded-2xl border border-[#14532D]/12 bg-[#F3F8F5] p-4 sm:grid-cols-12 sm:p-5">
        <div className="flex flex-col justify-between rounded-xl border border-[#14532D]/15 bg-[#E6F4EC] p-4 sm:col-span-5">
          <span className="text-[10px] font-bold uppercase tracking-widest text-primary">
            Material Conserved
          </span>
          <div className="my-2">
            <span className="font-display text-3xl font-extrabold tracking-tight text-forest">
              22 MMT
            </span>
            <p className="mt-0.5 text-xs font-medium text-foreground-secondary">
              Verified Circular Diversion
            </p>
          </div>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-white">
            <div className="h-full w-[88%] rounded-full bg-[#166534]" />
          </div>
        </div>

        <div className="flex flex-col justify-center space-y-2 sm:col-span-7">
          {pillars.map((pillar) => (
            <div
              key={pillar}
              className="flex items-center gap-2.5 rounded-xl border border-[#14532D]/10 bg-white px-3.5 py-2.5 text-xs font-semibold text-forest shadow-2xs"
            >
              <CheckCircle2 className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
              <span>{pillar}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (code === '03') {
    const cadence = [
      { metric: '12', label: 'City Chapters' },
      { metric: '16+', label: 'Firms / Chapter' },
      { metric: '3x / Yr', label: 'Plant Walkthroughs' },
    ];
    return (
      <div className="rounded-2xl border border-[#14532D]/12 bg-[#F3F8F5] p-4 sm:p-5">
        <div className="mb-3 flex items-center justify-between text-[11px] font-semibold uppercase tracking-wider text-foreground-secondary">
          <span className="text-forest">Peer Learning Architecture</span>
          <span>Live Shop-Floor Replication</span>
        </div>
        <div className="grid grid-cols-3 gap-2.5">
          {cadence.map((node) => (
            <div
              key={node.label}
              className="rounded-xl border border-[#14532D]/10 bg-white p-3.5 text-center shadow-2xs"
            >
              <span className="block font-display text-xl font-bold text-forest sm:text-2xl">
                {node.metric}
              </span>
              <span className="mt-1 block text-[11px] font-medium text-foreground-secondary">
                {node.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  const stateTiles = [
    { label: 'GreenCo Lite', detail: 'Tailored pathway for SMEs' },
    { label: '102+ Railway Units', detail: 'Production, workshops & depots' },
    { label: 'RSPCB Rajasthan', detail: 'Up to 50% consent fee rebate' },
    { label: 'KSPCB Karnataka', detail: 'Official regulatory MoU' },
  ];

  return (
    <div className="rounded-2xl border border-[#14532D]/12 bg-[#F3F8F5] p-4 sm:p-5">
      <div className="mb-3 flex items-center justify-between text-[11px] font-semibold uppercase tracking-wider text-foreground-secondary">
        <span className="inline-flex items-center gap-1.5 text-forest">
          <ShieldCheck className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
          Regulatory & MSME Matrix
        </span>
        <span>Verified Public-Industry Partnerships</span>
      </div>
      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
        {stateTiles.map((tile) => (
          <div
            key={tile.label}
            className="flex items-start justify-between gap-3 rounded-xl border border-[#14532D]/10 bg-white px-3.5 py-2.5 shadow-2xs"
          >
            <div>
              <p className="text-xs font-bold text-forest">{tile.label}</p>
              <p className="mt-0.5 text-[11px] text-foreground-secondary">{tile.detail}</p>
            </div>
            <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-primary" aria-hidden="true" />
          </div>
        ))}
      </div>
    </div>
  );
}

/**
 * Step 05 — Rich static light-green Collective Action Bento showcase with velocity-aware scroll:
 * slow scrolling pins the viewport to step sequentially through Initiatives 01–04,
 * while fast downward or upward scrolling cleanly bypasses the pin spacer.
 */
export function CollectiveActionSection() {
  const sectionRef = useRef(null);
  const progressBarRef = useRef(null);
  const lastBucketRef = useRef(0);
  const lastBypassAtRef = useRef(0);
  const scrollToRef = useRef(null);

  const items = COLLECTIVE_ACTION_DATA.items;
  const [activeIdx, setActiveIdx] = useState(0);
  const activeItem = items[activeIdx];
  const ActiveIcon = TRACK_ICONS[activeItem.code] || Layers;

  const { scrollTo } = useContext(SmoothScrollContext);

  useEffect(() => {
    scrollToRef.current = scrollTo;
  }, [scrollTo]);

  const stepTrack = (delta) => {
    setActiveIdx((prev) => {
      const next = (prev + delta + items.length) % items.length;
      lastBucketRef.current = next;
      return next;
    });
  };

  useLayoutEffect(() => {
    const stageEl = sectionRef.current;
    if (!stageEl) return undefined;

    const { gsap, ScrollTrigger } = getGsap();
    const mm = gsap.matchMedia();

    mm.add(GSAP_MEDIA_QUERIES.desktopMotion, () => {
      const ctx = gsap.context(() => {
        const progressEl = progressBarRef.current;
        if (progressEl) {
          gsap.set(progressEl, { scaleX: 0.25, transformOrigin: '0% 50%' });
        }

        const st = ScrollTrigger.create({
          trigger: stageEl,
          start: 'top top',
          end: '+=155%',
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const p = self.progress;

            if (progressEl) {
              gsap.to(progressEl, {
                scaleX: Math.max(0.18, p),
                duration: 0.14,
                ease: 'none',
                overwrite: 'auto',
              });
            }

            // Fast scroll bypass: escape the pinned sequence cleanly if user flicks rapidly
            const velocity = self.getVelocity();
            const now = Date.now();
            const canBypass = now - lastBypassAtRef.current > 950;

            if (canBypass && Math.abs(velocity) > FAST_SCROLL_VELOCITY) {
              if (velocity > 0 && p > 0.03 && p < 0.88) {
                lastBypassAtRef.current = now;
                lastBucketRef.current = items.length - 1;
                setActiveIdx(items.length - 1);
                scrollToRef.current?.(self.end + 10, { duration: 0.5 });
                return;
              }
              if (velocity < 0 && p > 0.12 && p < 0.97) {
                lastBypassAtRef.current = now;
                lastBucketRef.current = 0;
                setActiveIdx(0);
                scrollToRef.current?.(Math.max(0, self.start - 10), { duration: 0.5 });
                return;
              }
            }

            // Slow scroll progression: advance initiatives sequentially 01 -> 02 -> 03 -> 04
            const bucket = Math.min(items.length - 1, Math.floor(p * items.length));
            if (bucket !== lastBucketRef.current) {
              lastBucketRef.current = bucket;
              setActiveIdx(bucket);
            }
          },
        });

        const rafId = window.requestAnimationFrame(() => {
          ScrollTrigger.refresh();
        });

        return () => {
          window.cancelAnimationFrame(rafId);
          st.kill();
        };
      }, stageEl);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, [items.length]);

  return (
    <Section
      ref={sectionRef}
      id="collective-action"
      surface="natural"
      spacing="default"
      style={{ backgroundColor: '#E9F3EC' }}
      className="relative flex min-h-screen items-center overflow-hidden border-t border-[#C6A464]/35 py-16 lg:py-20"
    >
      <GoldBrushAccent variant="cornerTopLeft" tone="light" />
      <GoldBrushAccent variant="cornerBottomRight" tone="light" />

      <Container size="wide" className="relative z-10 space-y-8">
        {/* Top Asymmetric Split Editorial Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#14532D]/12 pb-7 lg:flex-row lg:items-end">
          <Reveal>
            <SectionHeading
              eyebrow={COLLECTIVE_ACTION_DATA.eyebrow}
              title={COLLECTIVE_ACTION_DATA.title}
              description={COLLECTIVE_ACTION_DATA.description}
            />
          </Reveal>

          <Reveal delay={0.08}>
            <div className="inline-flex flex-wrap items-center gap-3 rounded-2xl border border-[#14532D]/15 bg-white px-4 py-2.5 shadow-xs">
              <div className="flex items-center gap-2 border-r border-[#14532D]/12 pr-3">
                <span className="h-2 w-2 rounded-full bg-primary" aria-hidden="true" />
                <span className="text-[11px] font-bold uppercase tracking-wider text-forest">
                  CII GreenCo Council
                </span>
              </div>
              <span className="font-mono text-xs font-bold text-primary">
                0{activeIdx + 1} / 0{items.length} Active Track
              </span>
            </div>
          </Reveal>
        </div>

        {/* Centerpiece: 12-Column Product-Level Split Bento Stage */}
        <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Left Rail Selector Column */}
          <div
            role="tablist"
            aria-label="Collective Action Programmes"
            className="flex flex-col justify-between gap-3 lg:col-span-5"
          >
            {items.map((item, idx) => {
              const isSelected = idx === activeIdx;
              const Icon = TRACK_ICONS[item.code] || Layers;

              return (
                <div
                  key={item.code}
                  onMouseEnter={() => {
                    lastBucketRef.current = idx;
                    setActiveIdx(idx);
                  }}
                  className={cn(
                    'group relative flex w-full items-center justify-between gap-2 overflow-hidden rounded-2xl border pr-4 transition-colors duration-fast',
                    isSelected
                      ? 'border-[#14532D] bg-[#14532D] text-white shadow-[0_18px_40px_-18px_rgba(20,83,45,0.45)]'
                      : 'border-[#14532D]/12 bg-white text-forest shadow-2xs hover:border-[#166534]/35 hover:bg-[#F7FBF8]'
                  )}
                >
                  {isSelected && (
                    <motion.div
                      layoutId="collective-active-rail"
                      transition={{ duration: MOTION_DURATION.base, ease: MOTION_EASE.out }}
                      className="pointer-events-none absolute inset-0 z-0 rounded-2xl bg-[#14532D]"
                      aria-hidden="true"
                    />
                  )}

                  <button
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => {
                      lastBucketRef.current = idx;
                      setActiveIdx(idx);
                    }}
                    onFocus={() => {
                      lastBucketRef.current = idx;
                      setActiveIdx(idx);
                    }}
                    className="relative z-10 flex flex-1 cursor-pointer items-center gap-3.5 px-5 py-3.5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary"
                  >
                    <div
                      className={cn(
                        'flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border transition-colors duration-fast',
                        isSelected
                          ? 'border-white/20 bg-white/15 text-[#DCFCE7]'
                          : 'border-[#14532D]/10 bg-[#E9F3EC] text-primary'
                      )}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>

                    <div>
                      <div className="flex items-center gap-2">
                        <span
                          className={cn(
                            'font-mono text-[10px] font-bold tracking-wider',
                            isSelected ? 'text-[#B8FAD6]' : 'text-primary'
                          )}
                        >
                          {item.code}
                        </span>
                        <span
                          className={cn(
                            'text-[11px] font-medium',
                            isSelected ? 'text-white/75' : 'text-foreground-secondary'
                          )}
                        >
                          {item.tag}
                        </span>
                      </div>
                      <h3
                        className={cn(
                          'mt-0.5 font-display text-base font-bold tracking-tight sm:text-lg',
                          isSelected ? 'text-white' : 'text-forest'
                        )}
                      >
                        {item.title}
                      </h3>
                    </div>
                  </button>

                  <Link
                    to={item.to}
                    aria-label={`Open ${item.title}`}
                    className={cn(
                      'relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-fast focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary',
                      isSelected
                        ? 'border-white/25 bg-white/15 text-white hover:bg-white hover:text-forest'
                        : 'border-[#14532D]/15 bg-[#F3F8F5] text-forest hover:border-primary hover:bg-[#14532D] hover:text-white'
                    )}
                  >
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              );
            })}
          </div>

          {/* Right Expanded Solid White Bento Spotlight Stage */}
          <div className="lg:col-span-7">
            <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-[2rem] border border-[#14532D]/15 bg-white p-6 shadow-[0_28px_72px_-24px_rgba(20,83,45,0.16)] sm:p-8">
              {/* Top solid progress track (no gradient) */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-[#DCFCE7]"
              >
                <div ref={progressBarRef} className="h-full w-full origin-left bg-[#166534]" />
              </div>

              <motion.div
                key={activeItem.code}
                initial={{ opacity: 0.25, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: MOTION_DURATION.fast, ease: MOTION_EASE.out }}
                className="flex h-full flex-col justify-between gap-5"
              >
                {/* Spotlight Top Header + Tag + Title + Editorial Copy */}
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="inline-flex items-center gap-2 rounded-full border border-[#14532D]/15 bg-[#E9F3EC] px-3.5 py-1 text-xs font-bold text-forest">
                      <ActiveIcon className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                      <span>{activeItem.tag}</span>
                    </div>
                    <span className="font-mono text-xs font-bold uppercase tracking-widest text-foreground-muted">
                      Initiative {activeItem.code}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-2xl font-bold tracking-tight text-forest sm:text-3xl">
                    {activeItem.title}
                  </h3>

                  <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-foreground-secondary sm:text-base">
                    {activeItem.summary}
                  </p>
                </div>

                {/* Interactive Tailored Data Visualization Block */}
                <TrackSchematic code={activeItem.code} />

                {/* Bottom Conversion Action & Track Stepper Bar */}
                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#14532D]/10 pt-5">
                  <Link
                    to={activeItem.to}
                    className="group inline-flex items-center gap-2.5 rounded-full bg-[#14532D] px-6 py-3 text-sm font-semibold text-white shadow-md transition-all duration-fast hover:-translate-y-0.5 hover:bg-[#166534] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    <span>{activeItem.ctaLabel}</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-fast group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      aria-label="Previous Collective Action Initiative"
                      onClick={() => stepTrack(-1)}
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-[#14532D]/15 bg-[#F3F8F5] text-forest transition-colors hover:border-primary hover:bg-[#14532D] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                    >
                      <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      aria-label="Next Collective Action Initiative"
                      onClick={() => stepTrack(1)}
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-[#14532D]/15 bg-[#F3F8F5] text-forest transition-colors hover:border-primary hover:bg-[#14532D] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                    >
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
