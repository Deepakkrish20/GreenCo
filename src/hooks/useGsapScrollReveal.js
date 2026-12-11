import { useEffect, useRef } from 'react';
import { GSAP_MEDIA_QUERIES, getGsap, shouldReduceMotion } from '@/utils/gsap';

/**
 * GSAP ScrollTrigger hook for coordinated entrance timelines with automatic cleanup.
 * Targets child elements matching `selector` inside the returned ref.
 */
export function useGsapScrollReveal({
  selector = '[data-gsap-reveal]',
  y = 24,
  duration = 0.55,
  stagger = 0.08,
  start = 'top 85%',
} = {}) {
  const containerRef = useRef(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || shouldReduceMotion()) {
      return undefined;
    }

    const { gsap } = getGsap();
    const mm = gsap.matchMedia();

    mm.add(GSAP_MEDIA_QUERIES.anyMotion, () => {
      const targets = el.querySelectorAll(selector);
      if (!targets.length) return;

      gsap.from(targets, {
        y,
        opacity: 0,
        duration,
        stagger,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: el,
          start,
          once: true,
        },
      });
    });

    return () => {
      mm.revert();
    };
  }, [selector, y, duration, stagger, start]);

  return containerRef;
}
