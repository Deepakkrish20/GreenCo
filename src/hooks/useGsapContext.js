import { useEffect, useRef } from 'react';
import { getGsap, shouldReduceMotion } from '@/utils/gsap';

/**
 * Runs a scoped GSAP animation inside gsap.context() with automatic cleanup and
 * reduced-motion protection.
 *
 * @param {(helpers: { gsap: any, ScrollTrigger: any }) => void} setupFn
 * @param {Array} [deps]
 * @returns {import('react').RefObject<HTMLElement>}
 */
export function useGsapContext(setupFn, deps = []) {
  const scopeRef = useRef(null);

  useEffect(() => {
    if (!scopeRef.current || typeof setupFn !== 'function' || shouldReduceMotion()) {
      return undefined;
    }

    const { gsap, ScrollTrigger } = getGsap();
    const ctx = gsap.context(() => {
      setupFn({ gsap, ScrollTrigger });
    }, scopeRef);

    return () => {
      ctx.revert();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return scopeRef;
}
