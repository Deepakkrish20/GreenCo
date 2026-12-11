import { cn } from '@/utils/cn';

/**
 * Reusable organic green wave overlay that rises from the bottom edge across
 * 40% of a card's height (`h-[40%]`) when hovered or focused within.
 * Parent element should include `group wave-hover-card relative overflow-hidden`.
 */
export function WaveHoverLayer({ tone = 'light', className }) {
  const isDark = tone === 'dark';

  return (
    <div
      data-wave-layer
      aria-hidden="true"
      className={cn(
        'pointer-events-none absolute inset-x-0 bottom-0 z-0 h-[40%] translate-y-full opacity-0 transition-all duration-500 ease-out group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100',
        className
      )}
    >
      <svg
        viewBox="0 0 1200 140"
        preserveAspectRatio="none"
        className="h-full w-[114%] -translate-x-[3%] transition-transform duration-700 ease-out group-hover:translate-x-0"
      >
        {/* Back gentle emerald crest */}
        <path
          d="M0,26 C220,4 480,58 760,20 C960,-2 1100,34 1200,14 L1200,140 L0,140 Z"
          fill={isDark ? '#22C55E' : '#16A34A'}
          fillOpacity={isDark ? '0.22' : '0.2'}
        />
        {/* Primary 40% spreading botanical green wave */}
        <path
          d="M0,34 C280,68 560,10 860,42 C1040,60 1130,24 1200,34 L1200,140 L0,140 Z"
          fill={isDark ? '#22C55E' : '#22C55E'}
          fillOpacity={isDark ? '0.32' : '0.3'}
        />
        {/* Delicate front botanical highlight */}
        <path
          d="M0,34 C280,68 560,10 860,42 C1040,60 1130,24 1200,34"
          fill="none"
          stroke={isDark ? '#4ADE80' : '#15803D'}
          strokeOpacity={isDark ? '0.5' : '0.38'}
          strokeWidth="2"
        />
      </svg>
    </div>
  );
}
