import { useEffect, useId, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronDown, ExternalLink } from 'lucide-react';
import { DROPDOWN_TRANSITION } from '@/constants/motion';
import { cn } from '@/utils/cn';

/**
 * Accessible desktop dropdown supporting light and rich botanical dark header surfaces.
 */
export function NavDropdown({ item, dark = false }) {
  const { pathname } = useLocation();
  const [openAtPath, setOpenAtPath] = useState(null);
  const hoverOpenedRef = useRef(false);
  const closeTimerRef = useRef(null);
  const containerRef = useRef(null);
  const menuId = useId();

  const isOpen = openAtPath === pathname;
  const isRouteActive = pathname === item.path;

  const clearCloseTimer = () => {
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const openMenu = (viaHover = false) => {
    clearCloseTimer();
    hoverOpenedRef.current = viaHover;
    setOpenAtPath(pathname);
  };

  const closeMenu = () => {
    clearCloseTimer();
    hoverOpenedRef.current = false;
    setOpenAtPath(null);
  };

  const scheduleHoverClose = () => {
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
    if (isOpen && hoverOpenedRef.current) {
      hoverOpenedRef.current = false;
      return;
    }
    if (isOpen) {
      closeMenu();
    } else {
      openMenu(false);
    }
  };

  useEffect(() => {
    if (!isOpen) return undefined;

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
  }, [isOpen]);

  return (
    <div
      ref={containerRef}
      className="relative"
      onMouseEnter={() => {
        clearCloseTimer();
        if (!isOpen) openMenu(true);
      }}
      onMouseLeave={() => {
        if (hoverOpenedRef.current) scheduleHoverClose();
      }}
    >
      <button
        type="button"
        aria-expanded={isOpen}
        aria-haspopup="menu"
        aria-controls={menuId}
        onClick={handleToggleClick}
        className={cn(
          'inline-flex items-center gap-1 rounded-full px-3.5 py-1.5 text-[13.5px] font-medium transition-colors duration-fast ease-standard focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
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
            'h-3.5 w-3.5 transition-transform duration-fast ease-standard',
            isOpen && 'rotate-180'
          )}
          aria-hidden="true"
        />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            id={menuId}
            role="menu"
            data-lenis-prevent
            aria-label={`${item.label} submenu`}
            initial={DROPDOWN_TRANSITION.initial}
            animate={DROPDOWN_TRANSITION.animate}
            exit={DROPDOWN_TRANSITION.exit}
            transition={DROPDOWN_TRANSITION.transition}
            className="absolute left-0 top-full z-50 w-72 pt-2"
          >
            <div
              className={cn(
                'max-h-[75vh] overflow-y-auto rounded-2xl border p-2 shadow-2xl',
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
      </AnimatePresence>
    </div>
  );
}
