import { motion } from 'motion/react';
import { PAGE_TRANSITION } from '@/constants/motion';
import { cn } from '@/utils/cn';

/**
 * Lightweight route transition wrapper built on Motion.
 */
export function PageTransition({ children, className }) {
  return (
    <motion.div
      initial={PAGE_TRANSITION.initial}
      animate={PAGE_TRANSITION.animate}
      exit={PAGE_TRANSITION.exit}
      transition={PAGE_TRANSITION.transition}
      className={cn(className)}
    >
      {children}
    </motion.div>
  );
}
