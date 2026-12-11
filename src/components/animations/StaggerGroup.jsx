import { motion } from 'motion/react';
import { MOTION_VIEWPORT, STAGGER_CONTAINER, STAGGER_ITEM } from '@/constants/motion';
import { cn } from '@/utils/cn';

/**
 * Coordinates staggered viewport entrance animations across child StaggerItem elements.
 */
export function StaggerGroup({ children, stagger = 0.07, className }) {
  return (
    <motion.div
      variants={STAGGER_CONTAINER}
      custom={stagger}
      initial="hidden"
      whileInView="visible"
      viewport={MOTION_VIEWPORT}
      className={cn(className)}
    >
      {children}
    </motion.div>
  );
}

/**
 * Individual staggered item paired with StaggerGroup.
 */
export function StaggerItem({ children, className }) {
  return (
    <motion.div variants={STAGGER_ITEM} className={cn(className)}>
      {children}
    </motion.div>
  );
}
