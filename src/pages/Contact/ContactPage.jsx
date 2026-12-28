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
import { Container } from '@/components/layout/Container';
import { Section } from '@/components/layout/Section';
import { Reveal } from '@/components/animations/Reveal';
import { SectionHeading } from '@/components/sections/SectionHeading';
import { PageHeader } from '@/components/shared/PageHeader';
import { WaveHoverLayer } from '@/components/shared/WaveHoverLayer';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { EXTERNAL_PORTALS } from '@/constants/navigation';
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
 * Contact & Consultation page featuring a Facility Readiness Self-Check, verified
 * CII-Godrej GBC headquarters details, departmental routing, and email dispatch composer.
 */
export default function ContactPage() {
  const [searchParams] = useSearchParams();
  const queryService = searchParams.get('service');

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
      <PageHeader
        eyebrow={CONTACT_PAGE_DATA.eyebrow}
        title={CONTACT_PAGE_DATA.title}
        description={CONTACT_PAGE_DATA.description}
        breadcrumbLabel="Contact"
        anchors={[
          { label: 'Send Technical Inquiry', href: '#inquiry-form' },
          { label: 'Department Officers', href: '#officers' },
        ]}
        actions={
          <Button asChild size="lg" variant="secondary" className="rounded-full">
            <a href={EXTERNAL_PORTALS.PORTAL_LOGIN} target="_blank" rel="noopener noreferrer">
              Official Registration Portal
              <ExternalLink className="ml-1.5 h-4 w-4" aria-hidden="true" />
            </a>
          </Button>
        }
      />

      {/* Section 1: Inquiry Form + HQ Details */}
      <Section id="inquiry-form" surface="white" spacing="lg">
        <Container size="wide">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            {/* Left Info Column */}
            <Reveal className="space-y-6 lg:col-span-5">
              <SectionHeading
                eyebrow="Headquarters"
                title={CONTACT_PAGE_DATA.headquarters.title}
                description="Institutional Centre of Excellence coordinating GreenCo Rating assessments, forums, and advisory engagements."
              />

              <div className="group wave-hover-card relative space-y-4 overflow-hidden rounded-3xl border border-border bg-[#12261A] p-6 text-white sm:p-7">
                <WaveHoverLayer tone="dark" />
                <div className="flex items-start gap-3">
                  <MapPin className="mt-1 h-4 w-4 shrink-0 text-[#4ADE80]" aria-hidden="true" />
                  <p className="text-sm leading-relaxed text-white/85">
                    {CONTACT_PAGE_DATA.headquarters.address}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="h-4 w-4 shrink-0 text-[#4ADE80]" aria-hidden="true" />
                  <a
                    href={`mailto:${CONTACT_PAGE_DATA.headquarters.generalEmail}`}
                    className="text-sm font-semibold text-white hover:text-[#4ADE80]"
                  >
                    {CONTACT_PAGE_DATA.headquarters.generalEmail}
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="h-4 w-4 shrink-0 text-[#4ADE80]" aria-hidden="true" />
                  <span className="text-sm text-white/85">
                    {CONTACT_PAGE_DATA.headquarters.boardLines}
                  </span>
                </div>
              </div>
            </Reveal>

            {/* Right Interactive Readiness Self-Check + Inquiry Composer */}
            <Reveal delay={0.08} className="space-y-6 lg:col-span-7">
              <div className="rounded-3xl border border-border bg-white p-6 shadow-xs sm:p-7">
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

                <div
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
                </div>
              </div>

              <form
                onSubmit={handleSubmit}
                className="space-y-5 rounded-3xl border border-border bg-surface-natural p-6 sm:p-8"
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
                      className="mt-1.5 w-full rounded-xl border border-border bg-white px-4 py-2.5 text-sm text-foreground focus:border-forest focus:outline-none focus:ring-2 focus:ring-ring"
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
                      className="mt-1.5 w-full rounded-xl border border-border bg-white px-4 py-2.5 text-sm text-foreground focus:border-forest focus:outline-none focus:ring-2 focus:ring-ring"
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
                      className="mt-1.5 w-full rounded-xl border border-border bg-white px-4 py-2.5 text-sm text-foreground focus:border-forest focus:outline-none focus:ring-2 focus:ring-ring"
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
                      className="mt-1.5 w-full rounded-xl border border-border bg-white px-4 py-2.5 text-sm text-foreground focus:border-forest focus:outline-none focus:ring-2 focus:ring-ring"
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
                    className="mt-1.5 w-full rounded-xl border border-border bg-white px-4 py-2.5 text-sm text-foreground focus:border-forest focus:outline-none focus:ring-2 focus:ring-ring"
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
                    className="mt-1.5 w-full rounded-xl border border-border bg-white px-4 py-2.5 text-sm text-foreground focus:border-forest focus:outline-none focus:ring-2 focus:ring-ring"
                  />
                </div>

                <Button type="submit" size="lg" className="w-full rounded-full sm:w-auto">
                  <Send className="mr-2 h-4 w-4" aria-hidden="true" />
                  Prepare Email Dispatch to CII-GreenCo
                </Button>

                {submittedSummary && (
                  <div
                    role="status"
                    className="rounded-2xl border border-primary/30 bg-white p-4 text-sm text-forest"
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
      </Section>

      {/* Section 2: Direct CII-Godrej GBC Departmental Officers */}
      <Section id="officers" surface="natural" spacing="lg" className="border-t border-border">
        <Container size="wide" className="space-y-10">
          <Reveal>
            <SectionHeading
              eyebrow="Direct Contacts"
              title="CII-Sohrabji Godrej GBC Department Leads"
              description="Reach domain leads directly for Marketing, Rating & Forums, Advisory Projects, or E-Learning & Events."
            />
          </Reveal>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {CONTACT_PAGE_DATA.departmentOfficers.map((officer) => (
              <div
                key={`${officer.area}-${officer.email}`}
                className="group wave-hover-card relative overflow-hidden rounded-2xl border border-border bg-white p-6 shadow-xs"
              >
                <WaveHoverLayer />
                <span className="text-[11px] font-bold uppercase tracking-wider text-primary">
                  {officer.area}
                </span>
                <h3 className="mt-1.5 font-display text-lg font-bold text-forest">
                  {officer.name}
                </h3>
                <p className="text-xs text-foreground-secondary">{officer.role}</p>

                <div className="mt-4 space-y-2 border-t border-border pt-4 text-xs text-foreground-secondary">
                  <a
                    href={`mailto:${officer.email}`}
                    className="flex items-center gap-2 hover:text-forest"
                  >
                    <Mail className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                    <span>{officer.email}</span>
                  </a>
                  <a
                    href={`tel:${officer.phone.replace(/[^+\d]/g, '')}`}
                    className="flex items-center gap-2 hover:text-forest"
                  >
                    <Phone className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                    <span>{officer.phone}</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
}
