import { describe, expect, it } from 'vitest';
import gsap from 'gsap';
import { motion } from 'motion/react';
import Lenis from 'lenis';
import { cn } from '@/utils/cn';
import { getGsap } from '@/utils/gsap';

describe('Core Dependencies & Utilities', () => {
  it('imports GSAP, Motion, and Lenis cleanly', () => {
    expect(gsap).toBeDefined();
    expect(typeof gsap.to).toBe('function');
    expect(motion).toBeDefined();
    expect(Lenis).toBeDefined();
    expect(typeof Lenis).toBe('function');
  });

  it('registers GSAP plugins via getGsap helper', () => {
    const helpers = getGsap();
    expect(helpers.gsap).toBeDefined();
    expect(helpers.ScrollTrigger).toBeDefined();
  });

  it('merges Tailwind classes properly using cn utility', () => {
    expect(cn('px-4 py-2', 'px-6')).toBe('py-2 px-6');
  });
});
