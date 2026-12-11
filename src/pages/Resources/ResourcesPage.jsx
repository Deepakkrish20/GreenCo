import { useMemo, useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  ExternalLink,
  FileDown,
  FileText,
  Mail,
  Newspaper,
  Phone,
  Play,
  Search,
  Users,
} from 'lucide-react';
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
import {
  CASE_STUDIES_DATA,
  FACILITATORS_DIRECTORY,
  RESOURCES_PAGE_DATA,
} from '@/data/resources';

/**
 * Resources Knowledge Hub featuring Version 3 Reference Guides, Publications (#publications),
 * 128 Searchable Case Studies (#case-studies), 135 Accredited Facilitators (#facilitators),
 * Official GreenCo Video Series & Media Coverage (#videos).
 */
export default function ResourcesPage() {
  const [caseQuery, setCaseQuery] = useState('');
  const [showAllCases, setShowAllCases] = useState(false);
  const [facilitatorQuery, setFacilitatorQuery] = useState('');
  const [showAllFacilitators, setShowAllFacilitators] = useState(false);

  const filteredCases = useMemo(() => {
    const q = caseQuery.trim().toLowerCase();
    if (!q) return CASE_STUDIES_DATA;
    return CASE_STUDIES_DATA.filter((item) => item.title.toLowerCase().includes(q));
  }, [caseQuery]);

  const visibleCases =
    caseQuery.trim() || showAllCases ? filteredCases : filteredCases.slice(0, 12);

  const filteredFacilitators = useMemo(() => {
    const q = facilitatorQuery.trim().toLowerCase();
    if (!q) return FACILITATORS_DIRECTORY;
    return FACILITATORS_DIRECTORY.filter(
      (f) =>
        f.organisation.toLowerCase().includes(q) ||
        f.location.toLowerCase().includes(q) ||
        f.name.toLowerCase().includes(q)
    );
  }, [facilitatorQuery]);

  const visibleFacilitators =
    facilitatorQuery.trim() || showAllFacilitators
      ? filteredFacilitators
      : filteredFacilitators.slice(0, 15);

  return (
    <>
      <PageHeader
        eyebrow={RESOURCES_PAGE_DATA.eyebrow}
        title={RESOURCES_PAGE_DATA.title}
        description={RESOURCES_PAGE_DATA.description}
        breadcrumbLabel="Resources"
        anchors={[
          { label: 'Reference Guides (v3)', href: '#guides' },
          { label: 'Annual Reports & Publications', href: '#publications' },
          { label: 'Industry Case Studies', href: '#case-studies' },
          { label: 'GreenCo Facilitators', href: '#facilitators' },
          { label: 'Videos & Press', href: '#videos' },
        ]}
        actions={
          <Button asChild size="lg" variant="secondary" className="rounded-full">
            <a href={EXTERNAL_PORTALS.ELEARNING} target="_blank" rel="noopener noreferrer">
              Open CII E-Learning Portal
              <ExternalLink className="ml-1.5 h-4 w-4" aria-hidden="true" />
            </a>
          </Button>
        }
      />

      {/* Section 1: Reference Guides (#guides) */}
      <Section id="guides" surface="white" spacing="lg">
        <Container size="wide" className="space-y-10">
          <Reveal>
            <SectionHeading
              eyebrow="Technical Manuals"
              title="Reference Guides & Official Handbooks"
              description="Essential Version 3 technical handbooks, enrollment forms, and facilitator qualification standards."
            />
          </Reveal>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {RESOURCES_PAGE_DATA.referenceGuides.map((guide) => (
              <a
                key={guide.title}
                href={guide.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group wave-hover-card relative flex flex-col justify-between overflow-hidden rounded-2xl border border-border bg-surface-natural p-6 transition-all duration-fast hover:-translate-y-0.5 hover:border-forest/40 hover:bg-white hover:shadow-md"
              >
                <WaveHoverLayer />
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <Badge variant="mint">{guide.format}</Badge>
                    <FileDown
                      className="h-4 w-4 text-primary transition-transform group-hover:translate-y-0.5"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold text-forest group-hover:text-primary">
                    {guide.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-foreground-secondary">
                    {guide.description}
                  </p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-forest">
                  <span>Download Official PDF</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </a>
            ))}
          </div>
        </Container>
      </Section>

      {/* Section 2: Publications & Annual Reports (#publications) */}
      <Section id="publications" surface="natural" spacing="lg" className="border-t border-border">
        <Container size="wide" className="space-y-10">
          <Reveal>
            <SectionHeading
              eyebrow="Reports & Compendiums"
              title="GreenCo Publications & Annual Reports (2018–2025)"
              description="Official CII-GreenCo annual reports, net-zero milestones, and sectoral sustainability compendiums."
            />
          </Reveal>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {RESOURCES_PAGE_DATA.publications.map((pub) => (
              <a
                key={pub.title}
                href={pub.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group wave-hover-card relative flex flex-col justify-between overflow-hidden rounded-2xl border border-border bg-white p-5 transition-all duration-fast hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md"
              >
                <WaveHoverLayer />
                <div>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary">
                      <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                      {pub.tag}
                    </span>
                    <span className="font-mono text-xs font-bold text-foreground-muted">
                      {pub.year}
                    </span>
                  </div>
                  <h3 className="mt-3 font-display text-base font-bold text-forest group-hover:text-primary">
                    {pub.title}
                  </h3>
                </div>
                <div className="mt-4 flex items-center gap-1.5 border-t border-border pt-3 text-xs font-semibold text-forest">
                  <FileDown className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                  <span>Open Publication PDF</span>
                </div>
              </a>
            ))}
          </div>
        </Container>
      </Section>

      {/* Section 3: GreenCo Case Studies (#case-studies) */}
      <Section id="case-studies" surface="white" spacing="lg" className="border-t border-border">
        <Container size="wide" className="space-y-8">
          <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <Reveal>
              <SectionHeading
                eyebrow={`Industry Archive (${CASE_STUDIES_DATA.length} Case Studies)`}
                title="GreenCo Rated Unit Case Studies"
                description="Verified technical presentations and implementation journeys from cement, aviation, FMCG, automotive, IT, and chemical leaders."
              />
            </Reveal>

            <div className="relative w-full lg:max-w-sm">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-foreground-muted"
                aria-hidden="true"
              />
              <input
                type="search"
                value={caseQuery}
                onChange={(e) => setCaseQuery(e.target.value)}
                placeholder="Search e.g. ACC, ITC, Godrej, Solar, Water..."
                aria-label="Search GreenCo case studies"
                className="w-full rounded-full border border-border bg-surface-natural py-2.5 pl-10 pr-4 text-sm text-foreground placeholder:text-foreground-muted focus:border-forest focus:bg-white focus:outline-none focus:ring-2 focus:ring-ring"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
            {visibleCases.map((cs) => (
              <a
                key={cs.href}
                href={cs.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group wave-hover-card relative flex items-start gap-3 overflow-hidden rounded-2xl border border-border bg-surface-natural p-4 transition-colors hover:border-primary/40 hover:bg-white"
              >
                <WaveHoverLayer />
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-white text-forest shadow-xs group-hover:bg-forest group-hover:text-white">
                  <FileText className="h-4 w-4" aria-hidden="true" />
                </span>
                <div className="min-w-0 flex-1">
                  <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-primary">
                    {cs.year}
                  </span>
                  <h3 className="mt-0.5 line-clamp-2 text-sm font-semibold text-forest group-hover:text-primary">
                    {cs.title}
                  </h3>
                </div>
                <ExternalLink
                  className="mt-1 h-3.5 w-3.5 shrink-0 text-foreground-muted group-hover:text-forest"
                  aria-hidden="true"
                />
              </a>
            ))}
          </div>

          {!caseQuery.trim() && filteredCases.length > 12 && (
            <div className="flex justify-center pt-2">
              <Button
                type="button"
                variant="outline"
                className="rounded-full"
                onClick={() => setShowAllCases((prev) => !prev)}
              >
                {showAllCases
                  ? 'Show Compact Archive (12)'
                  : `View All ${filteredCases.length} Case Studies`}
              </Button>
            </div>
          )}
        </Container>
      </Section>

      {/* Section 4: CII Certified GreenCo Facilitators (#facilitators) */}
      <Section id="facilitators" surface="natural" spacing="lg" className="border-t border-border">
        <Container size="wide" className="space-y-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <Reveal>
              <SectionHeading
                eyebrow={`Accredited Network (${FACILITATORS_DIRECTORY.length} Facilitators)`}
                title="CII Certified GreenCo Facilitators"
                description="Accredited environmental sustainability consultants qualified by CII-Godrej GBC to handhold plants through GreenCo certification."
              />
            </Reveal>

            <div className="relative w-full lg:max-w-sm">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-foreground-muted"
                aria-hidden="true"
              />
              <input
                type="search"
                value={facilitatorQuery}
                onChange={(e) => setFacilitatorQuery(e.target.value)}
                placeholder="Search by organisation, city, or name..."
                aria-label="Search accredited GreenCo facilitators"
                className="w-full rounded-full border border-border bg-white py-2.5 pl-10 pr-4 text-sm text-foreground placeholder:text-foreground-muted focus:border-forest focus:outline-none focus:ring-2 focus:ring-ring"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
            {RESOURCES_PAGE_DATA.facilitatorRules.map((rule) => (
              <div
                key={rule}
                className="group wave-hover-card relative flex items-start gap-2.5 overflow-hidden rounded-2xl border border-border bg-white p-4 text-xs leading-relaxed text-foreground-secondary"
              >
                <WaveHoverLayer />
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                  aria-hidden="true"
                />
                <span>{rule}</span>
              </div>
            ))}
          </div>

          <div className="overflow-x-auto rounded-2xl border border-border bg-white shadow-xs">
            <table className="w-full min-w-[660px] text-left text-sm">
              <thead className="border-b border-border bg-surface-natural text-xs font-bold uppercase tracking-wider text-forest">
                <tr>
                  <th className="px-4 py-3.5">#</th>
                  <th className="px-4 py-3.5">Organisation</th>
                  <th className="px-4 py-3.5">City</th>
                  <th className="px-4 py-3.5">Certified Facilitator</th>
                  <th className="px-4 py-3.5">Contact</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border text-foreground-secondary">
                {visibleFacilitators.map((person) => (
                  <tr key={`${person.id}-${person.name}`} className="hover:bg-surface-natural/60">
                    <td className="px-4 py-3 font-mono text-xs text-foreground-muted">
                      {person.id}
                    </td>
                    <td className="px-4 py-3 font-semibold text-forest">{person.organisation}</td>
                    <td className="px-4 py-3">{person.location}</td>
                    <td className="px-4 py-3 font-medium text-foreground">
                      <span className="inline-flex items-center gap-1.5">
                        <Users className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                        {person.name}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-xs">
                      <div className="flex flex-col gap-1">
                        {person.email && (
                          <a
                            href={`mailto:${person.email}`}
                            className="inline-flex items-center gap-1.5 hover:text-forest"
                          >
                            <Mail className="h-3 w-3 text-primary" aria-hidden="true" />
                            <span>{person.email}</span>
                          </a>
                        )}
                        {person.phone && (
                          <a
                            href={`tel:${person.phone.replace(/[^+\d]/g, '')}`}
                            className="inline-flex items-center gap-1.5 hover:text-forest"
                          >
                            <Phone className="h-3 w-3 text-primary" aria-hidden="true" />
                            <span>{person.phone}</span>
                          </a>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {!facilitatorQuery.trim() && filteredFacilitators.length > 15 && (
            <div className="flex justify-center pt-2">
              <Button
                type="button"
                variant="outline"
                className="rounded-full"
                onClick={() => setShowAllFacilitators((prev) => !prev)}
              >
                {showAllFacilitators
                  ? 'Show Top 15 Facilitators'
                  : `View All ${filteredFacilitators.length} Certified Facilitators`}
              </Button>
            </div>
          )}
        </Container>
      </Section>

      {/* Section 5: Videos & Press Coverage (#videos) */}
      <Section id="videos" surface="white" spacing="lg" className="border-t border-border">
        <Container size="wide" className="space-y-14">
          <div className="space-y-8">
            <Reveal>
              <SectionHeading
                eyebrow="Multimedia Library"
                title="GreenCo Video Series"
                description="Official CII-GreenCo overview films, rated leader interviews, and industrial sustainability documentaries."
              />
            </Reveal>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {RESOURCES_PAGE_DATA.videos.map((video) => (
                <a
                  key={video.id}
                  href={video.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group wave-hover-card relative overflow-hidden rounded-2xl border border-border bg-surface-natural transition-all hover:-translate-y-0.5 hover:border-forest/40 hover:bg-white hover:shadow-md"
                >
                  <WaveHoverLayer />
                  <div className="relative aspect-video overflow-hidden bg-[#12261A]">
                    <img
                      src={`https://img.youtube.com/vi/${video.id}/hqdefault.jpg`}
                      alt={video.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute inset-0 flex items-center justify-center bg-black/30">
                      <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-forest shadow-lg transition-transform group-hover:scale-110">
                        <Play className="ml-0.5 h-5 w-5 fill-current" aria-hidden="true" />
                      </span>
                    </span>
                  </div>
                  <div className="p-4">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-primary">
                      {video.category}
                    </span>
                    <h3 className="mt-1 font-display text-sm font-bold text-forest group-hover:text-primary">
                      {video.title}
                    </h3>
                  </div>
                </a>
              ))}
            </div>
          </div>

          <div className="space-y-6 border-t border-border pt-12">
            <Reveal>
              <SectionHeading
                eyebrow="Press & Media Archive"
                title="GreenCo in News"
                description="Selected coverage from national business and trade publications."
              />
            </Reveal>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {RESOURCES_PAGE_DATA.mediaCoverage.map((article) => (
                <a
                  key={article.title}
                  href={article.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group wave-hover-card relative flex flex-col justify-between overflow-hidden rounded-2xl border border-border bg-surface-natural p-5 transition-colors hover:border-primary/40 hover:bg-white"
                >
                  <WaveHoverLayer />
                  <div>
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-primary">
                      <Newspaper className="h-3.5 w-3.5" aria-hidden="true" />
                      {article.outlet}
                    </span>
                    <h3 className="mt-2 font-display text-sm font-bold leading-snug text-forest group-hover:text-primary">
                      {article.title}
                    </h3>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-foreground-secondary group-hover:text-forest">
                    Read Article
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </span>
                </a>
              ))}
            </div>
          </div>

          <CTABanner
            variant="forest"
            eyebrow="Need Technical Guidance?"
            title="Connect With CII-GreenCo Specialists"
            description="Reach our Hyderabad team for facilitator onboarding, sector manuals, or enterprise orientation."
            primaryAction={{ label: 'Contact Technical Desk', to: ROUTES.CONTACT }}
            secondaryAction={{ label: 'Explore 2026 Events', to: ROUTES.EVENTS }}
          />
        </Container>
      </Section>
    </>
  );
}
