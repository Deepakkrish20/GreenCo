import { cn } from '@/utils/cn';

const SIZE_CLASSES = {
  sm: 'h-8 w-8 rounded-md',
  md: 'h-10 w-10 rounded-lg',
  lg: 'h-12 w-12 rounded-xl',
};

const VARIANT_CLASSES = {
  mint: 'bg-secondary text-forest border border-primary/15',
  forest: 'bg-forest text-forest-foreground',
  outline: 'bg-background text-primary border border-border',
  dark: 'bg-surface-dark-elevated text-brand-accent border border-surface-dark-border',
};

/**
 * Standardized icon container well for feature cards, KPIs, and steps.
 */
export function IconContainer({ size = 'md', variant = 'mint', className, children, ...props }) {
  return (
    <div
      className={cn(
        'inline-flex shrink-0 items-center justify-center',
        SIZE_CLASSES[size] || SIZE_CLASSES.md,
        VARIANT_CLASSES[variant] || VARIANT_CLASSES.mint,
        className
      )}
      aria-hidden="true"
      {...props}
    >
      {children}
    </div>
  );
}
