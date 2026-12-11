import { useContext } from 'react';
import { SmoothScrollContext } from '@/context/scrollContext';

/**
 * Accesses the Lenis instance and scrollTo helper.
 */
export function useSmoothScroll() {
  return useContext(SmoothScrollContext);
}
