import { useMemo, useState } from 'react';
import { ExternalLink, Mail, MapPin, Phone, Search, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Container } from '@/components/layout/Container';
import { Reveal } from '@/components/animations/Reveal';
import { BotanicalWaveBackdrop, VisualStatRing } from '@/components/about/AboutVisualBlocks';
import { PortalShowcaseHero } from '@/components/shared/PortalShowcaseHero';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { EXTERNAL_PORTALS } from '@/constants/navigation';
import { MOTION_EASE, MOTION_VIEWPORT } from '@/constants/motion';
import { ROUTES } from '@/constants/routes';
import { COMPANIES_PAGE_DATA, RATED_COMPANIES_DIRECTORY } from '@/data/companies';
import { RECENT_RATED_COMPANIES } from '@/data/home';
import { cn } from '@/utils/cn';

const LEVEL_FILTERS = ['All', 'Platinum+', 'Platinum', 'Gold', 'Silver', 'Bronze', 'Certified'];
const PAGE_SIZE = 24;

const LEVEL_BADGE_MAP = {
  'Platinum +': 'forest',
  'Platinum+': 'forest',
  Platinum: 'emerald',
  Gold: 'gold',
  Silver: 'silver',
  Bronze: 'mint',
  Certified: 'mint',
};

/**
 * GreenCo Rated Companies Directory (searchable across all verified units)
 * + GreenCo Regional Forums (#forum) styled in deep botanical forest & mint.
 */
