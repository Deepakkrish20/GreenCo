import { Loader2 } from 'lucide-react';
import { cn } from '@/utils/cn';

/**
 * Accessible inline or centered loading indicator.
 */
export function LoadingState({ label = 'Loading...', className }) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={cn('flex items-center justify-center gap-2 py-8 text-muted-foreground', className)}
    >
      <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
      <span className="text-sm font-medium">{label}</span>
    </div>
  );
}
