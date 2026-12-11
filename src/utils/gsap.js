import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

let isRegistered = false;

/**
 * Registers GSAP ScrollTrigger once in browser environments.
 * @returns {{ gsap: typeof gsap, ScrollTrigger: typeof ScrollTrigger }}
 */
export function getGsap() {
  if (typeof window !== 'undefined' && !isRegistered) {
    gsap.registerPlugin(ScrollTrigger);
    isRegistered = true;
  }

  return { gsap, ScrollTrigger };
}

/**
 * Checks whether reduced motion is preferred before running imperative animations.
 * @returns {boolean}
 */
export function shouldReduceMotion() {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false;
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Responsive breakpoint conditions for gsap.matchMedia().
 */
export const GSAP_MEDIA_QUERIES = {
  desktopMotion: '(min-width: 1024px) and (prefers-reduced-motion: no-preference)',
  anyMotion: '(prefers-reduced-motion: no-preference)',
};
