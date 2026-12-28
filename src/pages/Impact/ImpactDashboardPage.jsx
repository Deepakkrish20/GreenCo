import { useMemo, useState } from 'react';
import { ArrowRight, BarChart3, Building2, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Container } from '@/components/layout/Container';
import { Section } from '@/components/layout/Section';
import { CTABanner } from '@/components/sections/CTABanner';
import { SectionHeading } from '@/components/sections/SectionHeading';
import { PageHeader } from '@/components/shared/PageHeader';
import { WaveHoverLayer } from '@/components/shared/WaveHoverLayer';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { EXTERNAL_PORTALS } from '@/constants/navigation';
import { ROUTES } from '@/constants/routes';
import { RATED_COMPANIES_DIRECTORY } from '@/data/companies';
import { ABOUT_GREENCO_DATA, NATIONAL_SCORECARD_DATA } from '@/data/home';

const DOMAIN_TABS = [
  { id: 'all', label: 'All Outcomes' },
  { id: 'climate', label: 'Climate & GHG' },
  { id: 'energy', label: 'Energy & Renewables' },
  { id: 'water', label: 'Water Stewardship' },
  { id: 'circularity', label: 'Waste & Circularity' },
];

/**
 * Interactive National Impact Dashboard combining verified GreenCo environmental
 * scorecard gains with live aggregations across the 1,201-facility rated directory.
 */
