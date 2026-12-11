import { forwardRef } from 'react';
import { WaveHoverLayer } from '@/components/shared/WaveHoverLayer';
import { cn } from '@/utils/cn';

const CARD_VARIANTS = {
  default: 'border-border bg-card text-card-foreground shadow-xs',
  elevated: 'border-border bg-card text-card-foreground shadow-md',
  natural: 'border-border bg-surface-natural text-foreground',
  mint: 'border-primary/20 bg-surface-mist text-foreground',
  dark: 'border-surface-dark-border bg-surface-dark-elevated text-surface-on-dark',
  interactive:
    'border-border bg-card text-card-foreground shadow-xs transition-all duration-base ease-standard hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md',
};

export const Card = forwardRef(function Card(
  { variant = 'default', className, children, ...props },
  ref
) {
  return (
    <div
      ref={ref}
      className={cn(
        'group wave-hover-card relative overflow-hidden rounded-xl border',
        CARD_VARIANTS[variant] || CARD_VARIANTS.default,
        className
      )}
      {...props}
    >
      <WaveHoverLayer tone={variant === 'dark' ? 'dark' : 'light'} />
      {children}
    </div>
  );
});

export const CardHeader = forwardRef(function CardHeader({ className, ...props }, ref) {
  return <div ref={ref} className={cn('flex flex-col space-y-1.5 p-6', className)} {...props} />;
});

export const CardTitle = forwardRef(function CardTitle({ className, ...props }, ref) {
  return (
    <h3
      ref={ref}
      className={cn('font-display text-xl font-semibold leading-snug tracking-tight', className)}
      {...props}
    />
  );
});

export const CardDescription = forwardRef(function CardDescription({ className, ...props }, ref) {
  return (
    <p
      className={cn('text-sm leading-relaxed text-foreground-secondary', className)}
      ref={ref}
      {...props}
    />
  );
});

export const CardContent = forwardRef(function CardContent({ className, ...props }, ref) {
  return <div ref={ref} className={cn('p-6 pt-0', className)} {...props} />;
});

export const CardFooter = forwardRef(function CardFooter({ className, ...props }, ref) {
  return <div ref={ref} className={cn('flex items-center p-6 pt-0', className)} {...props} />;
});
