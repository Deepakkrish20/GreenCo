import { Badge } from '@/components/ui/Badge';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/Card';
import { TextLink } from '@/components/ui/TextLink';

/**
 * Reusable certification / rated company card supporting tier badges and structured metadata.
 */
export function CertificationCard({
  tierLabel,
  tierVariant = 'mint',
  title,
  subtitle,
  description,
  meta = [],
  action,
}) {
  return (
    <Card variant="interactive" className="flex h-full flex-col justify-between">
      <div>
        <CardHeader className="space-y-2.5">
          {tierLabel && (
            <Badge variant={tierVariant} className="w-fit">
              {tierLabel}
            </Badge>
          )}
          <CardTitle>{title}</CardTitle>
          {subtitle && <p className="text-xs font-medium text-muted-foreground">{subtitle}</p>}
        </CardHeader>
        <CardContent className="space-y-4">
          {description && <CardDescription>{description}</CardDescription>}
          {meta.length > 0 && (
            <dl className="grid grid-cols-2 gap-3 border-t border-border pt-3 text-xs">
              {meta.map((entry) => (
                <div key={entry.label}>
                  <dt className="text-muted-foreground">{entry.label}</dt>
                  <dd className="font-semibold text-foreground tabular-nums">{entry.value}</dd>
                </div>
              ))}
            </dl>
          )}
        </CardContent>
      </div>

      {action && (
        <CardFooter>
          <TextLink to={action.to} href={action.href} external={action.external} showArrow>
            {action.label}
          </TextLink>
        </CardFooter>
      )}
    </Card>
  );
}
