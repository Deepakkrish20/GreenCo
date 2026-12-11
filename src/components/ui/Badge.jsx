import { forwardRef } from 'react';
import { cn } from '@/utils/cn';
import { badgeVariants } from './badgeVariants';

/**
 * Semantic pill badge for status labels, categories, and GreenCo certification tiers.
 */
export const Badge = forwardRef(function Badge({ className, variant, ...props }, ref) {
  return <span ref={ref} className={cn(badgeVariants({ variant }), className)} {...props} />;
});
