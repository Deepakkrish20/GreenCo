import { NavLink } from 'react-router-dom';
import { cn } from '@/utils/cn';

/**
 * Accessible navigation link adapting to transparent botanical dark or crisp light header surfaces.
 */
export function NavItem({
  to,
  label,
  end = false,
  dark = false,
  onClick,
  onMouseEnter,
  className,
}) {
  return (
    <NavLink
      to={to}
      end={end}
      onClick={onClick}
      onMouseEnter={onMouseEnter}
      className={({ isActive }) =>
        cn(
          'inline-flex items-center whitespace-nowrap rounded-full px-1.5 py-1.5 text-[9.5px] font-medium tracking-tight transition-colors duration-fast ease-standard focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring xl:px-2 xl:text-[10.5px]',
          dark
            ? isActive
              ? 'bg-white/15 text-white'
              : 'text-white/80 hover:bg-white/10 hover:text-white'
            : isActive
              ? 'bg-secondary font-semibold text-forest'
              : 'text-foreground-secondary hover:bg-surface-mist hover:text-forest',
          className
        )
      }
    >
      {label}
    </NavLink>
  );
}
