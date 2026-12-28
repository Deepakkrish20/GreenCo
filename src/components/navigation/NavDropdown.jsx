import { useEffect, useId, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'motion/react';
import { ChevronDown, ExternalLink } from 'lucide-react';
import { DROPDOWN_TRANSITION } from '@/constants/motion';
import { cn } from '@/utils/cn';

/**
 * Accessible desktop dropdown supporting light and rich botanical dark header surfaces.
 * When controlled by Header, only one dropdown can remain open at a time with instant switching.
 */
export function NavDropdown({
  item,
  dark = false,
  isControlled = false,
  isOpen: controlledOpen = false,
  openedByHover: controlledOpenedByHover = false,
  onOpenRequest,
  onCloseRequest,
}) {
  const { pathname } = useLocation();
  const [openAtPath, setOpenAtPath] = useState(null);
  const hoverOpenedRef = useRef(false);
  const closeTimerRef = useRef(null);
  const containerRef = useRef(null);
  const menuId = useId();

  const isOpen = isControlled ? controlledOpen : openAtPath === pathname;
  const isRouteActive = pathname === item.path;

  const clearCloseTimer = () => {
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const openMenu = (viaHover = false) => {
    if (isControlled) {
      onOpenRequest?.(viaHover);
      return;
    }
    clearCloseTimer();
    hoverOpenedRef.current = viaHover;
    setOpenAtPath(pathname);
  };

  const closeMenu = () => {
    if (isControlled) {
      onCloseRequest?.();
      return;
    }
    clearCloseTimer();
    hoverOpenedRef.current = false;
    setOpenAtPath(null);
  };

  const scheduleHoverClose = () => {
    if (isControlled) return;
    clearCloseTimer();
    closeTimerRef.current = window.setTimeout(() => {
      if (hoverOpenedRef.current) {
        hoverOpenedRef.current = false;
        setOpenAtPath(null);
      }
    }, 110);
  };

  useEffect(() => () => clearCloseTimer(), []);

  const handleToggleClick = () => {
    const currentlyOpenedByHover = isControlled
      ? controlledOpenedByHover
      : hoverOpenedRef.current;

    if (isOpen && currentlyOpenedByHover) {
      if (isControlled) {
        onOpenRequest?.(false);
      } else {
        hoverOpenedRef.current = false;
      }
      return;
    }
    if (isOpen) {
      closeMenu();
    } else {
      openMenu(false);
    }
  };

  useEffect(() => {
    if (isControlled || !isOpen) return undefined;

    const handlePointerDown = (event) => {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        if (closeTimerRef.current) {
          window.clearTimeout(closeTimerRef.current);
          closeTimerRef.current = null;
        }
        hoverOpenedRef.current = false;
        setOpenAtPath(null);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        if (closeTimerRef.current) {
          window.clearTimeout(closeTimerRef.current);
          closeTimerRef.current = null;
        }
        hoverOpenedRef.current = false;
        setOpenAtPath(null);
      }
    };

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isControlled, isOpen]);

  return (
    <div
      ref={containerRef}
      className="relative"
      onMouseEnter={() => {
        clearCloseTimer();
        if (isControlled) {
          // Immediately claim active dropdown so any previously hovered sibling closes at once.
          if (!isOpen) onOpenRequest?.(true);
        } else if (!isOpen) {
          openMenu(true);
        }
      }}
      onMouseLeave={() => {
        if (!isControlled && hoverOpenedRef.current) scheduleHoverClose();
      }}
    >
      <button
        type="button"
        aria-expanded={isOpen}
        aria-haspopup="menu"
        aria-controls={menuId}
        onClick={handleToggleClick}
        className={cn(
          'inline-flex items-center gap-0.5 whitespace-nowrap rounded-full px-1.5 py-1.5 text-[9.5px] font-medium tracking-tight transition-colors duration-fast ease-standard focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring xl:px-2 xl:text-[10.5px]',
          dark
            ? isRouteActive || isOpen
              ? 'bg-white/15 text-white'
              : 'text-white/80 hover:bg-white/10 hover:text-white'
            : isRouteActive || isOpen
              ? 'bg-secondary font-semibold text-forest'
              : 'text-foreground-secondary hover:bg-surface-mist hover:text-forest'
        )}
      >
        <span>{item.label}</span>
        <ChevronDown
          className={cn(
            'h-3 w-3 transition-transform duration-fast ease-standard',
            isOpen && 'rotate-180'
          )}
          aria-hidden="true"
        />
      </button>

      {isOpen && (
        <motion.div
          id={menuId}
          role="menu"
          data-lenis-prevent
          aria-label={`${item.label} submenu`}
          initial={DROPDOWN_TRANSITION.initial}
          animate={DROPDOWN_TRANSITION.animate}
          transition={DROPDOWN_TRANSITION.transition}
          className={cn(
            'absolute top-full z-50 w-72 pt-2',
            item.alignRight ? 'right-0' : 'left-0'
          )}
        >
          <div
            className={cn(
              'max-h-[75vh] overflow-y-auto overscroll-contain rounded-2xl border p-2 shadow-2xl',
                dark
                  ? 'border-white/15 bg-[#101C14]/95 text-white backdrop-blur-xl'
                  : 'border-border bg-card text-foreground'
              )}
            >
              {item.description && (
                <p
                  className={cn(
                    'border-b px-3 py-2 text-xs',
                    dark ? 'border-white/10 text-white/60' : 'border-border text-muted-foreground'
                  )}
                >
                  {item.description}
                </p>
              )}
              <div className="mt-1 flex flex-col gap-0.5">
                {item.children.map((child) =>
                  child.external ? (
                    <a
                      key={child.label}
                      href={child.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      role="menuitem"
                      onClick={closeMenu}
                      className={cn(
                        'flex items-center justify-between rounded-xl px-3 py-2 text-sm font-medium transition-colors duration-fast',
                        dark
                          ? 'text-white/90 hover:bg-white/10 hover:text-white'
                          : 'text-foreground hover:bg-surface-mist hover:text-forest'
                      )}
                    >
                      <span>{child.label}</span>
                      <ExternalLink
                        className={cn(
                          'h-3.5 w-3.5',
                          dark ? 'text-white/50' : 'text-muted-foreground'
                        )}
                        aria-hidden="true"
                      />
                    </a>
                  ) : (
                    <Link
                      key={child.label}
                      to={child.path}
                      role="menuitem"
                      onClick={closeMenu}
                      className={cn(
                        'rounded-xl px-3 py-2 text-sm font-medium transition-colors duration-fast',
                        dark
                          ? 'text-white/90 hover:bg-white/10 hover:text-white'
                          : 'text-foreground hover:bg-surface-mist hover:text-forest'
                      )}
                    >
                      {child.label}
                    </Link>
                  )
                )}
              </div>
          </div>
        </motion.div>
      )}
    </div>
  );
}
