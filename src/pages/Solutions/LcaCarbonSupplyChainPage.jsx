import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Compass, FileSpreadsheet, Globe2, PackageCheck } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Container } from '@/components/layout/Container';
import { Reveal } from '@/components/animations/Reveal';
import { BotanicalWaveBackdrop } from '@/components/about/AboutVisualBlocks';
import {
  SolutionEditorialHero,
  SolutionNextBanner,
} from '@/components/solutions/SolutionsVisualBlocks';
import { MOTION_EASE, MOTION_VIEWPORT } from '@/constants/motion';
import { ROUTES } from '@/constants/routes';
import { RATING_PAGE_DATA } from '@/data/rating';
import { SOLUTIONS_SUBPAGES } from '@/data/subpages/solutionsSubpages';
import { cn } from '@/utils/cn';

const ANALYTICAL_MODULES = [
  {
    code: '01',
    icon: PackageCheck,
    tag: 'Product & Process',
    title: 'Life Cycle Assessment (LCA)',
    summary:
      'Cradle-to-gate and cradle-to-grave environmental impact quantification supporting Eco-Design, EPDs, and sustainable packaging.',
    chainFocus: 'Raw Material → Production → End-of-Life',
    to: `${ROUTES.CONTACT}?service=${encodeURIComponent('Life Cycle Assessment (LCA)')}`,
    linkLabel: 'Request LCA Study',
  },
  {
    code: '02',
    icon: Globe2,
    tag: 'Export Compliance',
    title: 'Carbon Border Adjustment Mechanism (CBAM)',
    summary:
      'Embedded product emissions calculation, EU importer reporting methodologies, and decarbonisation cost mitigation for exporters (steel, cement, aluminium, engineering).',
    chainFocus: 'Embedded Intensity → EU Importer XML / Reporting',
    to: `${ROUTES.CONTACT}?service=${encodeURIComponent('Carbon Border Adjustment Mechanism (CBAM)')}`,
    linkLabel: 'Request CBAM Support',
  },
  {
    code: '03',
    icon: FileSpreadsheet,
    tag: 'Scope 1, 2 & 3',
    title: 'GHG Inventorization',
    summary:
      'Corporate-wide greenhouse gas baseline auditing, boundary setting, and third-party assurance preparation across Scopes 1, 2, and 3.',
    chainFocus: 'Organizational Boundary → Assurance Readiness',
    to: `${ROUTES.CONTACT}?service=${encodeURIComponent('GHG Inventorization')}`,
    linkLabel: 'Schedule GHG Audit',
  },
];