export default function ImpactDashboardPage() {
  const [selectedDomain, setSelectedDomain] = useState('all');

  const visibleMetrics = useMemo(() => {
    if (selectedDomain === 'all') return NATIONAL_SCORECARD_DATA.metrics;
    return NATIONAL_SCORECARD_DATA.metrics.filter((m) => m.domain === selectedDomain);
  }, [selectedDomain]);

  const directorySummary = useMemo(() => {
    const tierCounts = {};
    const stateCounts = {};

    for (const row of RATED_COMPANIES_DIRECTORY) {
      const normalizedLevel = (row.level || 'Certified').replace(/\s+/g, '');
      tierCounts[normalizedLevel] = (tierCounts[normalizedLevel] || 0) + 1;
      if (row.state) {
        stateCounts[row.state] = (stateCounts[row.state] || 0) + 1;
      }
    }

    const orderedTiers = ['Platinum+', 'Platinum', 'Gold', 'Silver', 'Bronze', 'Certified']
      .filter((t) => tierCounts[t] > 0)
      .map((tier) => ({ tier, count: tierCounts[tier] }));

    const topStates = Object.entries(stateCounts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 6)
      .map(([state, count]) => ({ state, count }));

    return { orderedTiers, topStates };
  }, []);

  return (
    <>
      <PageHeader
        eyebrow="Industry Impact • National Scorecard"
        title="Impact Dashboard"
        description="Interactive overview of verified ecological conservation, clean power additions, monetary savings, and regional certification uptake across India."
        breadcrumbLabel="Impact dashboard"
        parentBreadcrumb={{ label: 'Industry Impact', to: ROUTES.COMPANIES }}
        anchors={[
          { label: 'Domain Outcomes', href: '#domain-outcomes' },
          { label: 'Directory Tier Breakdown', href: '#tier-breakdown' },
          { label: 'Adoption Scale', href: '#adoption-scale' },
        ]}
        actions={
          <Button asChild size="lg" variant="secondary" className="rounded-full">
            <Link to={ROUTES.IMPACT_DIRECTORY}>Explore All 1,201 Facilities</Link>
          </Button>
        }
      />

      {/* Section 1: Interactive Domain Scorecard */}
      <Section id="domain-outcomes" surface="white" spacing="lg">
        <Container size="wide" className="space-y-10">
          <div className="rounded-3xl border border-border bg-[#12261A] p-6 text-white sm:p-8">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
              <div className="space-y-2">
                <span className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-widest text-[#4ADE80]">
                  <BarChart3 className="h-4 w-4" aria-hidden="true" />
                  {NATIONAL_SCORECARD_DATA.highlightMetric.label}
                </span>
                <div className="font-display text-4xl font-bold tracking-tight sm:text-5xl">
                  {NATIONAL_SCORECARD_DATA.highlightMetric.value}
                </div>
                <p className="max-w-2xl text-sm text-white/80">
                  {NATIONAL_SCORECARD_DATA.highlightMetric.sublabel}
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <Button asChild size="lg" variant="secondary" className="rounded-full">
                  <Link to={ROUTES.IMPACT_SECTOR_WISE}>View Sector Propositions</Link>
                </Button>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <SectionHeading
              eyebrow="Verified Environmental Gains"
              title="Filter Outcomes by Environmental Domain"
              description={NATIONAL_SCORECARD_DATA.description}
            />

            <div
              role="tablist"
              aria-label="Filter impact dashboard metrics by domain"
              className="flex flex-wrap gap-2"
            >
              {DOMAIN_TABS.map((tab) => {
                const isSelected = selectedDomain === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setSelectedDomain(tab.id)}
                    className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                      isSelected
                        ? 'bg-forest text-white shadow-xs'
                        : 'border border-border bg-surface-natural text-foreground-secondary hover:border-primary/40 hover:text-forest'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {visibleMetrics.map((metric) => (
              <div
                key={metric.id}
                className="group wave-hover-card relative overflow-hidden rounded-2xl border border-border bg-surface-natural p-6 shadow-xs"
              >
                <WaveHoverLayer />
                <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-primary">
                  {metric.domain}
                </span>
                <div className="mt-2 font-display text-3xl font-bold text-forest">
                  {metric.value}
                  {metric.suffix ?? ''}
                </div>
                <p className="mt-1 text-sm font-semibold text-foreground">{metric.label}</p>
                <p className="mt-0.5 text-xs text-foreground-secondary">{metric.unit}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* Section 2: Verified 1,201-Unit Registry Breakdown */}
      <Section
        id="tier-breakdown"
        surface="natural"
        spacing="lg"
        className="border-t border-border"
      >
        <Container size="wide" className="space-y-10">
          <SectionHeading
            eyebrow={`Registry Telemetry (${RATED_COMPANIES_DIRECTORY.length.toLocaleString()} Entries)`}
            title="Certification Level & State Footprint Breakdown"
            description="Live counts derived directly from GreenCo’s official rated companies registry across India."
          />

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-6">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-primary">
                <Building2 className="h-4 w-4" aria-hidden="true" />
                <span>Awards by Recognition Tier</span>
              </div>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {directorySummary.orderedTiers.map((item) => (
                  <div
                    key={item.tier}
                    className="group wave-hover-card relative overflow-hidden rounded-2xl border border-border bg-white p-4 shadow-xs"
                  >
                    <WaveHoverLayer />
                    <Badge variant={item.tier === 'Platinum+' ? 'forest' : 'mint'}>
                      {item.tier}
                    </Badge>
                    <div className="mt-3 font-display text-2xl font-bold text-forest">
                      {item.count.toLocaleString()}
                    </div>
                    <span className="text-xs text-foreground-secondary">Rated entries</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-4 lg:col-span-6">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-primary">
                <MapPin className="h-4 w-4" aria-hidden="true" />
                <span>Top Participating Industrial States</span>
              </div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {directorySummary.topStates.map((st) => (
                  <div
                    key={st.state}
                    className="group wave-hover-card relative flex items-center justify-between overflow-hidden rounded-2xl border border-border bg-white p-4 shadow-xs"
                  >
                    <WaveHoverLayer />
                    <span className="font-display text-sm font-bold text-forest">{st.state}</span>
                    <Badge variant="mint">{st.count} units</Badge>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* Section 3: Ecosystem Adoption Scale */}
      <Section id="adoption-scale" surface="white" spacing="lg" className="border-t border-border">
        <Container size="wide" className="space-y-10">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow="National Adoption"
              title="Enterprises, SMEs, Indian Railways & Regional Forums"
            />
            <Link
              to={ROUTES.IMPACT_DIRECTORY}
              className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-primary hover:text-forest"
            >
              <span>Open Full Searchable Registry</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-border bg-white shadow-xs">
            <table className="w-full min-w-[480px] text-left text-sm">
              <thead className="border-b border-border bg-surface-natural text-xs font-bold uppercase tracking-wider text-forest">
                <tr>
                  <th className="px-4 py-3.5">Adoption Dimension</th>
                  <th className="px-4 py-3.5">Verified Scale</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border text-foreground-secondary">
                {ABOUT_GREENCO_DATA.adoptionGrid.map((item) => (
                  <tr key={item.label} className="hover:bg-surface-natural/60">
                    <td className="px-4 py-3 font-semibold text-forest">{item.label}</td>
                    <td className="px-4 py-3 font-bold text-primary">
                      {item.prefix ?? ''}
                      {item.value.toLocaleString()}
                      {item.suffix ?? ''}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <CTABanner
            variant="forest"
            eyebrow="Start Benchmarking"
            title="See How Your Facility Compares Against National Leaders"
            description="Launch your unit’s rating registration or request a technical readiness consultation with CII-Godrej GBC."
            primaryAction={{
              label: 'Apply for GreenCo Rating',
              href: EXTERNAL_PORTALS.PORTAL_LOGIN,
            }}
            secondaryAction={{
              label: 'Request a Consultation',
              to: ROUTES.GET_INVOLVED_CONSULTATION,
            }}
          />
        </Container>
      </Section>
    </>
  );
}
