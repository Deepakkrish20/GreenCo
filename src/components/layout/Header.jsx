import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ExternalLink, Menu, X } from 'lucide-react';
import { Container } from '@/components/layout/Container';
import { NavItem } from '@/components/navigation/NavItem';
import { NavDropdown } from '@/components/navigation/NavDropdown';
import { MobileMenu } from '@/components/navigation/MobileMenu';
import { Button } from '@/components/ui/Button';
import { EXTERNAL_PORTALS, PRIMARY_NAV_ITEMS } from '@/constants/navigation';
import { ROUTES } from '@/constants/routes';
import { cn } from '@/utils/cn';

/**
 * Shared header that floats cleanly over the full-bleed Hero video at y=0
 * and transitions smoothly into a crisp light frosted sticky bar once scrolled
 * into the EcoVadis-style light showcase stage.
 */
export function Header() {
  const { pathname } = useLocation();
  const isHomeHero = pathname === ROUTES.HOME;
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const navRef = useRef(null);
  const dropdownTimerRef = useRef(null);

  const clearDropdownTimer = useCallback(() => {
    if (dropdownTimerRef.current) {
      window.clearTimeout(dropdownTimerRef.current);
      dropdownTimerRef.current = null;
    }
  }, []);

  const openDropdown = useCallback(
    (label, viaHover = false) => {
      clearDropdownTimer();
      setActiveDropdown({ label, pathname, viaHover });
    },
    [clearDropdownTimer, pathname]
  );

  const closeDropdown = useCallback(() => {
    clearDropdownTimer();
    setActiveDropdown(null);
  }, [clearDropdownTimer]);

  const scheduleHoverClose = useCallback(() => {
    clearDropdownTimer();
    dropdownTimerRef.current = window.setTimeout(() => {
      setActiveDropdown((prev) => (prev?.viaHover ? null : prev));
    }, 110);
  }, [clearDropdownTimer]);

  const openDropdownLabel = activeDropdown?.pathname === pathname ? activeDropdown.label : null;
  const openedByHover =
    activeDropdown?.pathname === pathname ? Boolean(activeDropdown.viaHover) : false;

  useEffect(() => () => clearDropdownTimer(), [clearDropdownTimer]);

  useEffect(() => {
    if (!openDropdownLabel) return undefined;

    const handlePointerDown = (event) => {
      if (navRef.current && !navRef.current.contains(event.target)) {
        closeDropdown();
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        closeDropdown();
      }
    };

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [openDropdownLabel, closeDropdown]);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;

    const onScroll = () => {
      const scrolled = window.scrollY > 48;
      setIsScrolled((prev) => (prev === scrolled ? prev : scrolled));
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const closeMenu = () => setMobileMenuOpen(false);
  const isTransparentHeroHeader = isHomeHero && !isScrolled;

  return (
    <header
      data-header-mode={isTransparentHeroHeader ? 'hero-overlay' : 'solid-light'}
      className={cn(
        'z-40 transition-all duration-base ease-standard',
        isHomeHero
          ? 'fixed inset-x-0 top-0'
          : 'sticky top-0 border-b border-border bg-white/95 backdrop-blur-md',
        isHomeHero &&
          (isScrolled
            ? 'border-b border-border bg-white/95 shadow-sm backdrop-blur-md'
            : 'bg-gradient-to-b from-black/50 via-black/20 to-transparent py-1'),
        !isHomeHero && isScrolled && 'shadow-sm'
      )}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
      >
        Skip to main content
      </a>

      <Container size="wide" className="flex h-[72px] items-center justify-between gap-2 lg:px-4">
        <Link
          to={ROUTES.HOME}
          onClick={closeMenu}
          aria-label="CII GreenCo Rating System Home"
          className={cn(
            'inline-flex shrink-0 items-center gap-1.5 rounded-full transition-all duration-fast focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
            isTransparentHeroHeader ? 'bg-white/95 px-2 py-1 shadow-sm' : 'py-1'
          )}
        >
          <img
            src="/logos/cii-logo.png"
            alt="Confederation of Indian Industry"
            width={112}
            height={35}
            className="h-5 w-auto object-contain"
          />
          <span className="h-4 w-px bg-border-strong" aria-hidden="true" />
          <img
            src="/logos/greenco-logo.png"
            alt="GreenCo"
            width={34}
            height={34}
            className="h-6 w-6 object-contain"
          />
        </Link>

        <nav
          ref={navRef}
          aria-label="Primary Navigation"
          className="hidden items-center gap-0 lg:flex"
          onMouseEnter={clearDropdownTimer}
          onMouseLeave={scheduleHoverClose}
        >
          {PRIMARY_NAV_ITEMS.map((item) =>
            item.children ? (
              <NavDropdown
                key={item.path}
                item={item}
                dark={isTransparentHeroHeader}
                isControlled
                isOpen={openDropdownLabel === item.label}
                openedByHover={openDropdownLabel === item.label && openedByHover}
                onOpenRequest={(viaHover) => openDropdown(item.label, viaHover)}
                onCloseRequest={closeDropdown}
              />
            ) : (
              <NavItem
                key={item.path}
                to={item.path}
                label={item.label}
                dark={isTransparentHeroHeader}
                onMouseEnter={closeDropdown}
                onClick={closeDropdown}
                end={item.path === ROUTES.HOME}
              />
            )
          )}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          {isTransparentHeroHeader ? (
            <a
              href={EXTERNAL_PORTALS.PORTAL_LOGIN}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden shrink-0 items-center gap-1 whitespace-nowrap rounded-full border border-white/25 bg-black/30 px-3 py-1.5 text-[11px] font-medium text-white backdrop-blur-md transition-all duration-fast hover:border-white/50 hover:bg-black/45 lg:inline-flex"
            >
              Portal Login
              <ExternalLink className="h-3 w-3" aria-hidden="true" />
            </a>
          ) : (
            <Button
              asChild
              size="sm"
              className="hidden shrink-0 whitespace-nowrap rounded-full px-3 text-[11px] lg:inline-flex"
            >
              <a href={EXTERNAL_PORTALS.PORTAL_LOGIN} target="_blank" rel="noopener noreferrer">
                Portal Login
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
            </Button>
          )}

          <Button
            variant="ghost"
            size="icon"
            className={cn(
              'lg:hidden',
              isTransparentHeroHeader &&
                'rounded-full text-white hover:bg-white/15 hover:text-white'
            )}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </Button>
        </div>
      </Container>

      <MobileMenu isOpen={mobileMenuOpen} dark={isTransparentHeroHeader} onClose={closeMenu} />
    </header>
  );
}