export default function CompaniesPage() {
  const [query, setQuery] = useState('');
  const [selectedLevel, setSelectedLevel] = useState('All');
  const [page, setPage] = useState(1);
  const prefersReducedMotion = useReducedMotion();

  const normalizedFiltered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return RATED_COMPANIES_DIRECTORY.filter((row) => {
      const normalizedLevel = row.level.replace(/\s+/g, '');
      const levelMatch =
        selectedLevel === 'All' || normalizedLevel === selectedLevel.replace(/\s+/g, '');
      if (!levelMatch) return false;
      if (!q) return true;
      return (
        row.company.toLowerCase().includes(q) ||
        row.location.toLowerCase().includes(q) ||
        row.state.toLowerCase().includes(q)
      );
    });
  }, [query, selectedLevel]);

  const totalPages = Math.max(1, Math.ceil(normalizedFiltered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const visibleRows = normalizedFiltered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  return (
    <>
      <PortalShowcaseHero
        eyebrow={COMPANIES_PAGE_DATA.eyebrow}
        title={COMPANIES_PAGE_DATA.title}
        accentLine="1,201+ certified industrial plants, Indian Railways units & airports nationwide."
        description={COMPANIES_PAGE_DATA.description}
        breadcrumbLabel="Rated Companies"
        anchors={[
          { label: 'Featured Spotlight Units', href: '#featured' },
          { label: 'Full 1,201-Unit Registry', href: '#directory' },
          { label: 'GreenCo Regional Forums', href: '#forum' },
        ]}
        actions={
          <>
            <Button
              asChild
              size="lg"
              className="rounded-full bg-[#C7F9DF] px-6 font-semibold text-[#082D1E] hover:bg-white"
            >
              <a
                href={EXTERNAL_PORTALS.RATED_COMPANIES_LIVE}
                target="_blank"
                rel="noopener noreferrer"
              >
                Official Live Registry
                <ExternalLink className="ml-2 h-4 w-4" aria-hidden="true" />
              </a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="rounded-full border-white/25 bg-transparent px-6 text-white hover:border-[#55E6A0] hover:bg-white/10 hover:text-white"
            >
              <a href="#directory">Browse Full Directory</a>
            </Button>
          </>
        }
        spotlightCard={
          <div className="space-y-3">
            <div className="relative overflow-hidden rounded-[22px]">
              <video
                autoPlay
                muted
                loop
                playsInline
                poster="/images/hero-sustainable-facility.jpg"
                aria-label="Clean industrial manufacturing rated under CII GreenCo"
                className="h-52 w-full object-cover"
              >
                <source src="/media/greenco-industry.mp4" type="video/mp4" />
              </video>
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#052116] via-transparent to-transparent" />
              <span className="absolute bottom-3 left-3 rounded-full border border-white/20 bg-[#052116]/80 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-widest text-[#7AF0B6]">
                Verified National Directory
              </span>
            </div>
            <div className="grid grid-cols-3 gap-2.5 text-center">
              {[
                { value: `${RATED_COMPANIES_DIRECTORY.length.toLocaleString()}+`, label: 'Units' },
                { value: '12', label: 'City Forums' },
                { value: '₹5,136 Cr', label: 'Saved' },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-white/10 bg-white/[0.05] p-3"
                >
                  <div className="font-display text-base font-extrabold text-[#55E6A0]">
                    {stat.value}
                  </div>
                  <div className="text-[10px] text-white/75">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        }
      />

      {/* Section 1: Featured Spotlight Units */}
      <section id="featured" className="relative overflow-hidden bg-white py-16 sm:py-20">
        <Container size="wide" className="space-y-10">
          <Reveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="inline-block font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-primary">
                Recent Leaders
              </span>
              <h2 className="mt-1 font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
                Featured GreenCo Rated Facilities
              </h2>
            </div>
            <p className="max-w-md text-sm text-foreground-secondary">
              Standout manufacturing plants and industrial campuses highlighted on CII-GreenCo.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {RECENT_RATED_COMPANIES.map((item, idx) => (
              <motion.a
                key={item.id}
                href={item.website}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit ${item.company} official website`}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={MOTION_VIEWPORT}
                transition={{ duration: 0.4, delay: (idx % 3) * 0.06, ease: MOTION_EASE.standard }}
                whileHover={prefersReducedMotion ? undefined : { y: -4 }}
                className="group flex items-center gap-4 rounded-3xl border border-border bg-surface-natural p-4 transition-all hover:border-primary/45 hover:bg-white hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <img
                  src={item.image}
                  alt={item.company}
                  width={64}
                  height={64}
                  loading="lazy"
                  className="h-16 w-16 shrink-0 rounded-2xl border border-border object-cover object-top transition-transform duration-base group-hover:scale-105"
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <Badge variant={LEVEL_BADGE_MAP[item.tier] || 'mint'}>{item.tier}</Badge>
                    <ExternalLink
                      className="h-3.5 w-3.5 shrink-0 text-muted-foreground transition-colors group-hover:text-forest"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="mt-1.5 truncate font-display text-sm font-bold text-forest group-hover:text-primary">
                    {item.company}
                  </h3>
                  <p className="mt-0.5 flex items-center gap-1 text-xs text-foreground-secondary">
                    <MapPin className="h-3 w-3 shrink-0 text-primary" aria-hidden="true" />
                    <span className="truncate">
                      {item.location} • {item.sector}
                    </span>
                  </p>
                </div>
              </motion.a>
            ))}
          </div>
        </Container>
      </section>

      {/* Section 2: Interactive 1,201-Company Registry */}
      <section
        id="directory"
        className="relative overflow-hidden border-t border-border bg-surface-natural py-20 sm:py-24"
      >
        <BotanicalWaveBackdrop variant="light" />
        <Container size="wide" className="relative z-10 space-y-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <span className="inline-block font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-primary">
                Complete Registry ({RATED_COMPANIES_DIRECTORY.length.toLocaleString()} Units)
              </span>
              <h2 className="mt-1 font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
                Search Rated Industrial Facilities
              </h2>
            </div>

            <div className="relative w-full lg:max-w-sm">
              <Search
                className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setPage(1);
                }}
                placeholder="Filter by company, city, or state..."
                aria-label="Filter rated companies by name, city, or state"
                className="w-full rounded-full border border-border bg-white py-2.5 pl-10 pr-4 text-sm text-foreground shadow-xs placeholder:text-muted-foreground focus:border-forest focus:outline-none focus:ring-2 focus:ring-ring"
              />
            </div>
          </div>

          {/* Certification Tier Filter Pills with Spring Layout Pill */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap gap-2 rounded-2xl border border-border bg-white p-1.5 shadow-xs">
              {LEVEL_FILTERS.map((level) => {
                const active = selectedLevel === level;
                return (
                  <button
                    key={level}
                    type="button"
                    onClick={() => {
                      setSelectedLevel(level);
                      setPage(1);
                    }}
                    className={cn(
                      'relative rounded-xl px-4 py-1.5 text-xs font-semibold transition-colors',
                      active
                        ? 'text-white'
                        : 'text-foreground-secondary hover:text-forest'
                    )}
                  >
                    {active && (
                      <motion.span
                        layoutId="companyTierPill"
                        transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                        className="absolute inset-0 rounded-xl bg-[#0A3A28]"
                      />
                    )}
                    <span className="relative z-10">{level}</span>
                  </button>
                );
              })}
            </div>

            <span className="font-mono text-xs font-semibold text-foreground-secondary">
              Showing {visibleRows.length} of {normalizedFiltered.length.toLocaleString()} matching
              facilities
            </span>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={`${selectedLevel}-${safePage}-${query}`}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0 }}
              transition={{ duration: 0.2, ease: MOTION_EASE.standard }}
              className="overflow-x-auto rounded-3xl border border-border bg-white shadow-sm"
            >
              <table className="w-full min-w-[680px] text-left text-sm">
                <thead className="border-b border-border bg-[#0A3A28] text-xs font-bold uppercase tracking-wider text-[#C7F9DF]">
                  <tr>
                    <th className="px-4 py-3.5">#</th>
                    <th className="px-4 py-3.5">Company / Facility</th>
                    <th className="px-4 py-3.5">Location</th>
                    <th className="px-4 py-3.5">State</th>
                    <th className="px-4 py-3.5">Certification</th>
                    <th className="px-4 py-3.5">Awarded</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border text-foreground-secondary">
                  {visibleRows.map((row) => (
                    <tr key={row.id} className="transition-colors hover:bg-surface-mist/50">
                      <td className="px-4 py-3 font-mono text-xs text-muted-foreground">{row.id}</td>
                      <td className="px-4 py-3 font-semibold text-forest">{row.company}</td>
                      <td className="px-4 py-3">{row.location || '—'}</td>
                      <td className="px-4 py-3">{row.state || '—'}</td>
                      <td className="px-4 py-3">
                        <Badge variant={LEVEL_BADGE_MAP[row.level] || 'mint'}>
                          {row.level || 'Certified'}
                        </Badge>
                      </td>
                      <td className="px-4 py-3 text-xs">{row.awardDate || '—'}</td>
                    </tr>
                  ))}
                  {visibleRows.length === 0 && (
                    <tr>
                      <td colSpan={6} className="px-4 py-10 text-center text-sm text-muted-foreground">
                        No GreenCo facilities match your filter criteria.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </motion.div>
          </AnimatePresence>

          {/* Pagination Controls */}
          {totalPages > 1 && (
            <div className="flex items-center justify-between pt-2">
              <span className="font-mono text-xs text-foreground-secondary">
                Page {safePage} of {totalPages}
              </span>
              <div className="flex gap-2">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  className="rounded-full"
                  disabled={safePage <= 1}
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                >
                  Previous
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  className="rounded-full"
                  disabled={safePage >= totalPages}
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                >
                  Next
                </Button>
              </div>
            </div>
          )}
        </Container>
      </section>

      {/* Section 3: Deep Forest GreenCo Regional Forums (#forum) */}
      <section id="forum" className="relative overflow-hidden bg-[#082E20] py-20 text-white sm:py-24">
        <BotanicalWaveBackdrop variant="dark" />
        <Container size="wide" className="relative z-10 space-y-12">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="space-y-5 lg:col-span-7">
              <span className="inline-block font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#55E6A0]">
                {COMPANIES_PAGE_DATA.forums.eyebrow}
              </span>
              <h2 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                {COMPANIES_PAGE_DATA.forums.title}
              </h2>
              <p className="text-sm leading-relaxed text-white/80 sm:text-base">
                {COMPANIES_PAGE_DATA.forums.description}
              </p>
              <div className="space-y-3 text-sm leading-relaxed text-white/75 sm:text-base">
                {COMPANIES_PAGE_DATA.forums.paragraphs.map((p) => (
                  <p key={p.slice(0, 24)}>{p}</p>
                ))}
              </div>
              <div className="pt-2">
                <Button
                  asChild
                  size="lg"
                  className="rounded-full bg-[#C7F9DF] px-6 font-semibold text-[#082D1E] hover:bg-white"
                >
                  <Link to={`${ROUTES.CONTACT}?service=GreenCo%20Forum%20Membership`}>
                    Become a Forum Member
                  </Link>
                </Button>
              </div>
            </div>

            <div className="space-y-5 lg:col-span-5">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
                {COMPANIES_PAGE_DATA.forums.stats.map((st, idx) => (
                  <VisualStatRing
                    key={st.label}
                    value={st.value}
                    label={st.label}
                    percent={[88, 82, 90][idx]}
                    dark
                    index={idx}
                  />
                ))}
              </div>

              <div className="rounded-3xl border border-white/15 bg-white/[0.06] p-6 backdrop-blur-md">
                <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-[#55E6A0]">
                  <Users className="h-4 w-4" aria-hidden="true" />
                  <span>Forum Secretariat Contact</span>
                </div>
                <h3 className="mt-2 font-display text-xl font-bold text-white">
                  {COMPANIES_PAGE_DATA.forums.contactLead.name}
                </h3>
                <p className="text-xs text-white/75">
                  {COMPANIES_PAGE_DATA.forums.contactLead.role}
                </p>
                <div className="mt-4 space-y-2 border-t border-white/10 pt-4 text-xs text-white/90">
                  <a
                    href={`mailto:${COMPANIES_PAGE_DATA.forums.contactLead.email}`}
                    className="flex items-center gap-2 transition-colors hover:text-[#7AF0B6]"
                  >
                    <Mail className="h-3.5 w-3.5 text-[#55E6A0]" aria-hidden="true" />
                    <span>{COMPANIES_PAGE_DATA.forums.contactLead.email}</span>
                  </a>
                  <a
                    href={`tel:${COMPANIES_PAGE_DATA.forums.contactLead.phone.replace(/[^+\d]/g, '')}`}
                    className="flex items-center gap-2 transition-colors hover:text-[#7AF0B6]"
                  >
                    <Phone className="h-3.5 w-3.5 text-[#55E6A0]" aria-hidden="true" />
                    <span>{COMPANIES_PAGE_DATA.forums.contactLead.phone}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-6 rounded-3xl border border-white/15 bg-white/[0.05] p-8 backdrop-blur-md lg:flex-row lg:items-center lg:p-10">
            <div className="max-w-2xl space-y-2">
              <span className="inline-block font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#55E6A0]">
                Join Certified Leaders
              </span>
              <h2 className="font-display text-2xl font-extrabold text-white sm:text-3xl">
                Benchmark Your Facility Alongside 1,000+ Rated Units
              </h2>
              <p className="text-sm text-white/75 sm:text-base">
                Review Version 3 guidelines, download case studies, or initiate registration on the
                GreenCo Portal.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button
                asChild
                size="lg"
                className="rounded-full bg-[#C7F9DF] px-6 font-semibold text-[#082D1E] hover:bg-white"
              >
                <a href={EXTERNAL_PORTALS.PORTAL_LOGIN} target="_blank" rel="noopener noreferrer">
                  Apply for GreenCo Rating
                  <ExternalLink className="ml-2 h-4 w-4" aria-hidden="true" />
                </a>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="rounded-full border-white/30 bg-transparent px-6 text-white hover:border-[#55E6A0] hover:bg-white/10 hover:text-white"
              >
                <Link to={ROUTES.RESOURCES}>View Reference Guides</Link>
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
