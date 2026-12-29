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
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'motion/react';
import { Container } from '@/components/layout/Container';
import { Reveal } from '@/components/animations/Reveal';
import { BotanicalWaveBackdrop } from '@/components/about/AboutVisualBlocks';
import { PortalShowcaseHero } from '@/components/shared/PortalShowcaseHero';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { EXTERNAL_PORTALS } from '@/constants/navigation';
import { MOTION_EASE, MOTION_VIEWPORT } from '@/constants/motion';
import { ROUTES } from '@/constants/routes';
import {
  CASE_STUDIES_DATA,
  FACILITATORS_DIRECTORY,
  RESOURCES_PAGE_DATA,
} from '@/data/resources';

/**
 * Resources Knowledge Hub styled in deep botanical forest & mint featuring Version 3
 * Reference Guides, Publications (#publications), 128 Searchable Case Studies (#case-studies),
 * 135 Accredited Facilitators (#facilitators), and Official Video Series & Media (#videos).
 */
export default function ResourcesPage() {
  const [caseQuery, setCaseQuery] = useState('');
  const [showAllCases, setShowAllCases] = useState(false);
  const [facilitatorQuery, setFacilitatorQuery] = useState('');
  const [showAllFacilitators, setShowAllFacilitators] = useState(false);
  const prefersReducedMotion = useReducedMotion();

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
      <PortalShowcaseHero
        eyebrow={RESOURCES_PAGE_DATA.eyebrow}
        title={RESOURCES_PAGE_DATA.title}
        accentLine="Version 3 manuals, annual reports, 128 case studies & 135 certified facilitators."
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
          <>
            <Button
              asChild
              size="lg"
              className="rounded-full bg-[#C7F9DF] px-6 font-semibold text-[#082D1E] hover:bg-white"
            >
              <a href={EXTERNAL_PORTALS.ELEARNING} target="_blank" rel="noopener noreferrer">
                Open CII E-Learning Portal
                <ExternalLink className="ml-2 h-4 w-4" aria-hidden="true" />
              </a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="rounded-full border-white/25 bg-transparent px-6 text-white hover:border-[#55E6A0] hover:bg-white/10 hover:text-white"
            >
              <a href="#case-studies">Browse {CASE_STUDIES_DATA.length} Case Studies</a>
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
                aria-label="Ecological sustainability research and GreenCo resources"
                className="h-44 w-full object-cover"
              >
                <source src="/media/greenco-forest.mp4" type="video/mp4" />
              </video>
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#052116] via-transparent to-transparent" />
              <span className="absolute bottom-3 left-3 rounded-full border border-white/20 bg-[#052116]/80 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-widest text-[#7AF0B6]">
                Knowledge Repository
              </span>
            </div>
            <div className="grid grid-cols-3 gap-2 text-center">
              {[
                { value: `${CASE_STUDIES_DATA.length}`, label: 'Case Studies' },
                { value: `${FACILITATORS_DIRECTORY.length}`, label: 'Facilitators' },
                { value: '2018–25', label: 'Publications' },
              ].map((s) => (
                <div
                  key={s.label}
                  className="rounded-2xl border border-white/10 bg-white/[0.05] p-2.5"
                >
                  <div className="font-display text-base font-extrabold text-[#55E6A0]">
                    {s.value}
                  </div>
                  <div className="text-[10px] text-white/75">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        }
      />

      {/* Section 1: Reference Guides (#guides) */}
      <section id="guides" className="relative overflow-hidden bg-white py-20 sm:py-24">
        <Container size="wide" className="space-y-10">
          <Reveal className="max-w-2xl space-y-2">
            <span className="inline-block font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-primary">
              Technical Manuals
            </span>
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
              Reference Guides & Official Handbooks
            </h2>
            <p className="text-sm leading-relaxed text-foreground-secondary sm:text-base">
              Essential Version 3 technical handbooks, enrollment forms, and facilitator qualification
              standards.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {RESOURCES_PAGE_DATA.referenceGuides.map((guide, idx) => (
              <motion.a
                key={guide.title}
                href={guide.href}
                target="_blank"
                rel="noopener noreferrer"
                initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={MOTION_VIEWPORT}
                transition={{ duration: 0.4, delay: idx * 0.05, ease: MOTION_EASE.standard }}
                whileHover={prefersReducedMotion ? undefined : { y: -4 }}
                className="group flex flex-col justify-between rounded-3xl border border-border bg-surface-natural p-6 transition-all hover:border-primary/40 hover:bg-white hover:shadow-lg"
              >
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
              </motion.a>
            ))}
          </div>
        </Container>
      </section>

      {/* Section 2: Deep Forest Publications & Annual Reports (#publications) */}
      <section
        id="publications"
        className="relative overflow-hidden bg-[#082E20] py-20 text-white sm:py-24"
      >
        <BotanicalWaveBackdrop variant="dark" />
        <Container size="wide" className="relative z-10 space-y-10">
          <Reveal className="max-w-2xl space-y-2">
            <span className="inline-block font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#55E6A0]">
              Reports & Compendiums
            </span>
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              GreenCo Publications & Annual Reports (2018–2025)
            </h2>
            <p className="text-sm leading-relaxed text-white/75 sm:text-base">
              Official CII-GreenCo annual reports, net-zero milestones, and sectoral sustainability
              compendiums.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {RESOURCES_PAGE_DATA.publications.map((pub, idx) => (
              <motion.a
                key={pub.title}
                href={pub.href}
                target="_blank"
                rel="noopener noreferrer"
                initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={MOTION_VIEWPORT}
                transition={{ duration: 0.4, delay: (idx % 3) * 0.05, ease: MOTION_EASE.standard }}
                whileHover={prefersReducedMotion ? undefined : { y: -4 }}
                className="group flex flex-col justify-between rounded-3xl border border-white/15 bg-white/[0.06] p-6 backdrop-blur-md transition-colors hover:border-[#55E6A0]/50 hover:bg-white/[0.1]"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#55E6A0]">
                      <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                      {pub.tag}
                    </span>
                    <span className="font-mono text-xs font-bold text-white/60">{pub.year}</span>
                  </div>
                  <h3 className="mt-3 font-display text-base font-bold text-white group-hover:text-[#C7F9DF]">
                    {pub.title}
                  </h3>
                </div>
                <div className="mt-5 flex items-center gap-1.5 border-t border-white/10 pt-3 text-xs font-semibold text-[#7AF0B6]">
                  <FileDown className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Open Publication PDF</span>
                </div>
              </motion.a>
            ))}
          </div>
        </Container>
      </section>

      {/* Section 3: GreenCo Case Studies (#case-studies) */}
      <section
        id="case-studies"
        className="relative overflow-hidden border-t border-border bg-white py-20 sm:py-24"
      >
        <Container size="wide" className="space-y-8">
          <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <Reveal className="max-w-2xl space-y-2">
              <span className="inline-block font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-primary">
                Industry Archive ({CASE_STUDIES_DATA.length} Case Studies)
              </span>
              <h2 className="font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
                GreenCo Rated Unit Case Studies
              </h2>
              <p className="text-sm leading-relaxed text-foreground-secondary sm:text-base">
                Verified technical presentations and implementation journeys from cement, aviation,
                FMCG, automotive, IT, and chemical leaders.
              </p>
            </Reveal>

            <div className="relative w-full lg:max-w-sm">
              <Search
                className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
                aria-hidden="true"
              />
              <input
                type="search"
                value={caseQuery}
                onChange={(e) => setCaseQuery(e.target.value)}
                placeholder="Search e.g. ACC, ITC, Godrej, Solar, Water..."
                aria-label="Search GreenCo case studies"
                className="w-full rounded-full border border-border bg-surface-natural py-2.5 pl-10 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:border-forest focus:bg-white focus:outline-none focus:ring-2 focus:ring-ring"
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
                className="group flex items-start gap-3 rounded-2xl border border-border bg-surface-natural p-4 transition-all hover:border-primary/40 hover:bg-white hover:shadow-md"
              >
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-white text-forest shadow-xs group-hover:bg-[#0A3A28] group-hover:text-[#7AF0B6]">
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
                  className="mt-1 h-3.5 w-3.5 shrink-0 text-muted-foreground group-hover:text-forest"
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
      </section>

      {/* Section 4: CII Certified GreenCo Facilitators (#facilitators) */}
      <section
        id="facilitators"
        className="relative overflow-hidden border-t border-border bg-surface-natural py-20 sm:py-24"
      >
        <BotanicalWaveBackdrop variant="light" />
        <Container size="wide" className="relative z-10 space-y-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <Reveal className="max-w-2xl space-y-2">
              <span className="inline-block font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-primary">
                Accredited Network ({FACILITATORS_DIRECTORY.length} Facilitators)
              </span>
              <h2 className="font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
                CII Certified GreenCo Facilitators
              </h2>
              <p className="text-sm leading-relaxed text-foreground-secondary sm:text-base">
                Accredited environmental sustainability consultants qualified by CII-Godrej GBC to
                handhold plants through GreenCo certification.
              </p>
            </Reveal>

            <div className="relative w-full lg:max-w-sm">
              <Search
                className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
                aria-hidden="true"
              />
              <input
                type="search"
                value={facilitatorQuery}
                onChange={(e) => setFacilitatorQuery(e.target.value)}
                placeholder="Search by organisation, city, or name..."
                aria-label="Search accredited GreenCo facilitators"
                className="w-full rounded-full border border-border bg-white py-2.5 pl-10 pr-4 text-sm text-foreground shadow-xs placeholder:text-muted-foreground focus:border-forest focus:outline-none focus:ring-2 focus:ring-ring"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
            {RESOURCES_PAGE_DATA.facilitatorRules.map((rule) => (
              <div
                key={rule}
                className="flex items-start gap-2.5 rounded-2xl border border-border bg-white p-4 text-xs leading-relaxed text-foreground-secondary shadow-xs"
              >
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                  aria-hidden="true"
                />
                <span>{rule}</span>
              </div>
            ))}
          </div>

          <div className="overflow-x-auto rounded-3xl border border-border bg-white shadow-sm">
            <table className="w-full min-w-[660px] text-left text-sm">
              <thead className="border-b border-border bg-[#0A3A28] text-xs font-bold uppercase tracking-wider text-[#C7F9DF]">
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
                  <tr key={`${person.id}-${person.name}`} className="hover:bg-surface-mist/50">
                    <td className="px-4 py-3 font-mono text-xs text-muted-foreground">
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
                className="rounded-full bg-white"
                onClick={() => setShowAllFacilitators((prev) => !prev)}
              >
                {showAllFacilitators
                  ? 'Show Top 15 Facilitators'
                  : `View All ${filteredFacilitators.length} Certified Facilitators`}
              </Button>
            </div>
          )}
        </Container>
      </section>

      {/* Section 5: Deep Forest Videos & Press Coverage (#videos) */}
      <section id="videos" className="relative overflow-hidden bg-[#082E20] py-20 text-white sm:py-24">
        <BotanicalWaveBackdrop variant="dark" />
        <Container size="wide" className="relative z-10 space-y-14">
          <div className="space-y-8">
            <Reveal className="max-w-2xl space-y-2">
              <span className="inline-block font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#55E6A0]">
                Multimedia Library
              </span>
              <h2 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                GreenCo Video Series
              </h2>
              <p className="text-sm leading-relaxed text-white/75 sm:text-base">
                Official CII-GreenCo overview films, rated leader interviews, and industrial
                sustainability documentaries.
              </p>
            </Reveal>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {RESOURCES_PAGE_DATA.videos.map((video) => (
                <a
                  key={video.id}
                  href={video.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group overflow-hidden rounded-3xl border border-white/15 bg-white/[0.06] backdrop-blur-md transition-all hover:-translate-y-1 hover:border-[#55E6A0]/55"
                >
                  <div className="relative aspect-video overflow-hidden bg-[#052116]">
                    <img
                      src={`https://img.youtube.com/vi/${video.id}/hqdefault.jpg`}
                      alt={video.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute inset-0 flex items-center justify-center bg-black/30">
                      <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#C7F9DF] text-[#082D1E] shadow-lg transition-transform group-hover:scale-110">
                        <Play className="ml-0.5 h-5 w-5 fill-current" aria-hidden="true" />
                      </span>
                    </span>
                  </div>
                  <div className="p-5">
                    <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#55E6A0]">
                      {video.category}
                    </span>
                    <h3 className="mt-1 font-display text-sm font-bold text-white group-hover:text-[#C7F9DF]">
                      {video.title}
                    </h3>
                  </div>
                </a>
              ))}
            </div>
          </div>

          <div className="space-y-6 border-t border-white/10 pt-12">
            <Reveal className="max-w-2xl space-y-2">
              <span className="inline-block font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#55E6A0]">
                Press & Media Archive
              </span>
              <h2 className="font-display text-2xl font-extrabold text-white sm:text-3xl">
                GreenCo in News
              </h2>
              <p className="text-sm text-white/75">
                Selected coverage from national business and trade publications.
              </p>
            </Reveal>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {RESOURCES_PAGE_DATA.mediaCoverage.map((article) => (
                <a
                  key={article.title}
                  href={article.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col justify-between rounded-2xl border border-white/15 bg-white/[0.06] p-5 backdrop-blur-sm transition-colors hover:border-[#55E6A0]/50 hover:bg-white/[0.1]"
                >
                  <div>
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-wider text-[#55E6A0]">
                      <Newspaper className="h-3.5 w-3.5" aria-hidden="true" />
                      {article.outlet}
                    </span>
                    <h3 className="mt-2 font-display text-sm font-bold leading-snug text-white group-hover:text-[#C7F9DF]">
                      {article.title}
                    </h3>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#7AF0B6]">
                    Read Article
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </span>
                </a>
              ))}
            </div>
          </div>

          <div className="flex flex-col justify-between gap-6 rounded-3xl border border-white/15 bg-white/[0.05] p-8 backdrop-blur-md lg:flex-row lg:items-center lg:p-10">
            <div className="max-w-2xl space-y-2">
              <span className="inline-block font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#55E6A0]">
                Need Technical Guidance?
              </span>
              <h2 className="font-display text-2xl font-extrabold text-white sm:text-3xl">
                Connect With CII-GreenCo Specialists
              </h2>
              <p className="text-sm text-white/75 sm:text-base">
                Reach our Hyderabad team for facilitator onboarding, sector manuals, or enterprise
                orientation.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button
                asChild
                size="lg"
                className="rounded-full bg-[#C7F9DF] px-6 font-semibold text-[#082D1E] hover:bg-white"
              >
                <Link to={ROUTES.CONTACT}>Contact Technical Desk</Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="rounded-full border-white/30 bg-transparent px-6 text-white hover:border-[#55E6A0] hover:bg-white/10 hover:text-white"
              >
                <Link to={ROUTES.EVENTS}>Explore 2026 Events</Link>
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
