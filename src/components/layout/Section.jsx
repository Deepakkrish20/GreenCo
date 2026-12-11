import { cn } from '@/utils/cn';

const SECTION_SPACING = {
  none: 'py-0',
  sm: 'py-section-sm',
  default: 'py-section',
  lg: 'py-section-lg',
};

const SECTION_SURFACES = {
  white: 'bg-background text-foreground',
  natural: 'bg-surface-natural text-foreground',
  mist: 'bg-surface-mist text-foreground',
  dark: 'bg-surface-dark text-surface-on-dark',
};

/**
 * Semantic page section wrapper with standardized spacing and light/dark surfaces.
 */
export function Section({
  as = 'section',
  spacing = 'default',
  surface = 'white',
  className,
  children,
  ...props
}) {
  const Component = as;
  const spacingClass = SECTION_SPACING[spacing] || SECTION_SPACING.default;
  const surfaceClass = SECTION_SURFACES[surface] || SECTION_SURFACES.white;

  return (
    <Component className={cn(surfaceClass, spacingClass, className)} {...props}>
      {children}
    </Component>
  );
}