export default function LcaCarbonSupplyChainPage() {
  const pageData = SOLUTIONS_SUBPAGES.lcaCarbonSupplyChain;
  const [activeCode, setActiveCode] = useState(ANALYTICAL_MODULES[0].code);
  const prefersReducedMotion = useReducedMotion();

  const currentModule =
    ANALYTICAL_MODULES.find((m) => m.code === activeCode) || ANALYTICAL_MODULES[0];

  return (
    <>
      <SolutionEditorialHero
        eyebrow={pageData.eyebrow}
        title={pageData.title}
        accentLine="Quantifying embedded carbon, Scope 1–3 inventories & EU CBAM compliance."
        description={pageData.description}
        breadcrumbLabel={pageData.breadcrumbLabel}
        action={{
          label: 'Request CBAM Support',
          to: `${ROUTES.CONTACT}?service=${encodeURIComponent('Carbon Border Adjustment Mechanism (CBAM)')}`,
          external: false,
        }}
        secondaryAction={{
          label: 'Training & Implementation',
          to: ROUTES.SOLUTIONS_TRAINING,
          external: false,
        }}
        media={{
          type: 'video',
          src: '/media/greenco-industry.mp4',
          alt: 'Clean industrial manufacturing and export supply chain facility',
        }}
        dockTag="Analytical Services"
        dockStats={[
          { value: 'LCA / EPD', label: 'Cradle-to-Grave' },
          { value: 'EU CBAM', label: 'Exporter Readiness' },
          { value: 'Scope 1–3', label: 'GHG Assurance' },
        ]}
      />

      {/* Innovative Stage 1: Cradle-to-Border Analytical Pipeline */}
      <section className="relative overflow-hidden bg-surface-natural py-20 sm:py-24">
        <BotanicalWaveBackdrop variant="light" />
        <Container size="wide" className="relative z-10 space-y-10">
          <Reveal className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div>
              <span className="inline-block font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-primary">
                Analytical Technical Practice
              </span>
              <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
                Product Life-Cycle, Carbon Accounting & Export Readiness
              </h2>
            </div>
            <p className="max-w-md text-sm text-foreground-secondary">
              Select a technical practice module to inspect methodology boundaries and initiate
              expert engagement.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Interactive Module Selector Column */}
            <div className="space-y-3 lg:col-span-5">
              {ANALYTICAL_MODULES.map((mod) => {
                const Icon = mod.icon;
                const active = mod.code === activeCode;
                return (
                  <button
                    key={mod.code}
                    type="button"
                    onClick={() => setActiveCode(mod.code)}
                    className={cn(
                      'relative flex w-full items-start gap-4 rounded-3xl border p-5 text-left transition-all',
                      active
                        ? 'border-transparent text-white shadow-xl'
                        : 'border-border bg-white text-foreground hover:border-primary/40'
                    )}
                  >
                    {active && (
                      <motion.span
                        layoutId="lcaModuleSelector"
                        transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                        className="absolute inset-0 rounded-3xl bg-[#0A3A28]"
                      />
                    )}
                    <div
                      className={cn(
                        'relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl',
                        active ? 'bg-[#55E6A0]/20 text-[#7AF0B6]' : 'bg-surface-mist text-forest'
                      )}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div className="relative z-10">
                      <span
                        className={cn(
                          'font-mono text-[10px] font-bold uppercase tracking-wider',
                          active ? 'text-[#55E6A0]' : 'text-primary'
                        )}
                      >
                        {mod.code} • {mod.tag}
                      </span>
                      <h3 className="mt-1 font-display text-lg font-bold">{mod.title}</h3>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Detail Workbench Card */}
            <div className="lg:col-span-7">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentModule.code}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.25, ease: MOTION_EASE.standard }}
                  className="flex h-full flex-col justify-between rounded-3xl border border-border bg-white p-8 shadow-sm sm:p-10"
                >
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span className="rounded-full bg-surface-mist px-3.5 py-1 font-mono text-[11px] font-bold text-forest">
                        {currentModule.tag}
                      </span>
                      <span className="font-mono text-xs font-semibold text-primary">
                        {currentModule.chainFocus}
                      </span>
                    </div>

                    <h3 className="font-display text-2xl font-extrabold text-foreground sm:text-3xl">
                      {currentModule.title}
                    </h3>

                    <p className="text-sm leading-relaxed text-foreground-secondary sm:text-base">
                      {currentModule.summary}
                    </p>
                  </div>

                  {/* Quick All-Links Action Strip */}
                  <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6">
                    <Link
                      to={currentModule.to}
                      className="inline-flex items-center gap-2 rounded-full bg-[#0A3A28] px-6 py-3 text-xs font-semibold text-[#C7F9DF] transition-colors hover:bg-primary hover:text-white"
                    >
                      {currentModule.linkLabel}
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>

                    <span className="font-mono text-[11px] text-muted-foreground">
                      Direct scoping with CII–Godrej GBC engineers
                    </span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </Container>
      </section>

      {/* Visual Stage 2: Deep Forest 7 Value-Chain Disciplines Matrix */}
      <section className="relative overflow-hidden bg-[#082E20] py-20 text-white sm:py-24">
        <BotanicalWaveBackdrop variant="dark" />
        <Container size="wide" className="relative z-10 space-y-10">
          <Reveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="inline-block font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#55E6A0]">
                Value-Chain Stewardship
              </span>
              <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                Green Vendor Management & Sustainable Procurement
              </h2>
            </div>
            <span className="inline-flex items-center gap-2 text-xs text-white/75">
              <Compass className="h-4 w-4 text-[#55E6A0]" aria-hidden="true" />7 Core Supply-Chain &
              Product Disciplines
            </span>
          </Reveal>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {RATING_PAGE_DATA.benefits.newDisciplines.map((disc, idx) => (
              <motion.div
                key={disc}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={MOTION_VIEWPORT}
                transition={{ duration: 0.4, delay: idx * 0.05, ease: MOTION_EASE.standard }}
                whileHover={prefersReducedMotion ? undefined : { y: -4 }}
                className="rounded-3xl border border-white/15 bg-white/[0.06] p-6 backdrop-blur-sm transition-colors hover:border-[#55E6A0]/55"
              >
                <span className="font-mono text-[11px] font-bold text-[#55E6A0]">0{idx + 1}</span>
                <h3 className="mt-2.5 font-display text-base font-bold leading-snug text-white">
                  {disc}
                </h3>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      <SolutionNextBanner
        eyebrow={pageData.cta.eyebrow}
        title={pageData.cta.title}
        description={pageData.cta.description}
        primaryAction={pageData.cta.primaryAction}
        secondaryAction={pageData.cta.secondaryAction}
      />
    </>
  );
}
