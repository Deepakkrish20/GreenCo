import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { cn } from '@/utils/cn';

/**
 * Reusable inline or standalone action link supporting internal routes and external portals.
 */
export function TextLink({
  to,
  href,
  children,
  showArrow = false,
  external = false,
  className,
  ...props
}) {
  const baseClass = cn(
    'group inline-flex items-center gap-1.5 text-sm font-semibold text-primary underline-offset-4 transition-colors duration-fast ease-standard hover:text-primary-hover hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-sm',
    className
  );

  const icon = external ? (
    <ExternalLink
      className="h-3.5 w-3.5 shrink-0 transition-transform duration-fast ease-standard group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
      aria-hidden="true"
    />
  ) : showArrow ? (
    <ArrowRight
      className="h-4 w-4 shrink-0 transition-transform duration-fast ease-standard group-hover:translate-x-1"
      aria-hidden="true"
    />
  ) : null;

  if (external || href) {
    return (
      <a
        href={href || to}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
        className={baseClass}
        {...props}
      >
        <span>{children}</span>
        {icon}
      </a>
    );
  }

  return (
    <Link to={to || '/'} className={baseClass} {...props}>
      <span>{children}</span>
      {icon}
    </Link>
  );
}
