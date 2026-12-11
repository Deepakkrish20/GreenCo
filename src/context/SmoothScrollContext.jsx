import { useEffect, useMemo, useRef, useState } from 'react';
import Lenis from 'lenis';
import { env } from '@/config/env';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import { getGsap } from '@/utils/gsap';
import { SmoothScrollContext } from './scrollContext';

/**
 * Provides Lenis smooth wheel scrolling on desktop pointer devices,
 * synced with GSAP ScrollTrigger and disabled on touch devices or reduced motion.
 */
export function SmoothScrollProvider({ children }) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const lenisRef = useRef(null);
  const [isDesktopPointer, setIsDesktopPointer] = useState(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return false;
    }
    return window.matchMedia('(min-width: 1024px) and (pointer: fine)').matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return undefined;
    }
    const mq = window.matchMedia('(min-width: 1024px) and (pointer: fine)');
    const onChange = (event) => setIsDesktopPointer(event.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const isEnabled = env.enableSmoothScroll && !prefersReducedMotion && isDesktopPointer;

  useEffect(() => {
    if (!isEnabled || typeof window === 'undefined') {
      lenisRef.current = null;
      return undefined;
    }

    const { ScrollTrigger } = getGsap();
    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenisRef.current = lenis;
    lenis.on('scroll', ScrollTrigger.update);

    let animationFrameId = 0;
    const raf = (time) => {
      lenis.raf(time);
      animationFrameId = window.requestAnimationFrame(raf);
    };

    animationFrameId = window.requestAnimationFrame(raf);

    return () => {
      window.cancelAnimationFrame(animationFrameId);
      lenis.off('scroll', ScrollTrigger.update);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [isEnabled]);

  const value = useMemo(
    () => ({
      getLenis: () => lenisRef.current,
      isEnabled,
      scrollTo: (target, options) => {
        if (lenisRef.current) {
          lenisRef.current.scrollTo(target, options);
        } else if (typeof target === 'number') {
          window.scrollTo({ top: target, behavior: 'auto' });
        } else if (typeof target === 'string') {
          document.querySelector(target)?.scrollIntoView({ behavior: 'smooth' });
        }
      },
    }),
    [isEnabled]
  );

  return <SmoothScrollContext.Provider value={value}>{children}</SmoothScrollContext.Provider>;
}
