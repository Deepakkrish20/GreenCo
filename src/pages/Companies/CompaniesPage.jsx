import { useMemo, useState } from 'react';
import { ExternalLink, Mail, MapPin, Phone, Search, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Container } from '@/components/layout/Container';
import { Section } from '@/components/layout/Section';
import { Reveal } from '@/components/animations/Reveal';
import { CTABanner } from '@/components/sections/CTABanner';
import { SectionHeading } from '@/components/sections/SectionHeading';
import { PageHeader } from '@/components/shared/PageHeader';
import { WaveHoverLayer } from '@/components/shared/WaveHoverLayer';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { EXTERNAL_PORTALS } from '@/constants/navigation';
import { ROUTES } from '@/constants/routes';
import { COMPANIES_PAGE_DATA, RATED_COMPANIES_DIRECTORY } from '@/data/companies';
import { RECENT_RATED_COMPANIES } from '@/data/home';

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
 * GreenCo Rated Companies Directory (searchable across all 1,201 verified units)
 * + GreenCo Regional Forums (#forum).
 */
export default function CompaniesPage() {
  const [query, setQuery] = useState('');
  const [selectedLevel, setSelectedLevel] = useState('All');
  const [page, setPage] = useState(1);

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
      <PageHeader
        eyebrow={COMPANIES_PAGE_DATA.eyebrow}
        title={COMPANIES_PAGE_DATA.title}
        description={COMPANIES_PAGE_DATA.description}
        breadcrumbLabel="Rated Companies"
        anchors={[
          { label: 'Featured Spotlight Units', href: '#featured' },
          { label: 'Full 1,201-Unit Registry', href: '#directory' },
          { label: 'GreenCo Regional Forums', href: '#forum' },
        ]}
        actions={
          <Button asChild size="lg" variant="secondary" className="rounded-full">
            <a
              href={EXTERNAL_PORTALS.RATED_COMPANIES_LIVE}
              target="_blank"
              rel="noopener noreferrer"
            >
              Official Live Registry
              <ExternalLink className="ml-1.5 h-4 w-4" aria-hidden="true" />
            </a>
          </Button>
        }
      />

      {/* Section 1: Featured Spotlight Units */}
      <Section id="featured" surface="white" spacing="md">
        <Container size="wide" className="space-y-8">
          <Reveal>
            <SectionHeading
              eyebrow="Recent Leaders"
              title="Featured GreenCo Rated Facilities"
              description="Standout manufacturing plants and industrial campuses highlighted on CII-GreenCo."
            />
          </Reveal>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {RECENT_RATED_COMPANIES.map((item) => (
              <a
                key={item.id}
                href={item.website}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit ${item.company} official website`}
                className="group wave-hover-card relative flex items-center gap-4 overflow-hidden rounded-2xl border border-border bg-surface-natural p-4 transition-all duration-fast hover:-translate-y-0.5 hover:border-primary/40 hover:bg-white hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <WaveHoverLayer />
                <img
                  src={item.image}
                  alt={item.company}
                  width={64}
                  height={64}
                  loading="lazy"
                  className="h-16 w-16 shrink-0 rounded-xl border border-border object-cover object-top"
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <Badge variant={LEVEL_BADGE_MAP[item.tier] || 'mint'}>{item.tier}</Badge>
                    <ExternalLink
                      className="h-3.5 w-3.5 shrink-0 text-foreground-muted transition-colors group-hover:text-forest"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="mt-1.5 truncate font-display text-sm font-bold text-forest group-hover:text-primary">
                    {item.company}
                  </h3>
                  <p className="mt-0.5 flex items-center gap-1 text-xs text-foreground-secondary">
                    <MapPin className="h-3 w-3 text-primary" aria-hidden="true" />
                    <span className="truncate">
                      {item.location} • {item.sector}
                    </span>
                  </p>
                </div>
              </a>
            ))}
          </div>
        </Container>
      </Section>

      {/* Section 2: Interactive 1,201-Company Registry */}
      <Section id="directory" surface="natural" spacing="lg" className="border-t border-border">
        <Container size="wide" className="space-y-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-widest text-primary">
                Complete Registry ({RATED_COMPANIES_DIRECTORY.length.toLocaleString()} Units)
              </span>
              <h2 className="mt-1 font-display text-2xl font-bold text-forest sm:text-3xl">
                Search Rated Industrial Facilities
              </h2>
            </div>

            <div className="relative w-full lg:max-w-sm">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-foreground-muted"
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
                className="w-full rounded-full border border-border bg-white py-2.5 pl-10 pr-4 text-sm text-foreground placeholder:text-foreground-muted focus:border-forest focus:outline-none focus:ring-2 focus:ring-ring"
              />
            </div>
          </div>

          {/* Certification Tier Filter Pills */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap gap-2">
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
                    className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                      active
                        ? 'bg-forest text-white'
                        : 'border border-border bg-white text-foreground-secondary hover:border-primary/40 hover:text-forest'
                    }`}
                  >
                    {level}
                  </button>
                );
              })}
            </div>

            <span className="text-xs font-medium text-foreground-secondary">
              Showing {visibleRows.length} of {normalizedFiltered.length.toLocaleString()} matching
              facilities
            </span>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-border bg-white shadow-xs">
            <table className="w-full min-w-[680px] text-left text-sm">
              <thead className="border-b border-border bg-surface-natural text-xs font-bold uppercase tracking-wider text-forest">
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
                  <tr key={row.id} className="transition-colors hover:bg-surface-natural/70">
                    <td className="px-4 py-3 font-mono text-xs text-foreground-muted">{row.id}</td>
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
                    <td colSpan={6} className="px-4 py-10 text-center text-sm text-foreground-muted">
                      No GreenCo facilities match your filter criteria.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination Controls */}
          {totalPages > 1 && (
            <div className="flex items-center justify-between pt-2">
              <span className="text-xs text-foreground-secondary">
                Page {safePage} of {totalPages}
              </span>
              <div className="flex gap-2">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  disabled={safePage <= 1}
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                >
                  Previous
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  disabled={safePage >= totalPages}
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                >
                  Next
                </Button>
              </div>
            </div>
          )}
        </Container>
      </Section>

      {/* Section 3: GreenCo Regional Forums (#forum) */}
      <Section id="forum" surface="white" spacing="lg" className="border-t border-border">
        <Container size="wide" className="space-y-12">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="space-y-5 lg:col-span-7">
              <SectionHeading
                eyebrow={COMPANIES_PAGE_DATA.forums.eyebrow}
                title={COMPANIES_PAGE_DATA.forums.title}
                description={COMPANIES_PAGE_DATA.forums.description}
              />
              <div className="space-y-3 text-sm leading-relaxed text-foreground-secondary sm:text-base">
                {COMPANIES_PAGE_DATA.forums.paragraphs.map((p) => (
                  <p key={p.slice(0, 24)}>{p}</p>
                ))}
              </div>
              <div className="pt-2">
                <Button asChild size="lg" className="rounded-full">
                  <Link to={`${ROUTES.CONTACT}?service=GreenCo%20Forum%20Membership`}>
                    Become a Forum Member
                  </Link>
                </Button>
              </div>
            </div>

            <div className="space-y-5 lg:col-span-5">
              <div className="grid grid-cols-3 gap-3">
                {COMPANIES_PAGE_DATA.forums.stats.map((st) => (
                  <div
                    key={st.label}
                    className="group wave-hover-card relative overflow-hidden rounded-2xl border border-border bg-surface-natural p-4 text-center"
                  >
                    <WaveHoverLayer />
                    <div className="font-display text-xl font-bold text-forest sm:text-2xl">
                      {st.value}
                    </div>
                    <p className="mt-1 text-[11px] font-medium text-foreground-secondary">
                      {st.label}
                    </p>
                  </div>
                ))}
              </div>

              <div className="group wave-hover-card relative overflow-hidden rounded-2xl border border-border bg-[#12261A] p-6 text-white">
                <WaveHoverLayer tone="dark" />
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#4ADE80]">
                  <Users className="h-4 w-4" aria-hidden="true" />
                  <span>Forum Secretariat Contact</span>
                </div>
                <h3 className="mt-2 font-display text-lg font-bold">
                  {COMPANIES_PAGE_DATA.forums.contactLead.name}
                </h3>
                <p className="text-xs text-white/75">
                  {COMPANIES_PAGE_DATA.forums.contactLead.role}
                </p>
                <div className="mt-4 space-y-1.5 border-t border-white/15 pt-4 text-xs text-white/90">
                  <a
                    href={`mailto:${COMPANIES_PAGE_DATA.forums.contactLead.email}`}
                    className="flex items-center gap-2 hover:text-[#4ADE80]"
                  >
                    <Mail className="h-3.5 w-3.5 text-[#4ADE80]" aria-hidden="true" />
                    <span>{COMPANIES_PAGE_DATA.forums.contactLead.email}</span>
                  </a>
                  <a
                    href={`tel:${COMPANIES_PAGE_DATA.forums.contactLead.phone.replace(/[^+\d]/g, '')}`}
                    className="flex items-center gap-2 hover:text-[#4ADE80]"
                  >
                    <Phone className="h-3.5 w-3.5 text-[#4ADE80]" aria-hidden="true" />
                    <span>{COMPANIES_PAGE_DATA.forums.contactLead.phone}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          <CTABanner
            variant="forest"
            eyebrow="Join Certified Leaders"
            title="Benchmark Your Facility Alongside 1,000+ Rated Units"
            description="Review Version 3 guidelines, download case studies, or initiate registration on the GreenCo Portal."
            primaryAction={{
              label: 'Apply for GreenCo Rating',
              href: EXTERNAL_PORTALS.PORTAL_LOGIN,
            }}
            secondaryAction={{
              label: 'View Reference Guides',
              to: ROUTES.RESOURCES,
            }}
          />
        </Container>
      </Section>
    </>
  );
}
