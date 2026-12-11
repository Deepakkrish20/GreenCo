import { useEffect, useRef, useState } from 'react';
import { GSAP_MEDIA_QUERIES, getGsap, shouldReduceMotion } from '@/utils/gsap';

/**
 * Scroll-triggered numeric counter powered by GSAP ScrollTrigger.
 * Immediately displays the final target value under prefers-reduced-motion.
 */
export function useCountUp(targetValue, { duration = 1.1, decimals = 0 } = {}) {
  const elementRef = useRef(null);
  const numericTarget = Number(targetValue);
  const isValidNumber = Number.isFinite(numericTarget);
  const [displayValue, setDisplayValue] = useState(() =>
    isValidNumber ? numericTarget : targetValue
  );

  useEffect(() => {
    const el = elementRef.current;
    if (!el || !isValidNumber || shouldReduceMotion()) {
      return undefined;
    }

    const { gsap } = getGsap();
    const mm = gsap.matchMedia();

    mm.add(GSAP_MEDIA_QUERIES.anyMotion, () => {
      const counter = { val: 0 };
      gsap.to(counter, {
        val: numericTarget,
        duration,
        ease: 'power2.out',
        onUpdate: () => {
          const formatted =
            decimals > 0 ? Number(counter.val.toFixed(decimals)) : Math.round(counter.val);
          setDisplayValue(formatted);
        },
        scrollTrigger: {
          trigger: el,
          start: 'top 90%',
          once: true,
        },
      });
    });

    return () => {
      mm.revert();
    };
  }, [numericTarget, isValidNumber, duration, decimals]);

  return { elementRef, displayValue };
}
