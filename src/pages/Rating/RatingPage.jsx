import {
  ArrowRight,
  Award,
  CheckCircle2,
  Clock,
  ExternalLink,
  FileDown,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'motion/react';
import { Container } from '@/components/layout/Container';
import { Reveal } from '@/components/animations/Reveal';
import { BotanicalWaveBackdrop, VisualStatRing } from '@/components/about/AboutVisualBlocks';
import { PortalShowcaseHero } from '@/components/shared/PortalShowcaseHero';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { EXTERNAL_PORTALS } from '@/constants/navigation';
import { MOTION_EASE, MOTION_VIEWPORT } from '@/constants/motion';
import { ROUTES } from '@/constants/routes';
import {
  CERTIFICATIONS_AND_SERVICES_DATA,
  NATIONAL_SCORECARD_DATA,
  RATING_FRAMEWORK_DATA,
} from '@/data/home';
import { RATING_PAGE_DATA } from '@/data/rating';

/**
 * GreenCo Rating System consolidated overview page styled in deep botanical forest & mint,
 * preserving 10 evaluation parameters (1,000 pts), Specialized Certifications (#certifications),
 * 6-step Certification Process (#process), Scorecard (#scorecard), and State MoUs (#programs).
 */
export default function RatingPage() {
  const { recognitionTiers, process, benefits, eligibleSectors, statePrograms } = RATING_PAGE_DATA;
  const prefersReducedMotion = useReducedMotion();

  return (
    <>
      <PortalShowcaseHero
        eyebrow={RATING_PAGE_DATA.eyebrow}
        title={RATING_PAGE_DATA.title}
        accentLine="Voluntary, performance-based life-cycle assessment guiding Indian industry toward Platinum+."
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
          <>
            <Button
              asChild
              size="lg"
              className="rounded-full bg-[#C7F9DF] px-6 font-semibold text-[#082D1E] hover:bg-white"
            >
              <a href={EXTERNAL_PORTALS.PORTAL_LOGIN} target="_blank" rel="noopener noreferrer">
                Apply on GreenCo Portal
                <ExternalLink className="ml-2 h-4 w-4" aria-hidden="true" />
              </a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="rounded-full border-white/25 bg-transparent px-6 text-white hover:border-[#55E6A0] hover:bg-white/10 hover:text-white"
            >
              <Link to={ROUTES.RATING_FRAMEWORK}>Interactive 1,000-Pt Explorer</Link>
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
                aria-label="Clean renewable solar energy transition in rated plants"
                className="h-48 w-full object-cover"
              >
                <source src="/media/greenco-hero.mp4" type="video/mp4" />
              </video>
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#052116] via-transparent to-transparent" />
              <span className="absolute bottom-3 left-3 rounded-full border border-white/20 bg-[#052116]/80 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-widest text-[#7AF0B6]">
                1,000-Point Life-Cycle Scale
              </span>
            </div>

            <div className="flex flex-wrap gap-1.5 rounded-2xl border border-white/10 bg-white/[0.04] p-3">
              {recognitionTiers.map((item) => (
                <span
                  key={item.tier}
                  className="rounded-full border border-white/15 bg-white/[0.06] px-2.5 py-1 font-mono text-[10px] font-semibold text-[#C7F9DF]"
                >
                  {item.tier} • {item.threshold}
                </span>
              ))}
            </div>
          </div>
        }
      />

      {/* Section 1: 10 Parameters & Recognition Tiers */}
      <section id="framework" className="relative overflow-hidden bg-white py-20 sm:py-24">
        <Container size="wide" className="space-y-12">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <Reveal className="max-w-2xl space-y-2">
              <span className="inline-block font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-primary">
                {RATING_FRAMEWORK_DATA.eyebrow}
              </span>
              <h2 className="font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
                Holistic Parameters • 1,000 Points
              </h2>
              <p className="text-sm leading-relaxed text-foreground-secondary sm:text-base">
                {RATING_FRAMEWORK_DATA.description}
              </p>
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

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {RATING_FRAMEWORK_DATA.parameters.map((param, idx) => (
              <motion.div
                key={param.name}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={MOTION_VIEWPORT}
                transition={{ duration: 0.4, delay: (idx % 3) * 0.05, ease: MOTION_EASE.standard }}
                whileHover={prefersReducedMotion ? undefined : { y: -4 }}
                className="flex h-full flex-col justify-between rounded-3xl border border-border bg-surface-natural p-6 transition-all hover:border-primary/40 hover:bg-white hover:shadow-lg"
              >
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
                <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-border">
                  <div
                    className="h-full rounded-full bg-forest"
                    style={{ width: `${Math.round((param.points / 175) * 100)}%` }}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      {/* Section 2: Deep Forest 6-Stage Certification Process (#process) */}
      <section id="process" className="relative overflow-hidden bg-[#082E20] py-20 text-white sm:py-24">
        <BotanicalWaveBackdrop variant="dark" />
        <Container size="wide" className="relative z-10 space-y-12">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <Reveal className="max-w-2xl space-y-2">
              <span className="inline-block font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#55E6A0]">
                {process.eyebrow}
              </span>
              <h2 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                {process.title}
              </h2>
              <p className="text-sm leading-relaxed text-white/75 sm:text-base">
                Structured pathway combining capacity-building training, engineering handholding, and
                independent expert verification.
              </p>
            </Reveal>

            <div className="flex flex-wrap gap-3 text-xs font-semibold">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.06] px-4 py-2 text-[#C7F9DF]">
                <Clock className="h-3.5 w-3.5 text-[#55E6A0]" aria-hidden="true" />
                {process.timeline}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.06] px-4 py-2 text-[#C7F9DF]">
                <Users className="h-3.5 w-3.5 text-[#55E6A0]" aria-hidden="true" />
                {process.teamRequirement}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {process.steps.map((stage, idx) => (
              <motion.div
                key={stage.step}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={MOTION_VIEWPORT}
                transition={{ duration: 0.45, delay: (idx % 3) * 0.06, ease: MOTION_EASE.standard }}
                whileHover={prefersReducedMotion ? undefined : { y: -4 }}
                className="flex flex-col justify-between rounded-3xl border border-white/15 bg-white/[0.06] p-6 backdrop-blur-md transition-colors hover:border-[#55E6A0]/50 hover:bg-white/[0.1]"
              >
                <div>
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#C7F9DF] font-mono text-xs font-extrabold text-[#082D1E]">
                    {stage.step}
                  </span>
                  <h3 className="mt-4 font-display text-lg font-bold text-white">{stage.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/75">{stage.summary}</p>
                  <ul className="mt-4 space-y-2 border-t border-white/10 pt-4 text-xs text-white/80">
                    {stage.details.map((detail) => (
                      <li key={detail} className="flex items-start gap-2">
                        <CheckCircle2
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#4FE39C]"
                          aria-hidden="true"
                        />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>

          {/* 11 Training Modules Bar */}
          <div className="rounded-3xl border border-white/15 bg-[#052116]/85 p-6 backdrop-blur-md sm:p-8">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#55E6A0]">
                  Step 02 Curriculum
                </span>
                <h3 className="mt-1 font-display text-xl font-bold text-white">
                  2-Day GreenCo Training Program Modules (11 Modules)
                </h3>
              </div>
              <span className="rounded-full bg-[#C7F9DF] px-4 py-1.5 font-mono text-xs font-bold text-[#082D1E]">
                {process.validity}
              </span>
            </div>
            <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
              {process.trainingModules.map((mod, idx) => (
                <div
                  key={mod}
                  className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.05] px-3.5 py-2.5 text-xs font-medium text-white/90"
                >
                  <span className="font-mono font-bold text-[#55E6A0]">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span>{mod}</span>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Section 3: Specialized Certifications & Advisory (#certifications) */}
      <section id="certifications" className="relative overflow-hidden bg-white py-20 sm:py-24">
        <Container size="wide" className="space-y-10">
          <Reveal className="max-w-2xl space-y-2">
            <span className="inline-block font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-primary">
              {CERTIFICATIONS_AND_SERVICES_DATA.certificationsEyebrow}
            </span>
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
              {CERTIFICATIONS_AND_SERVICES_DATA.certificationsTitle}
            </h2>
            <p className="text-sm leading-relaxed text-foreground-secondary sm:text-base">
              Targeted CII-GreenCo environmental certifications and deep technical advisory mandates
              for industrial plants and service campuses.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {CERTIFICATIONS_AND_SERVICES_DATA.certifications.map((cert, idx) => (
              <motion.div
                key={cert.title}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={MOTION_VIEWPORT}
                transition={{ duration: 0.45, delay: idx * 0.08, ease: MOTION_EASE.standard }}
                whileHover={prefersReducedMotion ? undefined : { y: -5 }}
                className="flex flex-col justify-between rounded-3xl border border-border bg-surface-natural p-7 shadow-xs transition-all hover:border-primary/40 hover:bg-white hover:shadow-xl"
              >
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#DCFCE7] px-3 py-1 font-mono text-[11px] font-bold text-[#14532D]">
                    <Award className="h-3.5 w-3.5" aria-hidden="true" />
                    {cert.tier}
                  </span>
                  <h3 className="mt-4 font-display text-xl font-bold text-forest">{cert.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-foreground-secondary">
                    {cert.description}
                  </p>
                </div>
                <div className="mt-6 border-t border-border pt-4">
                  <Link
                    to={`${ROUTES.CONTACT}?service=${encodeURIComponent(cert.title)}`}
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-primary hover:text-forest"
                  >
                    <span>Inquire for Facility Certification</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      {/* Section 4: Benefits, National Scorecard & Sectors (#scorecard) */}
      <section
        id="scorecard"
        className="relative overflow-hidden border-t border-border bg-surface-natural py-20 sm:py-24"
      >
        <BotanicalWaveBackdrop variant="light" />
        <Container size="wide" className="relative z-10 space-y-12">
          <Reveal className="max-w-2xl space-y-2">
            <span className="inline-block font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-primary">
              {benefits.eyebrow}
            </span>
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
              {benefits.title}
            </h2>
            <p className="text-sm leading-relaxed text-foreground-secondary sm:text-base">
              Measured environmental and cost savings verified across GreenCo-rated units across
              India.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {NATIONAL_SCORECARD_DATA.metrics.map((metric, idx) => (
              <VisualStatRing
                key={metric.label}
                value={`${metric.value}${metric.suffix ?? ''}`}
                label={metric.label}
                helper={metric.unit}
                percent={[92, 85, 88, 94, 80, 78, 86, 90][idx % 8]}
                index={idx % 4}
              />
            ))}
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="rounded-3xl border border-border bg-white p-6 shadow-xs sm:p-8 lg:col-span-7">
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

            <div className="rounded-3xl border border-border bg-[#0A3A28] p-6 text-white shadow-xl sm:p-8 lg:col-span-5">
              <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#55E6A0]">
                New Disciplines
              </span>
              <h3 className="mt-2 font-display text-xl font-bold text-white">
                Facilitates Life-Cycle Capabilities
              </h3>
              <ul className="mt-5 space-y-2.5 text-sm text-white/85">
                {benefits.newDisciplines.map((disc) => (
                  <li key={disc} className="flex items-center gap-2.5">
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#4FE39C]" aria-hidden="true" />
                    <span>{disc}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="rounded-3xl border border-border bg-white p-6 shadow-xs sm:p-8">
            <h3 className="font-display text-lg font-bold text-forest">
              Eligible Industrial & Service Sectors ({eligibleSectors.length} Covered)
            </h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {eligibleSectors.map((sector) => (
                <span
                  key={sector}
                  className="rounded-full border border-border bg-surface-natural px-3.5 py-1.5 text-xs font-medium text-foreground-secondary transition-colors hover:border-primary/40 hover:bg-surface-mist hover:text-forest"
                >
                  {sector}
                </span>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Section 5: RSPCB & KSPCB State Programs (#programs) */}
      <section
        id="programs"
        className="relative overflow-hidden border-t border-border bg-white py-20 sm:py-24"
      >
        <Container size="wide" className="space-y-12">
          <Reveal className="max-w-2xl space-y-2">
            <span className="inline-block font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-primary">
              {statePrograms.eyebrow}
            </span>
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
              {statePrograms.title}
            </h2>
            <p className="text-sm leading-relaxed text-foreground-secondary sm:text-base">
              Collaborative initiatives with State Pollution Control Boards rewarding industries
              performing beyond regulatory compliance.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* RSPCB Card */}
            <div className="space-y-6 rounded-3xl border border-border bg-surface-natural p-6 shadow-xs sm:p-8 lg:col-span-7">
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
                  <thead className="border-b border-border bg-[#0A3A28] font-semibold text-[#C7F9DF]">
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
              <p className="text-[11px] text-muted-foreground">{statePrograms.rspcb.footnote}</p>
            </div>

            {/* KSPCB MoU Card */}
            <div className="flex flex-col justify-between space-y-6 rounded-3xl border border-border bg-[#082E20] p-6 text-white shadow-xl sm:p-8 lg:col-span-5">
              <div className="space-y-4">
                <span className="inline-block rounded-full border border-[#55E6A0]/35 bg-[#55E6A0]/15 px-3 py-1 font-mono text-[11px] font-bold text-[#7AF0B6]">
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
                <div className="rounded-2xl border border-white/10 bg-white/[0.06] p-4">
                  <p className="font-bold text-[#55E6A0]">
                    {statePrograms.kspcb.kspcbContact.office}
                  </p>
                  <p className="mt-1 text-white/75">{statePrograms.kspcb.kspcbContact.address}</p>
                  <p className="mt-1.5 text-white/90">
                    Tel: {statePrograms.kspcb.kspcbContact.phone} •{' '}
                    <a
                      href={`mailto:${statePrograms.kspcb.kspcbContact.email}`}
                      className="underline hover:text-[#7AF0B6]"
                    >
                      {statePrograms.kspcb.kspcbContact.email}
                    </a>
                  </p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/[0.06] p-4">
                  <p className="font-bold text-[#55E6A0]">
                    {statePrograms.kspcb.ciiContact.office}
                  </p>
                  <p className="mt-1 text-white/75">{statePrograms.kspcb.ciiContact.address}</p>
                  <p className="mt-1.5 text-white/90">
                    Tel: {statePrograms.kspcb.ciiContact.phone} •{' '}
                    <a
                      href={`mailto:${statePrograms.kspcb.ciiContact.email}`}
                      className="underline hover:text-[#7AF0B6]"
                    >
                      {statePrograms.kspcb.ciiContact.email}
                    </a>
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-[#082E20] p-8 text-white shadow-xl sm:p-11">
            <BotanicalWaveBackdrop variant="dark" />
            <div className="relative z-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
              <div className="max-w-2xl space-y-2">
                <span className="inline-block font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#55E6A0]">
                  Start Rating Assessment
                </span>
                <h2 className="font-display text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                  Begin Your Facility’s GreenCo Certification Journey
                </h2>
                <p className="text-sm text-white/75 sm:text-base">
                  Register online or schedule an orientation workshop with CII-Godrej GBC engineers.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Button
                  asChild
                  size="lg"
                  className="rounded-full bg-[#C7F9DF] px-6 font-semibold text-[#082D1E] hover:bg-white"
                >
                  <a href={EXTERNAL_PORTALS.PORTAL_LOGIN} target="_blank" rel="noopener noreferrer">
                    Register via Portal
                    <ExternalLink className="ml-2 h-4 w-4" aria-hidden="true" />
                  </a>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="rounded-full border-white/30 bg-transparent px-6 text-white hover:border-[#55E6A0] hover:bg-white/10 hover:text-white"
                >
                  <Link to={ROUTES.COMPANIES}>Browse Certified Units</Link>
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
