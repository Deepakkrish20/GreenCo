import { cva } from 'class-variance-authority';

export const badgeVariants = cva(
  'inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold leading-snug transition-colors duration-fast ease-standard',
  {
    variants: {
      variant: {
        brand: 'border-transparent bg-forest text-forest-foreground',
        mint: 'border-primary/20 bg-secondary text-forest',
        neutral: 'border-border bg-surface-natural text-foreground-secondary',
        outline: 'border-border-strong bg-transparent text-foreground',
        dark: 'border-surface-dark-border bg-surface-dark-elevated text-brand-accent',
        platinum: 'border-slate-400 bg-slate-100 text-slate-800',
        gold: 'border-amber-600 bg-amber-100 text-amber-900',
        silver: 'border-slate-300 bg-slate-50 text-slate-700',
        bronze: 'border-orange-600 bg-orange-100 text-orange-900',
      },
    },
    defaultVariants: {
      variant: 'mint',
    },
  }
);
