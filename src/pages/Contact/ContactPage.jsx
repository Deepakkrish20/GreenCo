import { useState } from 'react';
import {
  CheckCircle2,
  ClipboardCheck,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Container } from '@/components/layout/Container';
import { Reveal } from '@/components/animations/Reveal';
import { BotanicalWaveBackdrop } from '@/components/about/AboutVisualBlocks';
import { PortalShowcaseHero } from '@/components/shared/PortalShowcaseHero';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { EXTERNAL_PORTALS } from '@/constants/navigation';
import { MOTION_EASE, MOTION_VIEWPORT } from '@/constants/motion';
import { CONTACT_PAGE_DATA } from '@/data/contact';
import { RATING_PAGE_DATA } from '@/data/rating';

const TENURE_OPTIONS = [
  { id: '3plus', label: '3+ Years (Existing Facility)' },
  { id: '2plus', label: '2–3 Years (New Setup Track)' },
  { id: 'under2', label: '< 2 Years (Pre-Rating Prep)' },
];

const PATHWAY_OPTIONS = [
  { id: 'rating', label: 'Full GreenCo Rating', topic: 'GreenCo Rating Registration' },
  { id: 'lite', label: 'GreenCo Lite (MSME)', topic: 'GreenCo Rating Registration' },
  { id: 'spec', label: 'Zero Waste / Water / Net Zero', topic: 'Decarbonization & Net Zero' },
  {
    id: 'advisory',
    label: 'CBAM / LCA / GHG Advisory',
    topic: 'Carbon Border Adjustment Mechanism (CBAM)',
  },
];

function getReadinessVerdict(tenureId, pathwayId) {
  if (pathwayId === 'advisory') {
    return {
      status: 'Advisory Ready',
      verdict: 'Eligible Immediately for Technical Advisory Consultation',
      guidance:
        'Advisory engagements (LCA, CBAM embedded carbon accounting, GHG inventory, or Climate Risk) require no minimum plant operating tenure.',
      lead: CONTACT_PAGE_DATA.departmentOfficers.find((o) => o.email === 'shiny.samuel@cii.in'),
    };
  }
  if (tenureId === 'under2') {
    return {
      status: 'Prep Track Recommended',
      verdict: 'Recommended: Baseline & Gap Advisory Before Rating Registration',
      guidance:
        'GreenCo rating requires 3 years of operation for existing plants (minimum 2 years of data for new setups). Start with GreenCo orientation and utility metering setup.',
      lead: CONTACT_PAGE_DATA.departmentOfficers.find((o) => o.email === 'shiny.samuel@cii.in'),
    };
  }
  if (tenureId === '2plus') {
    return {
      status: 'New Setup Eligible',
      verdict: 'Eligible Under New Unit / Setup Track (2+ Years Data)',
      guidance:
        'Qualifies for the 3–5 month GreenCo assessment cycle using a 10–25 member CFT and 2 years of verified operational telemetry.',
      lead: CONTACT_PAGE_DATA.departmentOfficers.find((o) => o.email === 'a.sowjanya@cii.in'),
    };
  }
  return {
    status: 'Fully Eligible',
    verdict: 'Eligible for Full CII GreenCo Assessment (3–5 Month Cycle)',
    guidance:
      'Your plant meets the 3-year operational threshold. Proceed to online portal onboarding or request a readiness scoping call with CII-Godrej GBC.',
    lead: CONTACT_PAGE_DATA.departmentOfficers.find((o) => o.email === 'a.sowjanya@cii.in'),
  };
}

/**
 * Contact & Consultation page styled in deep botanical forest & mint featuring a
 * magnetic tilt HQ hero, interactive Facility Readiness Quick Check, and routed officers.
 */
