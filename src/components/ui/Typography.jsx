import { cn } from '@/utils/cn';

const HEADING_VARIANTS = {
  hero: 'text-4xl sm:text-5xl font-extrabold tracking-tight leading-tight',
  h1: 'text-3xl sm:text-4xl font-bold tracking-tight',
  h2: 'text-2xl sm:text-3xl font-semibold tracking-tight',
  h3: 'text-xl sm:text-2xl font-semibold',
  h4: 'text-lg font-semibold',
};

const TEXT_VARIANTS = {
  lead: 'text-base sm:text-lg text-foreground-secondary leading-relaxed',
  body: 'text-base text-foreground-secondary leading-relaxed',
  muted: 'text-sm text-muted-foreground leading-normal',
  caption: 'text-xs text-muted-foreground uppercase tracking-wider font-semibold',
};

/**
 * Semantic heading component mapped to Module 01 Manrope display typography tokens.
 */
export function Heading({ as = 'h2', variant, className, children, ...props }) {
  const Component = as;
  const variantClass = HEADING_VARIANTS[variant || as] || HEADING_VARIANTS.h2;

  return (
    <Component className={cn('font-display text-foreground', variantClass, className)} {...props}>
      {children}
    </Component>
  );
}

/**
 * Semantic body copy component mapped to Module 01 Inter typography tokens.
 */
export function Text({
  as = 'p',
  variant = 'body',
  tabular = false,
  className,
  children,
  ...props
}) {
  const Component = as;
  const variantClass = TEXT_VARIANTS[variant] || TEXT_VARIANTS.body;

  return (
    <Component className={cn(variantClass, tabular && 'tabular-nums', className)} {...props}>
      {children}
    </Component>
  );
}

/**
 * Section eyebrow kicker label.
 */
export function Eyebrow({ as = 'p', dark = false, className, children, ...props }) {
  const Component = as;
  return (
    <Component
      className={cn(
        'text-xs font-semibold uppercase tracking-[0.08em]',
        dark ? 'text-brand-accent' : 'text-primary',
        className
      )}
      {...props}
    >
      {children}
    </Component>
  );
}
