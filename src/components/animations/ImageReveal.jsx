import { motion } from 'motion/react';
import { MOTION_DURATION, MOTION_EASE, MOTION_VIEWPORT } from '@/constants/motion';
import { cn } from '@/utils/cn';

/**
 * Smooth scale-and-fade viewport reveal for photography & media containers without CLS.
 */
export function ImageReveal({ children, className }) {
  return (
    <div className={cn('overflow-hidden', className)}>
      <motion.div
        initial={{ opacity: 0, scale: 1.04 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={MOTION_VIEWPORT}
        transition={{ duration: MOTION_DURATION.slow, ease: MOTION_EASE.standard }}
      >
        {children}
      </motion.div>
    </div>
  );
}
