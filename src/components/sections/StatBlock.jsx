import { WaveHoverLayer } from '@/components/shared/WaveHoverLayer';
import { cn } from '@/utils/cn';

/**
 * Single tabular KPI statistic cell.
 */
export function StatBlock({ value, label, helper, dark = false, className }) {
  return (
    <div
      className={cn(
        'group wave-hover-card relative flex flex-col justify-between gap-1.5 overflow-hidden rounded-xl border p-6',
        dark
          ? 'border-surface-dark-border bg-surface-dark-elevated text-surface-on-dark'
          : 'border-border bg-card text-foreground',
        className
      )}
    >
      <WaveHoverLayer tone={dark ? 'dark' : 'light'} />
      <div
        className={cn(
          'font-display text-3xl font-extrabold tracking-tight tabular-nums sm:text-4xl',
          dark ? 'text-brand-accent' : 'text-forest'
        )}
      >
        {value}
      </div>
      <div
        className={cn('text-sm font-semibold', dark ? 'text-surface-on-dark' : 'text-foreground')}
      >
        {label}
      </div>
      {helper && (
        <div
          className={cn('text-xs', dark ? 'text-surface-on-dark-muted' : 'text-muted-foreground')}
        >
          {helper}
        </div>
      )}
    </div>
  );
}

/**
 * Responsive grid of StatBlock KPI items.
 */
export function StatsGrid({ items = [], dark = false, columns = 4, className }) {
  const colClass =
    columns === 3
      ? 'sm:grid-cols-3'
      : columns === 2
        ? 'sm:grid-cols-2'
        : 'sm:grid-cols-2 lg:grid-cols-4';

  return (
    <div className={cn('grid gap-4', colClass, className)}>
      {items.map((item) => (
        <StatBlock
          key={item.label}
          value={item.value}
          label={item.label}
          helper={item.helper}
          dark={dark}
        />
      ))}
    </div>
  );
}
