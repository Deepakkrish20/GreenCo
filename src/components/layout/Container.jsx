import { cn } from '@/utils/cn';

const CONTAINER_SIZES = {
  narrow: 'max-w-narrow',
  default: 'max-w-default',
  wide: 'max-w-wide',
};

/**
 * Centered responsive layout container governed by design system width tokens.
 */
export function Container({ as = 'div', size = 'default', className, children, ...props }) {
  const Component = as;
  const sizeClass = CONTAINER_SIZES[size] || CONTAINER_SIZES.default;

  return (
    <Component
      className={cn('mx-auto w-full px-4 md:px-6 lg:px-8', sizeClass, className)}
      {...props}
    >
      {children}
    </Component>
  );
}
