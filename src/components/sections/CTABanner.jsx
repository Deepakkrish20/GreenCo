import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/Button';
import { Eyebrow, Heading, Text } from '@/components/ui/Typography';
import { cn } from '@/utils/cn';

const BANNER_VARIANTS = {
  forest: 'bg-forest text-forest-foreground border-transparent',
  dark: 'bg-surface-dark text-surface-on-dark border-surface-dark-border',
  mint: 'bg-surface-mist text-foreground border-primary/20',
};

function BannerActionButton({ action, variant, className }) {
  if (!action) return null;

  const isLink = Boolean(action.href || action.to);

  return (
    <Button
      asChild={isLink}
      variant={variant}
      size="lg"
      className={className}
      onClick={action.onClick}
    >
      {action.href ? (
        <a href={action.href} target="_blank" rel="noopener noreferrer">
          {action.label}
        </a>
      ) : action.to ? (
        <Link to={action.to}>{action.label}</Link>
      ) : (
        action.label
      )}
    </Button>
  );
}

/**
 * Reusable call-to-action banner supporting internal routes, external links, and callbacks.
 */
export function CTABanner({
  eyebrow,
  title,
  description,
  variant = 'forest',
  primaryAction,
  secondaryAction,
  className,
}) {
  const isDarkSurface = variant === 'forest' || variant === 'dark';

  return (
    <div
      className={cn(
        'flex flex-col justify-between gap-6 rounded-2xl border p-8 md:flex-row md:items-center md:p-10',
        BANNER_VARIANTS[variant] || BANNER_VARIANTS.forest,
        className
      )}
    >
      <div className="max-w-2xl space-y-2">
        {eyebrow && <Eyebrow dark={isDarkSurface}>{eyebrow}</Eyebrow>}
        <Heading as="h2" variant="h3" className={cn(isDarkSurface && 'text-surface-on-dark')}>
          {title}
        </Heading>
        {description && (
          <Text
            variant="body"
            className={cn(
              isDarkSurface ? 'text-surface-on-dark-muted' : 'text-foreground-secondary'
            )}
          >
            {description}
          </Text>
        )}
      </div>

      <div className="flex shrink-0 flex-wrap items-center gap-3">
        <BannerActionButton action={primaryAction} variant={isDarkSurface ? 'accent' : 'default'} />
        <BannerActionButton
          action={secondaryAction}
          variant={isDarkSurface ? 'outline' : 'secondary'}
          className={cn(
            isDarkSurface &&
              'border-surface-dark-border bg-transparent text-surface-on-dark hover:bg-surface-dark-elevated hover:text-surface-on-dark'
          )}
        />
      </div>
    </div>
  );
}
