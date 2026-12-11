import { MotionConfig } from 'motion/react';

/**
 * Configures global Motion reduced-motion behavior based on user preferences.
 */
export function MotionProvider({ children }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
