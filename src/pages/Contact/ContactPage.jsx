import { useState } from 'react';
import { CheckCircle2, ExternalLink, Mail, MapPin, Phone, Send } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import { Container } from '@/components/layout/Container';
import { Section } from '@/components/layout/Section';
import { Reveal } from '@/components/animations/Reveal';
import { SectionHeading } from '@/components/sections/SectionHeading';
import { PageHeader } from '@/components/shared/PageHeader';
import { WaveHoverLayer } from '@/components/shared/WaveHoverLayer';
import { Button } from '@/components/ui/Button';
import { EXTERNAL_PORTALS } from '@/constants/navigation';
import { CONTACT_PAGE_DATA } from '@/data/contact';

/**
 * Contact page featuring verified CII-Godrej GBC Hyderabad headquarters details,
 * departmental officer directory, and a pre-fillable inquiry composer that opens
 * a formatted email dispatch to greenco.gbc@cii.in.
 */
export default function ContactPage() {
  const [searchParams] = useSearchParams();
  const queryService = searchParams.get('service');

  const [selectedTopic, setSelectedTopic] = useState(null);
  const [formState, setFormState] = useState({
    name: '',
    organization: '',
    email: '',
    phone: '',
    message: '',
  });
  const [submittedSummary, setSubmittedSummary] = useState(null);

  const activeTopic = selectedTopic ?? queryService ?? CONTACT_PAGE_DATA.inquiryTopics[0];

  const handleSubmit = (event) => {
    event.preventDefault();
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

            {/* Right Interactive Inquiry Composer */}
            <Reveal delay={0.08} className="lg:col-span-7">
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
