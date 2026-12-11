import { ArrowRight, Award, CheckCircle2, Clock, ExternalLink, FileDown, ShieldCheck, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Container } from '@/components/layout/Container';
import { Section } from '@/components/layout/Section';
import { Reveal } from '@/components/animations/Reveal';
import { StaggerGroup, StaggerItem } from '@/components/animations/StaggerGroup';
import { CTABanner } from '@/components/sections/CTABanner';
import { SectionHeading } from '@/components/sections/SectionHeading';
import { PageHeader } from '@/components/shared/PageHeader';
import { WaveHoverLayer } from '@/components/shared/WaveHoverLayer';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { EXTERNAL_PORTALS } from '@/constants/navigation';
import { ROUTES } from '@/constants/routes';
import {
  CERTIFICATIONS_AND_SERVICES_DATA,
  NATIONAL_SCORECARD_DATA,
  RATING_FRAMEWORK_DATA,
} from '@/data/home';
import { RATING_PAGE_DATA } from '@/data/rating';

/**
 * GreenCo Rating System page consolidating 10 evaluation parameters (1,000 pts),
 * Specialized Certifications (#certifications), 6-step Certification Process (#process),
 * Enterprise Benefits & National Scorecard (#scorecard), and State MoUs (#programs).
 */
export default function RatingPage() {
  const { recognitionTiers, process, benefits, eligibleSectors, statePrograms } = RATING_PAGE_DATA;

  return (
    <>
      <PageHeader
        eyebrow={RATING_PAGE_DATA.eyebrow}
        title={RATING_PAGE_DATA.title}
        description={RATING_PAGE_DATA.description}
        breadcrumbLabel="Rating System"
        anchors={[
          { label: '10 Evaluation Parameters', href: '#framework' },
          { label: 'Certification Process', href: '#process' },
          { label: 'Specialized Certifications', href: '#certifications' },
          { label: 'Benefits & Scorecard', href: '#scorecard' },
          { label: 'RSPCB & KSPCB Programs', href: '#programs' },
        ]}
        actions={
          <Button asChild size="lg" variant="secondary" className="rounded-full">
            <a href={EXTERNAL_PORTALS.PORTAL_LOGIN} target="_blank" rel="noopener noreferrer">
              Apply on GreenCo Portal
              <ExternalLink className="ml-1.5 h-4 w-4" aria-hidden="true" />
            </a>
          </Button>
        }
      />

      {/* Section 1: 10 Parameters & Recognition Tiers */}
      <Section id="framework" surface="white" spacing="lg">
        <Container size="wide" className="space-y-12">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <Reveal>
              <SectionHeading
                eyebrow={RATING_FRAMEWORK_DATA.eyebrow}
                title="Holistic Parameters • 1,000 Points"
                description={RATING_FRAMEWORK_DATA.description}
              />
            </Reveal>
            <div className="flex flex-wrap gap-2">
              {recognitionTiers.map((item) => (
                <span
                  key={item.tier}
                  className={`rounded-full border px-3.5 py-1.5 text-xs font-bold ${item.badge}`}
                >
                  {item.tier} • {item.threshold}
                </span>
              ))}
            </div>
          </div>

          <StaggerGroup className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {RATING_FRAMEWORK_DATA.parameters.map((param, idx) => (
              <StaggerItem key={param.name}>
                <div className="group wave-hover-card relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-border bg-surface-natural p-5 transition-all hover:border-primary/40 hover:bg-white hover:shadow-sm">
                  <WaveHoverLayer />
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-bold text-primary">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <Badge variant="mint">{param.points} pts</Badge>
                    </div>
                    <h3 className="mt-3 font-display text-base font-bold leading-snug text-forest">
                      {param.name}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-foreground-secondary">
                      {param.focus}
                    </p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </Container>
      </Section>

      {/* Section 2: 6-Stage Certification Process (#process) */}
      <Section id="process" surface="natural" spacing="lg" className="border-t border-border">
        <Container size="wide" className="space-y-12">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <Reveal>
              <SectionHeading
                eyebrow={process.eyebrow}
                title={process.title}
                description="Structured pathway combining capacity-building training, engineering handholding, and independent expert verification."
              />
            </Reveal>

            <div className="flex flex-wrap gap-3 text-xs font-semibold">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-white px-4 py-2 text-forest">
                <Clock className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                {process.timeline}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-white px-4 py-2 text-forest">
                <Users className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                {process.teamRequirement}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {process.steps.map((stage) => (
              <div
                key={stage.step}
                className="group wave-hover-card relative flex flex-col justify-between overflow-hidden rounded-2xl border border-border bg-white p-6 shadow-xs"
              >
                <WaveHoverLayer />
                <div>
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-forest font-mono text-xs font-bold text-white">
                    {stage.step}
                  </span>
                  <h3 className="mt-4 font-display text-lg font-bold text-forest">{stage.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-foreground-secondary">
                    {stage.summary}
                  </p>
                  <ul className="mt-4 space-y-2 border-t border-border pt-4 text-xs text-foreground-secondary">
                    {stage.details.map((detail) => (
                      <li key={detail} className="flex items-start gap-2">
                        <CheckCircle2
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary"
                          aria-hidden="true"
                        />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>

          {/* 11 Training Modules Bar */}
          <div className="rounded-3xl border border-border bg-white p-6 sm:p-8">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-widest text-primary">
                  Step 02 Curriculum
                </span>
                <h3 className="mt-1 font-display text-xl font-bold text-forest">
                  2-Day GreenCo Training Program Modules (11 Modules)
                </h3>
              </div>
              <Badge variant="forest">{process.validity}</Badge>
            </div>
            <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
              {process.trainingModules.map((mod, idx) => (
                <div
                  key={mod}
                  className="flex items-center gap-2.5 rounded-xl border border-border bg-surface-natural px-3.5 py-2.5 text-xs font-medium text-foreground"
                >
                  <span className="font-mono font-bold text-primary">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span>{mod}</span>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      {/* Section 3: Specialized Certifications & Advisory (#certifications) */}
      <Section id="certifications" surface="white" spacing="lg" className="border-t border-border">
        <Container size="wide" className="space-y-10">
          <Reveal>
            <SectionHeading
              eyebrow={CERTIFICATIONS_AND_SERVICES_DATA.certificationsEyebrow}
              title={CERTIFICATIONS_AND_SERVICES_DATA.certificationsTitle}
              description="Targeted CII-GreenCo environmental certifications and deep technical advisory mandates for industrial plants and service campuses."
            />
          </Reveal>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {CERTIFICATIONS_AND_SERVICES_DATA.certifications.map((cert) => (
              <div
                key={cert.title}
                className="group wave-hover-card relative flex flex-col justify-between overflow-hidden rounded-2xl border border-border bg-surface-natural p-6"
              >
                <WaveHoverLayer />
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#DCFCE7] px-3 py-1 text-[11px] font-bold text-[#14532D]">
                    <Award className="h-3.5 w-3.5" aria-hidden="true" />
                    {cert.tier}
                  </span>
                  <h3 className="mt-4 font-display text-xl font-bold text-forest">{cert.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-foreground-secondary">
                    {cert.description}
                  </p>
                </div>
                <div className="mt-6 pt-4">
                  <Link
                    to={`${ROUTES.CONTACT}?service=${encodeURIComponent(cert.title)}`}
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-primary hover:text-forest"
                  >
                    <span>Inquire for Facility Certification</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* Section 4: Benefits, National Scorecard & Sectors (#scorecard) */}
      <Section id="scorecard" surface="natural" spacing="lg" className="border-t border-border">
        <Container size="wide" className="space-y-12">
          <Reveal>
            <SectionHeading
              eyebrow={benefits.eyebrow}
              title={benefits.title}
              description="Measured environmental and cost savings verified across GreenCo-rated units across India."
            />
          </Reveal>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {NATIONAL_SCORECARD_DATA.metrics.map((metric) => (
              <div
                key={metric.label}
                className="group wave-hover-card relative overflow-hidden rounded-2xl border border-border bg-white p-5 shadow-xs"
              >
                <WaveHoverLayer />
                <span className="text-[11px] font-bold uppercase tracking-wider text-foreground-muted">
                  {metric.label}
                </span>
                <div className="mt-2 font-display text-2xl font-bold text-forest sm:text-3xl">
                  {metric.value}
                  {metric.suffix ?? ''}
                </div>
                <span className="mt-1 block text-xs text-foreground-secondary">{metric.unit}</span>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="group wave-hover-card relative overflow-hidden rounded-2xl border border-border bg-white p-6 sm:p-8 lg:col-span-7">
              <WaveHoverLayer />
              <h3 className="font-display text-xl font-bold text-forest">
                Corporate & Operational Benefits
              </h3>
              <ul className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {benefits.corporateBenefits.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-foreground-secondary"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="group wave-hover-card relative overflow-hidden rounded-2xl border border-border bg-[#12261A] p-6 text-white sm:p-8 lg:col-span-5">
              <WaveHoverLayer tone="dark" />
              <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#4ADE80]">
                New Disciplines
              </span>
              <h3 className="mt-2 font-display text-xl font-bold text-white">
                Facilitates Life-Cycle Capabilities
              </h3>
              <ul className="mt-5 space-y-2.5 text-sm text-white/85">
                {benefits.newDisciplines.map((disc) => (
                  <li key={disc} className="flex items-center gap-2.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#4ADE80]" aria-hidden="true" />
                    <span>{disc}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-white p-6 sm:p-8">
            <h3 className="font-display text-lg font-bold text-forest">
              Eligible Industrial & Service Sectors ({eligibleSectors.length} Covered)
            </h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {eligibleSectors.map((sector) => (
                <span
                  key={sector}
                  className="rounded-full border border-border bg-surface-natural px-3 py-1 text-xs font-medium text-foreground-secondary"
                >
                  {sector}
                </span>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      {/* Section 5: RSPCB & KSPCB State Programs (#programs) */}
      <Section id="programs" surface="white" spacing="lg" className="border-t border-border">
        <Container size="wide" className="space-y-12">
          <Reveal>
            <SectionHeading
              eyebrow={statePrograms.eyebrow}
              title={statePrograms.title}
              description="Collaborative initiatives with State Pollution Control Boards rewarding industries performing beyond regulatory compliance."
            />
          </Reveal>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* RSPCB Card */}
            <div className="group wave-hover-card relative space-y-6 overflow-hidden rounded-3xl border border-border bg-surface-natural p-6 sm:p-8 lg:col-span-7">
              <WaveHoverLayer />
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="h-5 w-5 text-forest" aria-hidden="true" />
                <h3 className="font-display text-xl font-bold text-forest">
                  {statePrograms.rspcb.name}
                </h3>
              </div>
              <p className="text-sm leading-relaxed text-foreground-secondary">
                {statePrograms.rspcb.summary}
              </p>

              <div className="overflow-hidden rounded-2xl border border-border bg-white">
                <table className="w-full text-left text-xs sm:text-sm">
                  <thead className="border-b border-border bg-surface-natural font-semibold text-forest">
                    <tr>
                      <th className="px-4 py-3">GreenCo Level</th>
                      <th className="px-4 py-3">Consent Fee Reduction</th>
                      <th className="px-4 py-3">Consent Period Extension</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border text-foreground-secondary">
                    {statePrograms.rspcb.incentivesTable.map((row) => (
                      <tr key={row.level}>
                        <td className="px-4 py-2.5 font-semibold text-forest">{row.level}</td>
                        <td className="px-4 py-2.5 font-bold text-primary">{row.feeReduction}</td>
                        <td className="px-4 py-2.5">{row.consentExtension}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <ul className="space-y-2 text-xs leading-relaxed text-foreground-secondary">
                {statePrograms.rspcb.extraPrivileges.map((priv) => (
                  <li key={priv} className="flex items-start gap-2">
                    <CheckCircle2
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary"
                      aria-hidden="true"
                    />
                    <span>{priv}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-3">
                {statePrograms.rspcb.pdfs.map((pdf) => (
                  <a
                    key={pdf.href}
                    href={pdf.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-forest/20 bg-white px-4 py-2 text-xs font-semibold text-forest transition-colors hover:border-forest hover:bg-forest hover:text-white"
                  >
                    <FileDown className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{pdf.label}</span>
                  </a>
                ))}
              </div>
              <p className="text-[11px] text-foreground-muted">{statePrograms.rspcb.footnote}</p>
            </div>

            {/* KSPCB MoU Card */}
            <div className="group wave-hover-card relative flex flex-col justify-between space-y-6 overflow-hidden rounded-3xl border border-border bg-[#12261A] p-6 text-white sm:p-8 lg:col-span-5">
              <WaveHoverLayer tone="dark" />
              <div className="space-y-4">
                <span className="inline-block rounded-full border border-[#D3B67A]/40 bg-[#D3B67A]/15 px-3 py-1 text-[11px] font-bold text-[#F4E8C9]">
                  {statePrograms.kspcb.signedDate}
                </span>
                <h3 className="font-display text-xl font-bold text-white">
                  {statePrograms.kspcb.name}
                </h3>
                <p className="text-sm leading-relaxed text-white/80">
                  {statePrograms.kspcb.summary}
                </p>
              </div>

              <div className="space-y-4 border-t border-white/15 pt-5 text-xs">
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <p className="font-bold text-[#4ADE80]">
                    {statePrograms.kspcb.kspcbContact.office}
                  </p>
                  <p className="mt-1 text-white/75">{statePrograms.kspcb.kspcbContact.address}</p>
                  <p className="mt-1.5 text-white/90">
                    Tel: {statePrograms.kspcb.kspcbContact.phone} •{' '}
                    <a
                      href={`mailto:${statePrograms.kspcb.kspcbContact.email}`}
                      className="underline"
                    >
                      {statePrograms.kspcb.kspcbContact.email}
                    </a>
                  </p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <p className="font-bold text-[#4ADE80]">
                    {statePrograms.kspcb.ciiContact.office}
                  </p>
                  <p className="mt-1 text-white/75">{statePrograms.kspcb.ciiContact.address}</p>
                  <p className="mt-1.5 text-white/90">
                    Tel: {statePrograms.kspcb.ciiContact.phone} •{' '}
                    <a
                      href={`mailto:${statePrograms.kspcb.ciiContact.email}`}
                      className="underline"
                    >
                      {statePrograms.kspcb.ciiContact.email}
                    </a>
                  </p>
                </div>
              </div>
            </div>
          </div>

          <CTABanner
            variant="forest"
            eyebrow="Start Rating Assessment"
            title="Begin Your Facility’s GreenCo Certification Journey"
            description="Register online or schedule an orientation workshop with CII-Godrej GBC engineers."
            primaryAction={{
              label: 'Register via Portal',
              href: EXTERNAL_PORTALS.PORTAL_LOGIN,
            }}
            secondaryAction={{
              label: 'Browse Certified Units',
              to: ROUTES.COMPANIES,
            }}
          />
        </Container>
      </Section>
    </>
  );
}
