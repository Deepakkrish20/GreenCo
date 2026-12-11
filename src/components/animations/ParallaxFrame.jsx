import { useGsapParallax } from '@/hooks/useGsapParallax';
import { cn } from '@/utils/cn';

/**
 * Desktop-only subtle scrubbed parallax frame powered by GSAP ScrollTrigger.
 * Disabled automatically below 1024px and under prefers-reduced-motion.
 */
export function ParallaxFrame({ children, distancePercent = 10, className }) {
  const innerRef = useGsapParallax(distancePercent);

  return (
    <div className={cn('overflow-hidden', className)}>
      <div ref={innerRef} className="h-full w-full will-change-transform">
        {children}
      </div>
    </div>
  );
}
