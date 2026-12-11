import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card';
import { IconContainer } from '@/components/ui/IconContainer';
import { TextLink } from '@/components/ui/TextLink';
import { cn } from '@/utils/cn';

/**
 * Reusable feature / rating parameter card.
 */
export function FeatureCard({ icon, title, description, to, href, actionLabel, dark = false }) {
  return (
    <Card variant={dark ? 'dark' : 'interactive'} className="flex h-full flex-col justify-between">
      <div>
        <CardHeader className="space-y-3">
          {icon && <IconContainer variant={dark ? 'dark' : 'mint'}>{icon}</IconContainer>}
          <CardTitle className={cn(dark && 'text-surface-on-dark')}>{title}</CardTitle>
        </CardHeader>
        <CardContent>
          <CardDescription className={cn(dark && 'text-surface-on-dark-muted')}>
            {description}
          </CardDescription>
        </CardContent>
      </div>

      {(to || href) && actionLabel && (
        <CardContent className="pt-0">
          <TextLink to={to} href={href} external={Boolean(href)} showArrow={!href}>
            {actionLabel}
          </TextLink>
        </CardContent>
      )}
    </Card>
  );
}

/**
 * Responsive grid wrapper for FeatureCard items.
 */
export function FeatureGrid({ items = [], columns = 3, dark = false, className }) {
  const colClass =
    columns === 2
      ? 'md:grid-cols-2'
      : columns === 4
        ? 'sm:grid-cols-2 lg:grid-cols-4'
        : 'md:grid-cols-2 lg:grid-cols-3';

  return (
    <div className={cn('grid gap-6', colClass, className)}>
      {items.map((item) => (
        <FeatureCard key={item.title} {...item} dark={dark} />
      ))}
    </div>
  );
}
