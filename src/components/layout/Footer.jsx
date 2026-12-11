import { Link } from 'react-router-dom';
import { ArrowUp, ExternalLink, Mail, Phone } from 'lucide-react';
import { Container } from '@/components/layout/Container';
import { WaveHoverLayer } from '@/components/shared/WaveHoverLayer';
import { EXTERNAL_PORTALS, PRIMARY_NAV_ITEMS } from '@/constants/navigation';
import { ROUTES } from '@/constants/routes';
import { siteConfig } from '@/config/site';
import { useSmoothScroll } from '@/hooks/useSmoothScroll';

/**
 * Complete institutional footer preserving GreenCo navigation, official portals,
 * verified CII-Sohrabji Godrej GBC key contacts, and social links.
 */
export function Footer() {
  const currentYear = new Date().getFullYear();
  const { isEnabled, scrollTo } = useSmoothScroll();

  const scrollToTop = () => {
    if (isEnabled) {
      scrollTo(0, { duration: 0.65 });
    } else if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <footer className="border-t border-surface-dark-border bg-[#0B1710] pb-10 pt-16 text-surface-on-dark">
      <Container size="wide" className="space-y-12">
        {/* Top Row: Brand Crest + Navigation + Portals */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-5">
            <Link
              to={ROUTES.HOME}
              aria-label="CII GreenCo Rating System Home"
              className="inline-flex items-center gap-2.5 rounded-full bg-white/95 px-3.5 py-1.5 shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent"
            >
              <img
                src="/logos/cii-logo.png"
                alt="Confederation of Indian Industry"
                width={112}
                height={35}
                className="h-6 w-auto object-contain"
              />
              <span className="h-5 w-px bg-border-strong" aria-hidden="true" />
              <img
                src="/logos/greenco-logo.png"
                alt="GreenCo"
                width={32}
                height={32}
                className="h-7 w-7 object-contain"
              />
            </Link>

            <div className="space-y-2">
              <p className="font-display text-lg font-bold tracking-tight text-white">
                {siteConfig.fullName}
              </p>
              <p className="max-w-md text-sm leading-relaxed text-surface-on-dark-muted">
                An initiative of CII — Sohrabji Godrej Green Business Centre supporting industrial
                resource efficiency, environmental stewardship, and net-zero transitions since 2011.
              </p>
            </div>

            {/* Verified Official Social Channels */}
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              {siteConfig.socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-surface-dark-border bg-surface-dark-elevated px-3.5 py-1.5 text-xs font-medium text-surface-on-dark-muted transition-colors duration-fast hover:border-brand-accent/50 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent"
                >
                  <span>{social.label}</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          <nav aria-label="Footer Navigation" className="space-y-3 lg:col-span-3">
            <p className="text-xs font-semibold uppercase tracking-widest text-brand-accent">
              Navigation
            </p>
            <ul className="space-y-2.5">
              {PRIMARY_NAV_ITEMS.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className="text-sm text-surface-on-dark-muted transition-colors duration-fast hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="space-y-3 lg:col-span-4">
            <p className="text-xs font-semibold uppercase tracking-widest text-brand-accent">
              Official Portals & Summits
            </p>
            <ul className="space-y-2.5">
              <li>
                <a
                  href={EXTERNAL_PORTALS.PORTAL_LOGIN}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm text-surface-on-dark-muted transition-colors duration-fast hover:text-white"
                >
                  GreenCo Assessment Portal
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={EXTERNAL_PORTALS.ELEARNING}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm text-surface-on-dark-muted transition-colors duration-fast hover:text-white"
                >
                  GreenCo E-Learning
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={EXTERNAL_PORTALS.ENV_AWARD}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm text-surface-on-dark-muted transition-colors duration-fast hover:text-white"
                >
                  Environmental Best Practices Award
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href="https://greenco.in/grncosummit/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm text-surface-on-dark-muted transition-colors duration-fast hover:text-white"
                >
                  CII GreenCo Summit 2026
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Middle Row: Verified CII-Sohrabji Godrej GBC Key Contacts */}
        <div className="border-t border-surface-dark-border pt-10">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs font-semibold uppercase tracking-widest text-brand-accent">
              For Queries — CII-Sohrabji Godrej Green Business Centre
            </p>
            <Link
              to={ROUTES.CONTACT}
              className="text-xs font-semibold text-white/85 underline decoration-brand-accent/50 underline-offset-4 transition-colors hover:text-brand-accent"
            >
              Visit Contact Desk
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {siteConfig.contacts.map((person) => (
              <div
                key={person.email}
                className="group wave-hover-card relative overflow-hidden rounded-2xl border border-surface-dark-border bg-surface-dark-elevated p-4 transition-colors hover:border-brand-accent/35"
              >
                <WaveHoverLayer tone="dark" />
                <span className="block text-[11px] font-semibold uppercase tracking-wider text-brand-accent">
                  {person.area}
                </span>
                <p className="mt-1.5 font-display text-sm font-bold text-white">{person.name}</p>
                <p className="text-xs text-surface-on-dark-muted">{person.role}</p>

                <div className="mt-3 space-y-1.5 border-t border-surface-dark-border pt-3 text-xs">
                  <a
                    href={`mailto:${person.email}`}
                    className="flex items-center gap-2 text-surface-on-dark-muted transition-colors hover:text-white"
                  >
                    <Mail className="h-3.5 w-3.5 shrink-0 text-brand-accent" aria-hidden="true" />
                    <span className="truncate">{person.email}</span>
                  </a>
                  <a
                    href={`tel:${person.phone.replace(/[^+\d]/g, '')}`}
                    className="flex items-center gap-2 text-surface-on-dark-muted transition-colors hover:text-white"
                  >
                    <Phone className="h-3.5 w-3.5 shrink-0 text-brand-accent" aria-hidden="true" />
                    <span>{person.phone}</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Copyright & Back to Top Bar */}
        <div className="flex flex-col gap-3 border-t border-surface-dark-border pt-6 text-xs text-surface-on-dark-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {currentYear} {siteConfig.organization}. All rights reserved.
          </p>

          <div className="flex items-center justify-between gap-6 sm:justify-end">
            <span>{siteConfig.address}</span>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Scroll back to top"
              className="inline-flex items-center gap-1.5 rounded-full border border-surface-dark-border bg-surface-dark-elevated px-3 py-1 text-xs font-medium text-white transition-colors hover:border-brand-accent/50 hover:text-brand-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent"
            >
              <span>Top</span>
              <ArrowUp className="h-3 w-3" aria-hidden="true" />
            </button>
          </div>
        </div>
      </Container>
    </footer>
  );
}
