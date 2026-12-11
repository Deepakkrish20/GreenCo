import { AlertTriangle } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Heading, Text } from '@/components/ui/Typography';
import { cn } from '@/utils/cn';

/**
 * Accessible error state display with optional retry action.
 */
export function ErrorState({
  title = 'Something went wrong',
  message = 'An unexpected error occurred while rendering this section.',
  onRetry,
  className,
}) {
  return (
    <div
      role="alert"
      className={cn(
        'flex flex-col items-center justify-center gap-4 rounded-lg border border-destructive/30 bg-destructive/5 p-8 text-center',
        className
      )}
    >
      <AlertTriangle className="h-8 w-8 text-destructive" aria-hidden="true" />
      <div className="space-y-1">
        <Heading as="h2" variant="h4">
          {title}
        </Heading>
        <Text variant="muted">{message}</Text>
      </div>
      {onRetry && (
        <Button variant="outline" size="sm" onClick={onRetry}>
          Try again
        </Button>
      )}
    </div>
  );
}
