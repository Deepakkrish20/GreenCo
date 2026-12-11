import { motion } from 'motion/react';
import { MOTION_DURATION, MOTION_EASE, MOTION_VIEWPORT } from '@/constants/motion';
import { cn } from '@/utils/cn';

const DIRECTION_OFFSETS = {
  up: { x: 0, y: 20 },
  down: { x: 0, y: -20 },
  left: { x: 24, y: 0 },
  right: { x: -24, y: 0 },
  none: { x: 0, y: 0 },
};

/**
 * Reusable viewport-triggered Motion reveal using transform & opacity only.
 */
export function Reveal({
  children,
  direction = 'up',
  delay = 0,
  duration = MOTION_DURATION.reveal,
  className,
}) {
  const offset = DIRECTION_OFFSETS[direction] || DIRECTION_OFFSETS.up;

  return (
    <motion.div
      initial={{ opacity: 0, x: offset.x, y: offset.y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={MOTION_VIEWPORT}
      transition={{ duration, delay, ease: MOTION_EASE.standard }}
      className={cn(className)}
    >
      {children}
    </motion.div>
  );
}
