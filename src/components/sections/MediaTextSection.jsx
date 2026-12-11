import { Eyebrow, Heading, Text } from '@/components/ui/Typography';
import { TextLink } from '@/components/ui/TextLink';
import { cn } from '@/utils/cn';

/**
 * Reusable split image + text section layout with responsive stacking and optional mineral scrim caption.
 */
export function MediaTextSection({
  eyebrow,
  title,
  description,
  action,
  media,
  mediaCaption,
  mediaPosition = 'right',
  className,
}) {
  return (
    <div className={cn('grid items-center gap-8 lg:grid-cols-12 lg:gap-12', className)}>
      <div className={cn('space-y-4 lg:col-span-6', mediaPosition === 'left' && 'lg:order-2')}>
        {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
        <Heading as="h2">{title}</Heading>
        {description && <Text variant="lead">{description}</Text>}
        {action && (
          <div className="pt-2">
            <TextLink to={action.to} href={action.href} external={action.external} showArrow>
              {action.label}
            </TextLink>
          </div>
        )}
      </div>

      <div
        className={cn(
          'relative overflow-hidden rounded-2xl border border-border bg-surface-natural lg:col-span-6',
          mediaPosition === 'left' && 'lg:order-1'
        )}
      >
        {media}
        {mediaCaption && (
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-surface-dark/90 via-surface-dark/55 to-transparent p-6 text-surface-on-dark">
            <p className="text-sm font-medium">{mediaCaption}</p>
          </div>
        )}
      </div>
    </div>
  );
}
