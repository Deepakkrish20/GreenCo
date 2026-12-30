import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { Container } from '@/components/layout/Container';
import { Section } from '@/components/layout/Section';
import { Reveal } from '@/components/animations/Reveal';
import { GoldBrushAccent } from '@/components/shared/GoldBrushAccent';
import { MOTION_DURATION, MOTION_EASE } from '@/constants/motion';
import { ROUTES } from '@/constants/routes';
import { RATING_FRAMEWORK_DATA } from '@/data/home';
import { cn } from '@/utils/cn';

const TOTAL_POINTS = 1000;
const ORBIT_CIRCUMFERENCE = 2 * Math.PI * 86;

/**
 * Elevated Heritage-Forest & Warm-Ivory 1,000-point GreenCo Rating Framework:
 * Features an interactive Orbital Evaluation Dial paired with a 3x3 hover-reveal
 * lattice where circular iris transitions unveil parameter evaluation criteria.
 */
export function RatingFrameworkSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [hoveredIdx, setHoveredIdx] = useState(null);
  const [focusedIdxState, setFocusedIdxState] = useState(null);

  const dialIdx = hoveredIdx !== null ? hoveredIdx : activeIdx;
  const activeParam = RATING_FRAMEWORK_DATA.parameters[dialIdx];
  const sharePercent = ((activeParam.points / TOTAL_POINTS) * 100).toFixed(1);
  const dashLength = (activeParam.points / TOTAL_POINTS) * ORBIT_CIRCUMFERENCE;

  return (
    <Section
      id="rating-framework"
      spacing="lg"
      className="relative overflow-hidden bg-[#182920] text-[#F6F4EC]"
    >
      <GoldBrushAccent variant="cornerTopLeft" tone="dark" />
      <GoldBrushAccent variant="cornerBottomRight" tone="dark" />

      {/* Soft warm champagne architectural vignette (no neon cyber glow) */}
      <div
        className="pointer-events-none absolute -right-48 -top-48 h-[32rem] w-[32rem] rounded-full bg-[#C6A464]/10 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-48 -left-48 h-[32rem] w-[32rem] rounded-full bg-[#84A38D]/10 blur-3xl"
        aria-hidden="true"
      />

      <Container size="wide" className="relative z-10">
        {/* Top Editorial Header Row */}
        <div className="flex flex-col justify-between gap-8 border-b border-white/10 pb-10 lg:flex-row lg:items-end">
          <Reveal className="max-w-2xl space-y-3">
            <span className="inline-block text-xs font-semibold uppercase tracking-[0.16em] text-[#D3B67A]">
              {RATING_FRAMEWORK_DATA.eyebrow}
            </span>
            <h2 className="font-display text-3xl font-semibold leading-tight tracking-tight text-[#FAF8F2] sm:text-4xl lg:text-[2.65rem]">
              {RATING_FRAMEWORK_DATA.title}
            </h2>
            <p className="text-sm leading-relaxed text-[#C7D3C9] sm:text-base">
              {RATING_FRAMEWORK_DATA.description}
            </p>
          </Reveal>

          <Reveal delay={0.08} className="flex flex-wrap items-center gap-3">
            <Link
              to={ROUTES.SOLUTIONS}
              className="group inline-flex items-center gap-2 rounded-full bg-[#F6F4EC] px-6 py-3 text-sm font-semibold text-[#143A24] shadow-md transition-all duration-fast hover:-translate-y-0.5 hover:bg-[#E8E4D5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D3B67A]"
            >
              <span>Explore Advisory & Solutions</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-fast group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
            <Link
              to={`${ROUTES.RATING}#process`}
              className="inline-flex items-center rounded-full border border-white/20 bg-white/5 px-5 py-3 text-sm font-medium text-[#FAF8F2] transition-colors duration-fast hover:border-[#D3B67A]/60 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D3B67A]"
            >
              View 1,000-Pt Rating Process
            </Link>
          </Reveal>
        </div>

        {/* Interactive Orbital Dial + Hover-Reveal 3x3 Parameter Gallery */}
        <div className="mt-12 grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left: Static-Luxury Orbital 1,000-Pt Dial & Recognition Levels */}
          <Reveal className="flex flex-col items-center space-y-8 lg:col-span-5 lg:items-start">
            <div className="relative flex w-full max-w-md flex-col items-center rounded-[2rem] border border-white/10 bg-[#1E3328]/90 p-7 shadow-[0_28px_70px_-24px_rgba(0,0,0,0.5)] sm:p-9">
              {/* Interactive Rotating Evaluation Ring */}
              <div className="relative flex h-52 w-52 items-center justify-center">
                <svg viewBox="0 0 200 200" className="h-full w-full -rotate-90">
                  <circle
                    cx="100"
                    cy="100"
                    r="86"
                    fill="none"
                    stroke="rgba(246, 244, 236, 0.1)"
                    strokeWidth="6"
                  />
                  <circle
                    cx="100"
                    cy="100"
                    r="72"
                    fill="none"
                    stroke="rgba(211, 182, 122, 0.16)"
                    strokeWidth="1"
                    strokeDasharray="4 6"
                  />
                  <motion.circle
                    cx="100"
                    cy="100"
                    r="86"
                    fill="none"
                    stroke="#D3B67A"
                    strokeWidth="7"
                    strokeLinecap="round"
                    initial={false}
                    animate={{
                      strokeDasharray: `${dashLength} ${ORBIT_CIRCUMFERENCE}`,
                    }}
                    transition={{ duration: 0.55, ease: MOTION_EASE.standard }}
                  />
                </svg>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeParam.name}
                    initial={{ opacity: 0, scale: 0.92 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 1.04 }}
                    transition={{ duration: 0.25, ease: MOTION_EASE.standard }}
                    className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center"
                  >
                    <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#D3B67A]">
                      {sharePercent}% Weightage
                    </span>
                    <span className="mt-1 font-display text-4xl font-semibold tracking-tight tabular-nums text-[#FAF8F2]">
                      {activeParam.points}
                    </span>
                    <span className="text-xs font-medium text-[#B8C7BA]">of 1,000 Points</span>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Active Parameter Readout */}
              <div className="mt-5 w-full border-t border-white/10 pt-5 text-center">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeParam.name}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: MOTION_DURATION.fast, ease: MOTION_EASE.standard }}
                  >
                    <h3 className="font-display text-lg font-semibold text-[#FAF8F2]">
                      {activeParam.name}
                    </h3>
                    <p className="mt-2 min-h-[3.25rem] text-xs leading-relaxed text-[#C7D3C9] sm:text-sm">
                      {activeParam.focus}
                    </p>
                  </motion.div>
                </AnimatePresence>

                <div className="mt-5 grid grid-cols-2 gap-3 border-t border-white/10 pt-4 text-left text-xs">
                  <div>
                    <span className="block text-[10px] uppercase tracking-wider text-[#9FB2A2]">
                      Rating Validity
                    </span>
                    <span className="mt-0.5 block font-semibold text-[#FAF8F2]">
                      3 Years from Award
                    </span>
                  </div>
                  <div>
                    <span className="block text-[10px] uppercase tracking-wider text-[#9FB2A2]">
                      Cycle Completion
                    </span>
                    <span className="mt-0.5 block font-semibold text-[#FAF8F2]">
                      6 Months Timeline
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Quiet-Luxury Recognition Levels Strip */}
            <div className="w-full max-w-md space-y-2.5">
              <span className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#9FB2A2]">
                Recognition Levels
              </span>
              <div className="flex flex-wrap gap-2">
                {RATING_FRAMEWORK_DATA.levels.map((level) => (
                  <span
                    key={level.tier}
                    title={level.note}
                    className="rounded-full border border-[#D3B67A]/30 bg-[#21372B] px-3.5 py-1 text-xs font-medium text-[#EFE7D4]"
                  >
                    {level.tier}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Right: 3x3 Architectural Hover-Reveal Parameter Lattice */}
          <div className="lg:col-span-7">
            <Reveal delay={0.08}>
              <div className="mb-4 flex items-center justify-between text-xs text-[#B8C7BA]">
                <span>Hover or select any parameter tile to reveal evaluation criteria</span>
                <span className="font-mono font-semibold text-[#D3B67A]">9 Areas • 1,000 pts</span>
              </div>

              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 md:grid-cols-3">
                {RATING_FRAMEWORK_DATA.parameters.map((param, idx) => {
                  const isRevealed = hoveredIdx === idx || focusedIdxState === idx;
                  const numLabel = String(idx + 1).padStart(2, '0');
                  const weight = Math.round((param.points / TOTAL_POINTS) * 1000) / 10;

                  return (
                    <button
                      key={param.name}
                      type="button"
                      onMouseEnter={() => {
                        setHoveredIdx(idx);
                        setActiveIdx(idx);
                      }}
                      onMouseLeave={() => setHoveredIdx(null)}
                      onFocus={() => {
                        setFocusedIdxState(idx);
                        setActiveIdx(idx);
                      }}
                      onBlur={() => setFocusedIdxState(null)}
                      onClick={() => {
                        setActiveIdx(idx);
                        setFocusedIdxState((prev) => (prev === idx ? null : idx));
                      }}
                      aria-pressed={activeIdx === idx}
                      className={cn(
                        'group relative flex h-44 flex-col justify-between overflow-hidden rounded-[1.5rem] border p-5 text-left transition-all duration-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D3B67A]',
                        isRevealed
                          ? 'border-[#D3B67A]/60 shadow-[0_20px_45px_-18px_rgba(0,0,0,0.45)]'
                          : 'border-white/10 bg-[#21362A]'
                      )}
                    >
                      {/* Resting Layer (Fades & Zooms Slightly Out When Hovered/Active) */}
                      <div
                        className={cn(
                          'relative z-10 flex h-full flex-col justify-between transition-all duration-500 ease-out',
                          isRevealed
                            ? 'scale-95 opacity-0'
                            : 'scale-100 opacity-100 group-hover:scale-95 group-hover:opacity-0'
                        )}
                      >
                        <div className="flex items-center justify-between">
                          <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 font-mono text-[11px] font-semibold text-[#D3B67A]">
                            {numLabel}
                          </span>
                          <span className="font-display text-sm font-semibold tabular-nums text-[#E5E0CE]">
                            {param.points} pts
                          </span>
                        </div>

                        <div>
                          <span className="block font-display text-base font-semibold leading-snug text-[#FAF8F2]">
                            {param.name}
                          </span>
                          <span className="mt-1 block text-[11px] text-[#9FB2A2]">
                            Hover to inspect scope
                          </span>
                        </div>
                      </div>

                      {/* Warm Ivory Circular-Iris Reveal Layer (Blooms In on Hover/Select) */}
                      <div
                        style={{
                          clipPath: isRevealed
                            ? 'circle(150% at 15% 15%)'
                            : 'circle(0% at 15% 15%)',
                          transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
                        }}
                        className="absolute inset-0 z-20 flex flex-col justify-between bg-[#F6F4EC] p-5 text-[#143A24] transition-all duration-500"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="rounded-full bg-[#143A24] px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#F6F4EC]">
                            {param.points} pts • {weight}%
                          </span>
                          <span className="font-mono text-[11px] font-bold text-[#8A6D35]">
                            {numLabel}
                          </span>
                        </div>

                        <div
                          className={cn(
                            'transition-all duration-500 delay-75',
                            isRevealed ? 'scale-100 opacity-100' : 'scale-90 opacity-0'
                          )}
                        >
                          <span className="block font-display text-sm font-bold leading-snug text-[#143A24]">
                            {param.name}
                          </span>
                          <p className="mt-1.5 line-clamp-3 text-xs leading-relaxed text-[#3B5242]">
                            {param.focus}
                          </p>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </Reveal>
          </div>
        </div>
      </Container>
    </Section>
  );
}
