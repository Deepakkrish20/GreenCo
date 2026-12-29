import { useMemo, useState } from 'react';
import { ArrowRight, BarChart3, Building2, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'motion/react';
import { Container } from '@/components/layout/Container';
import { Reveal } from '@/components/animations/Reveal';
import { BotanicalWaveBackdrop, VisualStatRing } from '@/components/about/AboutVisualBlocks';
import { PortalShowcaseHero } from '@/components/shared/PortalShowcaseHero';
import { Button } from '@/components/ui/Button';
import { MOTION_EASE } from '@/constants/motion';
import { ROUTES } from '@/constants/routes';
import { RATED_COMPANIES_DIRECTORY } from '@/data/companies';
import { ABOUT_GREENCO_DATA, NATIONAL_SCORECARD_DATA } from '@/data/home';
import { cn } from '@/utils/cn';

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
  const prefersReducedMotion = useReducedMotion();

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

  const maxStateCount = directorySummary.topStates[0]?.count || 1;

  return (
    <>
      <PortalShowcaseHero
        eyebrow="Industry Impact • National Scorecard"
        title="Impact Dashboard"
        accentLine="Verified ecological gains, clean power capacity & cost savings across India."
        description="Interactive overview of verified ecological conservation, clean power additions, monetary savings, and regional certification uptake across India."
        breadcrumbLabel="Impact dashboard"
        anchors={[
          { label: 'Domain Outcomes', href: '#domain-outcomes' },
          { label: 'Directory Tier Breakdown', href: '#tier-breakdown' },
          { label: 'Adoption Scale', href: '#adoption-scale' },
        ]}
        actions={
          <>
            <Button
              asChild
              size="lg"
              className="rounded-full bg-[#C7F9DF] px-6 font-semibold text-[#082D1E] hover:bg-white"
            >
              <Link to={ROUTES.IMPACT_DIRECTORY}>Explore All 1,201 Facilities</Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="rounded-full border-white/25 bg-transparent px-6 text-white hover:border-[#55E6A0] hover:bg-white/10 hover:text-white"
            >
              <Link to={ROUTES.IMPACT_SECTOR_WISE}>View Sector Propositions</Link>
            </Button>
          </>
        }
        spotlightCard={
          <div className="space-y-4 p-3">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <span className="inline-flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-widest text-[#55E6A0]">
                <BarChart3 className="h-3.5 w-3.5" aria-hidden="true" />
                {NATIONAL_SCORECARD_DATA.highlightMetric.label}
              </span>
              <span className="rounded-full bg-[#55E6A0]/15 px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#7AF0B6]">
                LIVE TELEMETRY
              </span>
            </div>
            <div className="font-display text-4xl font-extrabold tracking-tight text-white">
              {NATIONAL_SCORECARD_DATA.highlightMetric.value}
            </div>
            <p className="text-xs leading-relaxed text-white/75">
              {NATIONAL_SCORECARD_DATA.highlightMetric.sublabel}
            </p>
            <div className="grid grid-cols-3 gap-2 pt-1 text-center">
              {[
                { value: '5.7 MMT', label: 'CO₂ Abated' },
                { value: '20.4 GWp', label: 'Renewable' },
                { value: '194M kL', label: 'Water Saved' },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-white/10 bg-white/[0.05] p-2.5"
                >
                  <div className="font-display text-sm font-extrabold text-[#55E6A0]">
                    {stat.value}
                  </div>
                  <div className="text-[10px] text-white/75">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        }
      />

      {/* Section 1: Interactive Domain Scorecard */}
      <section
        id="domain-outcomes"
        className="relative overflow-hidden bg-surface-natural py-20 sm:py-24"
      >
        <BotanicalWaveBackdrop variant="light" />
        <Container size="wide" className="relative z-10 space-y-10">
          <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <Reveal className="max-w-2xl space-y-2">
              <span className="inline-block font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-primary">
                Verified Environmental Gains
              </span>
              <h2 className="font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
                Filter Outcomes by Environmental Domain
              </h2>
              <p className="text-sm leading-relaxed text-foreground-secondary sm:text-base">
                {NATIONAL_SCORECARD_DATA.description}
              </p>
            </Reveal>

            <div
              role="tablist"
              aria-label="Filter impact dashboard metrics by domain"
              className="flex flex-wrap gap-1.5 rounded-2xl border border-border bg-white p-1.5 shadow-xs"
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
                    className={cn(
                      'relative rounded-xl px-4 py-2 text-xs font-semibold transition-colors',
                      isSelected ? 'text-white' : 'text-foreground-secondary hover:text-forest'
                    )}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="impactDomainPill"
                        transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                        className="absolute inset-0 rounded-xl bg-[#0A3A28]"
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <motion.div
            key={selectedDomain}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, ease: MOTION_EASE.standard }}
            className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
          >
            {visibleMetrics.map((metric, idx) => (
              <VisualStatRing
                key={metric.id}
                value={`${metric.value}${metric.suffix ?? ''}`}
                label={metric.label}
                helper={`${metric.unit} • ${metric.domain}`}
                percent={[92, 86, 82, 90, 88, 94, 80, 85][idx % 8]}
                index={idx}
              />
            ))}
          </motion.div>
        </Container>
      </section>

      {/* Section 2: Deep Forest Verified 1,201-Unit Registry Breakdown */}
      <section
        id="tier-breakdown"
        className="relative overflow-hidden bg-[#082E20] py-20 text-white sm:py-24"
      >
        <BotanicalWaveBackdrop variant="dark" />
        <Container size="wide" className="relative z-10 space-y-10">
          <Reveal className="max-w-2xl space-y-2">
            <span className="inline-block font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#55E6A0]">
              Registry Telemetry ({RATED_COMPANIES_DIRECTORY.length.toLocaleString()} Entries)
            </span>
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Certification Level & State Footprint Breakdown
            </h2>
            <p className="text-sm leading-relaxed text-white/75 sm:text-base">
              Live counts derived directly from GreenCo’s official rated companies registry across
              India.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-6">
              <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-[#55E6A0]">
                <Building2 className="h-4 w-4" aria-hidden="true" />
                <span>Awards by Recognition Tier</span>
              </div>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {directorySummary.orderedTiers.map((item) => (
                  <div
                    key={item.tier}
                    className="rounded-3xl border border-white/15 bg-white/[0.06] p-5 backdrop-blur-md transition-colors hover:border-[#55E6A0]/45"
                  >
                    <span className="rounded-full bg-[#C7F9DF] px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#082D1E]">
                      {item.tier}
                    </span>
                    <div className="mt-3 font-display text-2xl font-extrabold text-white">
                      {item.count.toLocaleString()}
                    </div>
                    <span className="text-xs text-white/70">Rated entries</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-4 lg:col-span-6">
              <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-[#55E6A0]">
                <MapPin className="h-4 w-4" aria-hidden="true" />
                <span>Top Participating Industrial States</span>
              </div>
              <div className="space-y-3 rounded-3xl border border-white/15 bg-white/[0.06] p-6 backdrop-blur-md">
                {directorySummary.topStates.map((st) => (
                  <div key={st.state} className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-display font-bold text-white">{st.state}</span>
                      <span className="font-mono font-semibold text-[#7AF0B6]">
                        {st.count} units
                      </span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-white/10">
                      <div
                        className="h-full rounded-full bg-[#4FE39C]"
                        style={{ width: `${Math.round((st.count / maxStateCount) * 100)}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Section 3: Ecosystem Adoption Scale */}
      <section
        id="adoption-scale"
        className="relative overflow-hidden border-t border-border bg-white py-20 sm:py-24"
      >
        <Container size="wide" className="space-y-10">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <Reveal className="space-y-1">
              <span className="inline-block font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-primary">
                National Adoption
              </span>
              <h2 className="font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
                Enterprises, SMEs, Indian Railways & Regional Forums
              </h2>
            </Reveal>
            <Link
              to={ROUTES.IMPACT_DIRECTORY}
              className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-primary hover:text-forest"
            >
              <span>Open Full Searchable Registry</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="overflow-x-auto rounded-3xl border border-border bg-white shadow-sm">
            <table className="w-full min-w-[480px] text-left text-sm">
              <thead className="border-b border-border bg-[#0A3A28] text-xs font-bold uppercase tracking-wider text-[#C7F9DF]">
                <tr>
                  <th className="px-5 py-3.5">Adoption Dimension</th>
                  <th className="px-5 py-3.5">Verified Scale</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border text-foreground-secondary">
                {ABOUT_GREENCO_DATA.adoptionGrid.map((item) => (
                  <tr key={item.label} className="hover:bg-surface-mist/50">
                    <td className="px-5 py-3.5 font-semibold text-forest">{item.label}</td>
                    <td className="px-5 py-3.5 font-display font-bold text-primary">
                      {item.prefix ?? ''}
                      {item.value.toLocaleString()}
                      {item.suffix ?? ''}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-[#082E20] p-8 text-white shadow-xl sm:p-11">
            <BotanicalWaveBackdrop variant="dark" />
            <div className="relative z-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
              <div className="max-w-2xl space-y-2">
                <span className="inline-block font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#55E6A0]">
                  Measure • Improve • Transform
                </span>
                <h2 className="font-display text-2xl font-extrabold text-white sm:text-3xl">
                  Request a Plant Readiness Briefing or Apply via Portal
                </h2>
                <p className="text-sm text-white/75 sm:text-base">
                  Translate baseline plant performance into verified ecological and operational ROI.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Button
                  asChild
                  size="lg"
                  className="rounded-full bg-[#C7F9DF] px-6 font-semibold text-[#082D1E] hover:bg-white"
                >
                  <Link to={ROUTES.GET_INVOLVED_CONSULTATION}>Request a Consultation</Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="rounded-full border-white/30 bg-transparent px-6 text-white hover:border-[#55E6A0] hover:bg-white/10 hover:text-white"
                >
                  <Link to={ROUTES.IMPACT_SUCCESS_STORIES}>View Success Stories</Link>
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
