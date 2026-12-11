import { Link } from 'react-router-dom';
import { ArrowUp, ExternalLink, Mail, Phone } from 'lucide-react';
import { Container } from '@/components/layout/Container';
import { WaveHoverLayer } from '@/components/shared/WaveHoverLayer';
import { EXTERNAL_PORTALS, PRIMARY_NAV_ITEMS } from '@/constants/navigation';
import { ROUTES } from '@/constants/routes';
import { siteConfig } from '@/config/site';
import { useSmoothScroll } from '@/hooks/useSmoothScroll';

const PORTAL_LINKS = [
  { label: 'GreenCo Assessment Portal', href: EXTERNAL_PORTALS.PORTAL_LOGIN },
  { label: 'GreenCo E-Learning', href: EXTERNAL_PORTALS.ELEARNING },
  { label: 'Environmental Best Practices Award', href: EXTERNAL_PORTALS.ENV_AWARD },
  { label: 'CII GreenCo Summit 2026', href: EXTERNAL_PORTALS.GREENCO_SUMMIT },
];

/**
 * Complete institutional footer featuring an atmospheric forest-green curved-wave backdrop,
 * frosted glass query tray containing 4 department contact cards, and scroll-to-top control.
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
    <footer className="relative overflow-hidden border-t border-white/10 bg-gradient-to-br from-[#163022] via-[#1B3A28] to-[#0E2016] pb-10 pt-16 text-white">
      {/* Atmospheric Layered Silk Wave Background */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-24 -top-24 h-96 w-96 rounded-full bg-[#2B5E40]/35 blur-3xl" />
        <div className="absolute right-0 top-10 h-80 w-96 rounded-full bg-[#245338]/30 blur-3xl" />
        <svg
          viewBox="0 0 1440 540"
          preserveAspectRatio="none"
          className="h-full w-full opacity-90"
        >
          <path
            d="M0,110 C280,220 620,-20 1040,120 C1240,186 1360,90 1440,55 L1440,540 L0,540 Z"
            fill="#142C1F"
            fillOpacity="0.45"
          />
          <path
            d="M0,330 C320,170 760,440 1160,250 C1300,185 1390,210 1440,245 L1440,540 L0,540 Z"
            fill="#1D422C"
            fillOpacity="0.38"
          />
          <path
            d="M0,455 C420,365 860,515 1440,395 L1440,540 L0,540 Z"
            fill="#0B1911"
            fillOpacity="0.6"
          />
        </svg>
      </div>

      <Container size="wide" className="relative z-10 space-y-12">
        {/* Top Row: Brand Crest + Navigation + Official Portals */}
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

            <div className="space-y-2.5">
              <p className="font-display text-lg font-bold tracking-tight text-white">
                {siteConfig.fullName}
              </p>
              <p className="max-w-md text-sm leading-relaxed text-white/75">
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
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/25 px-3.5 py-1.5 text-xs font-medium text-white/80 backdrop-blur-md transition-all duration-fast hover:border-[#4ADE80]/50 hover:bg-black/40 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent"
                >
                  <span>{social.label}</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          <nav aria-label="Footer Navigation" className="space-y-4 lg:col-span-3">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#4ADE80]">
              Navigation
            </p>
            <ul className="space-y-2.5">
              {PRIMARY_NAV_ITEMS.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className="text-sm text-white/75 transition-colors duration-fast hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="space-y-4 lg:col-span-4">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#4ADE80]">
              Official Portals & Summits
            </p>
            <ul className="space-y-2.5">
              {PORTAL_LINKS.map((portal) => (
                <li key={portal.href}>
                  <a
                    href={portal.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm text-white/75 transition-colors duration-fast hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent"
                  >
                    <span>{portal.label}</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Middle Row: Frosted Translucent Glass Tray for Verified Key Contacts */}
        <div className="rounded-[1.75rem] border border-white/15 bg-[#12261A]/55 p-6 shadow-[0_28px_60px_-20px_rgba(0,0,0,0.55)] backdrop-blur-xl sm:p-7">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#4ADE80]">
              For Queries — CII-Sohrabji Godrej Green Business Centre
            </p>
            <Link
              to={ROUTES.CONTACT}
              className="text-xs font-medium text-white/80 transition-colors hover:text-[#4ADE80] hover:underline hover:underline-offset-4"
            >
              Visit Contact Desk
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {siteConfig.contacts.map((person) => (
              <div
                key={person.email}
                className="group wave-hover-card relative overflow-hidden rounded-2xl border border-white/10 bg-[#0D1E14]/65 p-5 backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-[#4ADE80]/40"
              >
                <WaveHoverLayer tone="dark" />
                <span className="block text-[10.5px] font-bold uppercase tracking-wider text-[#4ADE80]">
                  {person.area}
                </span>
                <p className="mt-1.5 font-display text-sm font-bold text-white">{person.name}</p>
                <p className="text-xs text-white/70">{person.role}</p>

                <div className="mt-4 space-y-2 border-t border-white/10 pt-3.5 text-xs">
                  <a
                    href={`mailto:${person.email}`}
                    className="flex items-center gap-2 text-white/80 transition-colors hover:text-white"
                  >
                    <Mail className="h-3.5 w-3.5 shrink-0 text-[#4ADE80]" aria-hidden="true" />
                    <span className="truncate">{person.email}</span>
                  </a>
                  <a
                    href={`tel:${person.phone.replace(/[^+\d]/g, '')}`}
                    className="flex items-center gap-2 text-white/80 transition-colors hover:text-white"
                  >
                    <Phone className="h-3.5 w-3.5 shrink-0 text-[#4ADE80]" aria-hidden="true" />
                    <span>{person.phone}</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Copyright & Back to Top Bar */}
        <div className="flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-white/65 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {currentYear} {siteConfig.organization}. All rights reserved.
          </p>

          <div className="flex items-center justify-between gap-5 sm:justify-end">
            <span>{siteConfig.address}</span>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Scroll back to top"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/25 px-3.5 py-1.5 text-xs font-medium text-white backdrop-blur-md transition-colors hover:border-[#4ADE80]/50 hover:text-[#4ADE80] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent"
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
