import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronDown, ExternalLink } from 'lucide-react';
import { Container } from '@/components/layout/Container';
import { NavItem } from '@/components/navigation/NavItem';
import { Button } from '@/components/ui/Button';
import { DRAWER_TRANSITION } from '@/constants/motion';
import { EXTERNAL_PORTALS, PRIMARY_NAV_ITEMS } from '@/constants/navigation';
import { ROUTES } from '@/constants/routes';
import { cn } from '@/utils/cn';

/**
 * Responsive mobile navigation drawer with smooth Motion transitions.
 */
export function MobileMenu({ isOpen, dark = false, onClose }) {
  const [expandedLabel, setExpandedLabel] = useState(null);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.nav
          id="mobile-navigation"
          aria-label="Mobile Navigation"
          initial={DRAWER_TRANSITION.initial}
          animate={DRAWER_TRANSITION.animate}
          exit={DRAWER_TRANSITION.exit}
          transition={DRAWER_TRANSITION.transition}
          className={cn(
            'border-t py-4 shadow-xl lg:hidden',
            dark
              ? 'border-white/15 bg-[#0F1B13]/95 text-white backdrop-blur-xl'
              : 'border-border bg-background text-foreground'
          )}
        >
          <Container className="flex flex-col gap-1">
            {PRIMARY_NAV_ITEMS.map((item) => {
              if (!item.children) {
                return (
                  <NavItem
                    key={item.path}
                    to={item.path}
                    label={item.label}
                    dark={dark}
                    end={item.path === ROUTES.HOME}
                    onClick={onClose}
                    className="w-full justify-start rounded-lg"
                  />
                );
              }

              const isExpanded = expandedLabel === item.label;

              return (
                <div key={item.path} className="flex flex-col">
                  <button
                    type="button"
                    aria-expanded={isExpanded}
                    onClick={() => setExpandedLabel(isExpanded ? null : item.label)}
                    className={cn(
                      'flex w-full items-center justify-between rounded-lg px-3.5 py-2 text-sm font-medium transition-colors',
                      dark
                        ? 'text-white/85 hover:bg-white/10 hover:text-white'
                        : 'text-foreground-secondary hover:bg-surface-mist hover:text-forest'
                    )}
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={cn(
                        'h-4 w-4 transition-transform duration-fast',
                        isExpanded && 'rotate-180'
                      )}
                      aria-hidden="true"
                    />
                  </button>

                  {isExpanded && (
                    <div
                      className={cn(
                        'ml-3 flex flex-col gap-1 border-l py-1 pl-3',
                        dark ? 'border-white/15' : 'border-border'
                      )}
                    >
                      {item.children.map((child) =>
                        child.external ? (
                          <a
                            key={child.label}
                            href={child.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={onClose}
                            className={cn(
                              'flex items-center justify-between rounded-md px-3 py-1.5 text-sm',
                              dark
                                ? 'text-white/75 hover:bg-white/10 hover:text-white'
                                : 'text-foreground-secondary hover:bg-surface-mist hover:text-forest'
                            )}
                          >
                            <span>{child.label}</span>
                            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                        ) : (
                          <Link
                            key={child.label}
                            to={child.path}
                            onClick={onClose}
                            className={cn(
                              'rounded-md px-3 py-1.5 text-sm',
                              dark
                                ? 'text-white/75 hover:bg-white/10 hover:text-white'
                                : 'text-foreground-secondary hover:bg-surface-mist hover:text-forest'
                            )}
                          >
                            {child.label}
                          </Link>
                        )
                      )}
                    </div>
                  )}
                </div>
              );
            })}

            <div className={cn('mt-3 border-t pt-3', dark ? 'border-white/15' : 'border-border')}>
              <Button
                asChild
                variant={dark ? 'outline' : 'default'}
                className={cn(
                  'w-full rounded-full',
                  dark && 'border-white/25 bg-white/10 text-white hover:bg-white/20'
                )}
              >
                <a href={EXTERNAL_PORTALS.PORTAL_LOGIN} target="_blank" rel="noopener noreferrer">
                  Portal Login
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              </Button>
            </div>
          </Container>
        </motion.nav>
      )}
    </AnimatePresence>
  );
}