export default function ContactPage() {
  const [searchParams] = useSearchParams();
  const queryService = searchParams.get('service');
  const prefersReducedMotion = useReducedMotion();

  const [selectedTopic, setSelectedTopic] = useState(null);
  const [readiness, setReadiness] = useState({
    tenure: '3plus',
    sector: RATING_PAGE_DATA.eligibleSectors[1],
    pathway: 'rating',
  });
  const [formState, setFormState] = useState({
    name: '',
    organization: '',
    email: '',
    phone: '',
    message: '',
  });
  const [submittedSummary, setSubmittedSummary] = useState(null);

  const activeTopic = selectedTopic ?? queryService ?? CONTACT_PAGE_DATA.inquiryTopics[0];
  const verdict = getReadinessVerdict(readiness.tenure, readiness.pathway);

  const handleSubmit = (event) => {
    event.preventDefault();
    const tenureLabel = TENURE_OPTIONS.find((t) => t.id === readiness.tenure)?.label || '';
    const pathwayLabel = PATHWAY_OPTIONS.find((p) => p.id === readiness.pathway)?.label || '';

    const subject = encodeURIComponent(
      `[GreenCo Inquiry] ${activeTopic} — ${formState.organization}`
    );
    const body = encodeURIComponent(
      [
        `Topic: ${activeTopic}`,
        `Name: ${formState.name}`,
        `Organization: ${formState.organization}`,
        `Email: ${formState.email}`,
        `Phone: ${formState.phone || 'Not provided'}`,
        '',
        'Facility Readiness Context:',
        `- Operational Tenure: ${tenureLabel}`,
        `- Sector: ${readiness.sector}`,
        `- Target Pathway: ${pathwayLabel}`,
        `- Readiness Check Status: ${verdict.status}`,
        '',
        'Message:',
        formState.message,
      ].join('\n')
    );

    setSubmittedSummary({
      topic: activeTopic,
      mailtoHref: `mailto:${CONTACT_PAGE_DATA.headquarters.generalEmail}?subject=${subject}&body=${body}`,
    });
  };

  return (
    <>
      <PortalShowcaseHero
        eyebrow={CONTACT_PAGE_DATA.eyebrow}
        title={CONTACT_PAGE_DATA.title}
        accentLine="Direct access to CII–Sohrabji Godrej GBC assessors, sector leads & training desks."
        description={CONTACT_PAGE_DATA.description}
        breadcrumbLabel="Contact"
        anchors={[
          { label: 'Send Technical Inquiry', href: '#inquiry-form' },
          { label: 'Department Officers', href: '#officers' },
        ]}
        actions={
          <>
            <Button
              asChild
              size="lg"
              className="rounded-full bg-[#C7F9DF] px-6 font-semibold text-[#082D1E] hover:bg-white"
            >
              <a href={EXTERNAL_PORTALS.PORTAL_LOGIN} target="_blank" rel="noopener noreferrer">
                Official Registration Portal
                <ExternalLink className="ml-2 h-4 w-4" aria-hidden="true" />
              </a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="rounded-full border-white/25 bg-transparent px-6 text-white hover:border-[#55E6A0] hover:bg-white/10 hover:text-white"
            >
              <a href="#inquiry-form">Check Facility Readiness</a>
            </Button>
          </>
        }
        spotlightCard={
          <div className="space-y-3">
            <div className="relative overflow-hidden rounded-[22px]">
              <img
                src="/images/hero-sustainable-facility.jpg"
                alt="CII-Sohrabji Godrej Green Business Centre Hyderabad architectural campus"
                className="h-48 w-full object-cover"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#052116] via-transparent to-transparent" />
              <span className="absolute bottom-3 left-3 rounded-full border border-white/20 bg-[#052116]/80 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-widest text-[#7AF0B6]">
                Hyderabad Centre of Excellence
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              <div className="rounded-2xl border border-white/10 bg-white/[0.05] p-3">
                <div className="font-mono text-[10px] uppercase text-[#7AF0B6]">General Desk</div>
                <div className="mt-1 truncate text-xs font-semibold text-white">
                  {CONTACT_PAGE_DATA.headquarters.generalEmail}
                </div>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/[0.05] p-3">
                <div className="font-mono text-[10px] uppercase text-[#7AF0B6]">Advisory Routing</div>
                <div className="mt-1 text-xs font-semibold text-white">
                  {CONTACT_PAGE_DATA.departmentOfficers.length} Specialist Officers
                </div>
              </div>
            </div>
          </div>
        }
      />

      {/* Section 1: Inquiry Form + Interactive Readiness Check + HQ Details */}
      <section
        id="inquiry-form"
        className="relative overflow-hidden bg-surface-natural py-20 sm:py-24"
      >
        <BotanicalWaveBackdrop variant="light" />
        <Container size="wide" className="relative z-10">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            {/* Left Info Column */}
            <Reveal className="space-y-6 lg:col-span-5">
              <div className="space-y-2">
                <span className="inline-block font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-primary">
                  Headquarters
                </span>
                <h2 className="font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
                  {CONTACT_PAGE_DATA.headquarters.title}
                </h2>
                <p className="text-sm leading-relaxed text-foreground-secondary sm:text-base">
                  Institutional Centre of Excellence coordinating GreenCo Rating assessments,
                  forums, and advisory engagements.
                </p>
              </div>

              <div className="space-y-4 rounded-3xl border border-border bg-[#0A3A28] p-7 text-white shadow-xl">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-1 h-4 w-4 shrink-0 text-[#55E6A0]" aria-hidden="true" />
                  <p className="text-sm leading-relaxed text-white/85">
                    {CONTACT_PAGE_DATA.headquarters.address}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="h-4 w-4 shrink-0 text-[#55E6A0]" aria-hidden="true" />
                  <a
                    href={`mailto:${CONTACT_PAGE_DATA.headquarters.generalEmail}`}
                    className="text-sm font-semibold text-[#C7F9DF] transition-colors hover:text-white"
                  >
                    {CONTACT_PAGE_DATA.headquarters.generalEmail}
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="h-4 w-4 shrink-0 text-[#55E6A0]" aria-hidden="true" />
                  <span className="text-sm text-white/85">
                    {CONTACT_PAGE_DATA.headquarters.boardLines}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 lg:grid-cols-1">
                {[
                  {
                    code: '01',
                    title: 'Facility Rating Onboarding',
                    detail: 'Eligibility check, fee guidance & Version 3 documentation calibration.',
                  },
                  {
                    code: '02',
                    title: 'Specialized Certifications',
                    detail: 'Zero Waste to Landfill, Water Neutrality & Net Zero Operational Carbon.',
                  },
                  {
                    code: '03',
                    title: 'Forums & Workshops',
                    detail: 'City chapter memberships, training cohorts & national summits.',
                  },
                ].map((lane) => (
                  <div
                    key={lane.code}
                    className="flex items-start gap-3.5 rounded-2xl border border-border bg-white p-4 shadow-xs"
                  >
                    <span className="rounded-xl bg-surface-mist px-2.5 py-1 font-mono text-xs font-bold text-forest">
                      {lane.code}
                    </span>
                    <div>
                      <h3 className="font-display text-sm font-bold text-foreground">
                        {lane.title}
                      </h3>
                      <p className="mt-0.5 text-xs text-foreground-secondary">{lane.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>

            {/* Right Interactive Readiness Self-Check + Inquiry Composer */}
            <Reveal delay={0.08} className="space-y-6 lg:col-span-7">
              <div className="rounded-3xl border border-border bg-white p-6 shadow-sm sm:p-7">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
                  <div className="flex items-center gap-2">
                    <ClipboardCheck className="h-4 w-4 text-primary" aria-hidden="true" />
                    <h2 className="font-display text-lg font-bold text-forest">
                      Facility Readiness Quick Check
                    </h2>
                  </div>
                  <Badge variant={readiness.tenure === 'under2' ? 'gold' : 'emerald'}>
                    {verdict.status}
                  </Badge>
                </div>

                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <div>
                    <label
                      htmlFor="readiness-tenure"
                      className="block text-[11px] font-bold uppercase tracking-wider text-forest"
                    >
                      Operational Tenure
                    </label>
                    <select
                      id="readiness-tenure"
                      value={readiness.tenure}
                      onChange={(e) => setReadiness({ ...readiness, tenure: e.target.value })}
                      className="mt-1.5 w-full rounded-xl border border-border bg-surface-natural px-3 py-2 text-xs font-medium text-foreground focus:border-forest focus:outline-none focus:ring-2 focus:ring-ring"
                    >
                      {TENURE_OPTIONS.map((opt) => (
                        <option key={opt.id} value={opt.id}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="readiness-sector"
                      className="block text-[11px] font-bold uppercase tracking-wider text-forest"
                    >
                      Industry Sector
                    </label>
                    <select
                      id="readiness-sector"
                      value={readiness.sector}
                      onChange={(e) => setReadiness({ ...readiness, sector: e.target.value })}
                      className="mt-1.5 w-full rounded-xl border border-border bg-surface-natural px-3 py-2 text-xs font-medium text-foreground focus:border-forest focus:outline-none focus:ring-2 focus:ring-ring"
                    >
                      {RATING_PAGE_DATA.eligibleSectors.map((sector) => (
                        <option key={sector} value={sector}>
                          {sector}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="readiness-pathway"
                      className="block text-[11px] font-bold uppercase tracking-wider text-forest"
                    >
                      Target Engagement
                    </label>
                    <select
                      id="readiness-pathway"
                      value={readiness.pathway}
                      onChange={(e) => {
                        const nextPathway = e.target.value;
                        setReadiness({ ...readiness, pathway: nextPathway });
                        const matched = PATHWAY_OPTIONS.find((p) => p.id === nextPathway);
                        if (matched) setSelectedTopic(matched.topic);
                      }}
                      className="mt-1.5 w-full rounded-xl border border-border bg-surface-natural px-3 py-2 text-xs font-medium text-foreground focus:border-forest focus:outline-none focus:ring-2 focus:ring-ring"
                    >
                      {PATHWAY_OPTIONS.map((opt) => (
                        <option key={opt.id} value={opt.id}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={`${verdict.status}-${readiness.pathway}`}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReducedMotion ? undefined : { opacity: 0, y: -4 }}
                    transition={{ duration: 0.2, ease: MOTION_EASE.standard }}
                    role="region"
                    aria-live="polite"
                    className="mt-4 rounded-2xl border border-primary/20 bg-surface-natural p-4 text-xs"
                  >
                    <p className="font-bold text-forest">{verdict.verdict}</p>
                    <p className="mt-1 leading-relaxed text-foreground-secondary">
                      {verdict.guidance}
                    </p>
                    {verdict.lead && (
                      <p className="mt-2 font-medium text-primary">
                        Recommended Officer: {verdict.lead.name} ({verdict.lead.email})
                      </p>
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>

              <form
                onSubmit={handleSubmit}
                className="space-y-5 rounded-3xl border border-border bg-white p-6 shadow-sm sm:p-8"
              >
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-bold uppercase tracking-wider text-forest"
                    >
                      Full Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      placeholder="Your name"
                      className="mt-1.5 w-full rounded-xl border border-border bg-surface-natural px-4 py-2.5 text-sm text-foreground focus:border-forest focus:outline-none focus:ring-2 focus:ring-ring"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-org"
                      className="block text-xs font-bold uppercase tracking-wider text-forest"
                    >
                      Company / Organization *
                    </label>
                    <input
                      id="contact-org"
                      type="text"
                      required
                      value={formState.organization}
                      onChange={(e) => setFormState({ ...formState, organization: e.target.value })}
                      placeholder="Plant or enterprise name"
                      className="mt-1.5 w-full rounded-xl border border-border bg-surface-natural px-4 py-2.5 text-sm text-foreground focus:border-forest focus:outline-none focus:ring-2 focus:ring-ring"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-bold uppercase tracking-wider text-forest"
                    >
                      Work Email *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={formState.email}
                      onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                      placeholder="name@company.com"
                      className="mt-1.5 w-full rounded-xl border border-border bg-surface-natural px-4 py-2.5 text-sm text-foreground focus:border-forest focus:outline-none focus:ring-2 focus:ring-ring"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-xs font-bold uppercase tracking-wider text-forest"
                    >
                      Phone Number
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={formState.phone}
                      onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                      placeholder="+91 ..."
                      className="mt-1.5 w-full rounded-xl border border-border bg-surface-natural px-4 py-2.5 text-sm text-foreground focus:border-forest focus:outline-none focus:ring-2 focus:ring-ring"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-topic"
                    className="block text-xs font-bold uppercase tracking-wider text-forest"
                  >
                    Area of Inquiry
                  </label>
                  <select
                    id="contact-topic"
                    value={activeTopic}
                    onChange={(e) => setSelectedTopic(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-border bg-surface-natural px-4 py-2.5 text-sm text-foreground focus:border-forest focus:outline-none focus:ring-2 focus:ring-ring"
                  >
                    {!CONTACT_PAGE_DATA.inquiryTopics.includes(activeTopic) && (
                      <option value={activeTopic}>{activeTopic}</option>
                    )}
                    {CONTACT_PAGE_DATA.inquiryTopics.map((topic) => (
                      <option key={topic} value={topic}>
                        {topic}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-bold uppercase tracking-wider text-forest"
                  >
                    Facility & Query Details *
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    placeholder="Share facility location, sector, operational tenure, or support needed..."
                    className="mt-1.5 w-full rounded-xl border border-border bg-surface-natural px-4 py-2.5 text-sm text-foreground focus:border-forest focus:outline-none focus:ring-2 focus:ring-ring"
                  />
                </div>

                <Button
                  type="submit"
                  size="lg"
                  className="w-full rounded-full bg-[#0A3A28] hover:bg-primary sm:w-auto"
                >
                  <Send className="mr-2 h-4 w-4" aria-hidden="true" />
                  Prepare Email Dispatch to CII-GreenCo
                </Button>

                {submittedSummary && (
                  <div
                    role="status"
                    className="rounded-2xl border border-primary/30 bg-surface-mist p-4 text-sm text-forest"
                  >
                    <p className="flex items-center gap-2 font-bold">
                      <CheckCircle2 className="h-4 w-4 text-primary" aria-hidden="true" />
                      Inquiry Prepared for {submittedSummary.topic}
                    </p>
                    <p className="mt-1 text-xs text-foreground-secondary">
                      Click below to launch your mail client pre-addressed to{' '}
                      <strong>{CONTACT_PAGE_DATA.headquarters.generalEmail}</strong>:
                    </p>
                    <a
                      href={submittedSummary.mailtoHref}
                      className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-forest px-4 py-2 text-xs font-semibold text-white hover:bg-primary"
                    >
                      <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                      Open Email Client
                    </a>
                  </div>
                )}
              </form>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Section 2: Deep Forest Direct CII-Godrej GBC Departmental Officers */}
      <section id="officers" className="relative overflow-hidden bg-[#082E20] py-20 text-white sm:py-24">
        <BotanicalWaveBackdrop variant="dark" />
        <Container size="wide" className="relative z-10 space-y-10">
          <Reveal className="max-w-2xl space-y-2">
            <span className="inline-block font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#55E6A0]">
              Direct Contacts
            </span>
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              CII-Sohrabji Godrej GBC Department Leads
            </h2>
            <p className="text-sm leading-relaxed text-white/75 sm:text-base">
              Reach domain leads directly for Marketing, Rating & Forums, Advisory Projects, or
              E-Learning & Events.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {CONTACT_PAGE_DATA.departmentOfficers.map((officer, idx) => (
              <motion.div
                key={`${officer.area}-${officer.email}`}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={MOTION_VIEWPORT}
                transition={{ duration: 0.45, delay: (idx % 3) * 0.06, ease: MOTION_EASE.standard }}
                whileHover={prefersReducedMotion ? undefined : { y: -4 }}
                className="flex flex-col justify-between rounded-3xl border border-white/15 bg-white/[0.06] p-6 backdrop-blur-md transition-colors hover:border-[#55E6A0]/50 hover:bg-white/[0.1]"
              >
                <div>
                  <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#55E6A0]">
                    {officer.area}
                  </span>
                  <h3 className="mt-2 font-display text-lg font-bold text-white">{officer.name}</h3>
                  <p className="mt-0.5 text-xs text-white/70">{officer.role}</p>
                </div>

                <div className="mt-5 space-y-2 border-t border-white/10 pt-4 text-xs text-white/85">
                  <a
                    href={`mailto:${officer.email}`}
                    className="flex items-center gap-2 transition-colors hover:text-[#7AF0B6]"
                  >
                    <Mail className="h-3.5 w-3.5 text-[#55E6A0]" aria-hidden="true" />
                    <span>{officer.email}</span>
                  </a>
                  <a
                    href={`tel:${officer.phone.replace(/[^+\d]/g, '')}`}
                    className="flex items-center gap-2 transition-colors hover:text-[#7AF0B6]"
                  >
                    <Phone className="h-3.5 w-3.5 text-[#55E6A0]" aria-hidden="true" />
                    <span>{officer.phone}</span>
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
