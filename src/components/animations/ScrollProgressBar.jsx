import { useEffect, useRef } from 'react';
import { GSAP_MEDIA_QUERIES, getGsap, shouldReduceMotion } from '@/utils/gsap';

/**
 * Minimal GPU-composited reading progress bar driven by GSAP ScrollTrigger.
 */
export function ScrollProgressBar() {
  const barRef = useRef(null);

  useEffect(() => {
    const bar = barRef.current;
    if (!bar || shouldReduceMotion()) {
      return undefined;
    }

    const { gsap } = getGsap();
    const mm = gsap.matchMedia();

    mm.add(GSAP_MEDIA_QUERIES.anyMotion, () => {
      gsap.fromTo(
        bar,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: document.documentElement,
            start: 'top top',
            end: 'bottom bottom',
            scrub: true,
          },
        }
      );
    });

    return () => {
      mm.revert();
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-50 h-0.5 bg-transparent"
    >
      <div ref={barRef} className="h-full w-full origin-left scale-x-0 bg-brand-accent" />
    </div>
  );
}
