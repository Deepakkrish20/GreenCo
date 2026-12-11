import { useEffect, useRef } from 'react';
import { GSAP_MEDIA_QUERIES, getGsap, shouldReduceMotion } from '@/utils/gsap';

/**
 * Subtle desktop-only scrubbed parallax using transform (yPercent).
 * Automatically disabled below 1024px and under prefers-reduced-motion.
 */
export function useGsapParallax(distancePercent = 10) {
  const targetRef = useRef(null);

  useEffect(() => {
    const el = targetRef.current;
    if (!el || shouldReduceMotion()) {
      return undefined;
    }

    const { gsap } = getGsap();
    const mm = gsap.matchMedia();

    mm.add(GSAP_MEDIA_QUERIES.desktopMotion, () => {
      gsap.fromTo(
        el,
        { yPercent: -distancePercent / 2 },
        {
          yPercent: distancePercent / 2,
          ease: 'none',
          scrollTrigger: {
            trigger: el.parentElement || el,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.6,
          },
        }
      );
    });

    return () => {
      mm.revert();
    };
  }, [distancePercent]);

  return targetRef;
}
