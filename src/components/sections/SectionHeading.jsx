import { Eyebrow, Heading, Text } from '@/components/ui/Typography';
import { cn } from '@/utils/cn';

/**
 * Reusable section header block supporting eyebrow kicker, heading, lead text, and dark surfaces.
 */
export function SectionHeading({
  eyebrow,
  title,
  description,
  as = 'h2',
  align = 'left',
  dark = false,
  className,
}) {
  return (
    <div
      className={cn('space-y-3', align === 'center' && 'mx-auto max-w-2xl text-center', className)}
    >
      {eyebrow && <Eyebrow dark={dark}>{eyebrow}</Eyebrow>}
      <Heading as={as} className={cn(dark && 'text-surface-on-dark')}>
        {title}
      </Heading>
      {description && (
        <Text
          variant="lead"
          className={cn(align === 'left' && 'max-w-2xl', dark && 'text-surface-on-dark-muted')}
        >
          {description}
        </Text>
      )}
    </div>
  );
}
