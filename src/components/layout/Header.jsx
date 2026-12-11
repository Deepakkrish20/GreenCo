import { useEffect, useState } from 'react';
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

      <Container size="wide" className="flex h-[72px] items-center justify-between gap-4">
        <Link
          to={ROUTES.HOME}
          onClick={closeMenu}
          aria-label="CII GreenCo Rating System Home"
          className={cn(
            'inline-flex shrink-0 items-center gap-2.5 rounded-full transition-all duration-fast focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
            isTransparentHeroHeader ? 'bg-white/95 px-3 py-1 shadow-sm' : 'py-1'
          )}
        >
          <img
            src="/logos/cii-logo.png"
            alt="Confederation of Indian Industry"
            width={112}
            height={35}
            className="h-6 w-auto object-contain sm:h-7"
          />
          <span className="h-5 w-px bg-border-strong" aria-hidden="true" />
          <img
            src="/logos/greenco-logo.png"
            alt="GreenCo"
            width={34}
            height={34}
            className="h-7 w-7 object-contain sm:h-8 sm:w-8"
          />
        </Link>

        <nav aria-label="Primary Navigation" className="hidden items-center gap-0.5 lg:flex">
          {PRIMARY_NAV_ITEMS.map((item) =>
            item.children ? (
              <NavDropdown key={item.path} item={item} dark={isTransparentHeroHeader} />
            ) : (
              <NavItem
                key={item.path}
                to={item.path}
                label={item.label}
                dark={isTransparentHeroHeader}
                end={item.path === ROUTES.HOME}
              />
            )
          )}
        </nav>

        <div className="flex items-center gap-2">
          {isTransparentHeroHeader ? (
            <a
              href={EXTERNAL_PORTALS.PORTAL_LOGIN}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-1.5 rounded-full border border-white/25 bg-black/30 px-4 py-2 text-xs font-medium text-white backdrop-blur-md transition-all duration-fast hover:border-white/50 hover:bg-black/45 lg:inline-flex"
            >
              Portal Login
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          ) : (
            <Button asChild size="sm" className="hidden rounded-full lg:inline-flex">
              <a href={EXTERNAL_PORTALS.PORTAL_LOGIN} target="_blank" rel="noopener noreferrer">
                Portal Login
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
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
