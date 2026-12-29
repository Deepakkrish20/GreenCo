import { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ExternalLink,
  FileDown,
  Mail,
  Phone,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Container } from '@/components/layout/Container';
import { Reveal } from '@/components/animations/Reveal';
import { BotanicalWaveBackdrop, VisualStatRing } from '@/components/about/AboutVisualBlocks';
import { PortalShowcaseHero } from '@/components/shared/PortalShowcaseHero';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { MOTION_EASE, MOTION_VIEWPORT } from '@/constants/motion';
import { cn } from '@/utils/cn';

const SECTION_MEDIA_MAP = {
  Initiatives: {
    type: 'video',
    src: '/media/greenco-industry.mp4',
    alt: 'Industrial coalitions and circular manufacturing operations',
    badge: 'Industrial Coalitions & Programs',
  },
  'Knowledge Centre': {
    type: 'video',
    src: '/media/greenco-forest.mp4',
    alt: 'Environmental research, guidelines, and GreenCo publications',
    badge: 'Publications, Cases & Toolkits',
  },
  'Events & Engagement': {
    type: 'video',
    src: '/media/greenco-wind.mp4',
    alt: 'National summits, training workshops, and renewable leaders',
    badge: 'Summits, Workshops & Calendar',
  },
  'Get Involved': {
    type: 'image',
    src: '/images/hero-sustainable-facility.jpg',
    alt: 'CII GreenCo sustainable plant campus and onboarding hub',
    badge: 'Rating Onboarding & Partnerships',
  },
  'Industry Impact': {
    type: 'image',
    src: '/images/hero-sustainable-facility.jpg',
    alt: 'GreenCo certified manufacturing facility delivering ecological ROI',
    badge: 'Verified Case Outcomes',
  },
};

function getHeroMediaConfig(page) {
  const parent = page.parentBreadcrumb?.label || '';
  return (
    SECTION_MEDIA_MAP[parent] || {
      type: 'image',
      src: '/images/hero-sustainable-facility.jpg',
      alt: page.title,
      badge: page.eyebrow || 'CII GreenCo',
    }
  );
}

/**
 * Rich, responsive botanical forest-and-mint visual engine for all verified GreenCo
 * informational sub-pages (Initiatives, Knowledge Centre, Events & Engagement,
 * Get Involved, and Industry Impact Success Stories) preserving 100% of verified data.
 */
export function SubPageLayout({ page }) {
  const prefersReducedMotion = useReducedMotion();
  const [openFaqMap, setOpenFaqMap] = useState({ 0: true });
  const media = getHeroMediaConfig(page);

  const toggleFaq = (idx) => {
    setOpenFaqMap((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  return (
    <>
      <PortalShowcaseHero
        eyebrow={page.eyebrow}
        title={page.title}
        accentLine={page.sections?.[0]?.title}
        description={page.description}
        breadcrumbLabel={page.breadcrumbLabel || page.title}
        anchors={
          page.sections?.map((sec) => ({
            label: sec.navLabel || sec.title,
            href: `#${sec.id}`,
          })) || []
        }
        actions={
          page.headerAction && (
            <Button
              asChild
              size="lg"
              className="rounded-full bg-[#C7F9DF] px-6 font-semibold text-[#082D1E] hover:bg-white"
            >
              {page.headerAction.external ? (
                <a href={page.headerAction.href} target="_blank" rel="noopener noreferrer">
                  {page.headerAction.label}
                  <ExternalLink className="ml-2 h-4 w-4" aria-hidden="true" />
                </a>
              ) : (
                <Link to={page.headerAction.to}>
                  {page.headerAction.label}
                  <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                </Link>
              )}
            </Button>
          )
        }
        spotlightCard={
          <div className="space-y-3">
            <div className="relative overflow-hidden rounded-[22px]">
              {media.type === 'video' ? (
                <video
                  autoPlay
                  muted
                  loop
                  playsInline
                  poster="/images/hero-sustainable-facility.jpg"
                  aria-label={media.alt}
                  className="h-48 w-full object-cover"
                >
                  <source src={media.src} type="video/mp4" />
                </video>
              ) : (
                <img src={media.src} alt={media.alt} className="h-48 w-full object-cover" />
              )}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#052116] via-transparent to-transparent" />
              <span className="absolute bottom-3 left-3 rounded-full border border-white/20 bg-[#052116]/80 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-widest text-[#7AF0B6]">
                {media.badge}
              </span>
            </div>

            {page.sections?.length > 0 && (
              <div className="grid grid-cols-2 gap-2">
                {page.sections.slice(0, 2).map((sec, idx) => (
                  <a
                    key={sec.id}
                    href={`#${sec.id}`}
                    className="rounded-2xl border border-white/10 bg-white/[0.05] p-3 text-left transition-colors hover:border-[#55E6A0]/45 hover:bg-white/[0.09]"
                  >
                    <div className="font-mono text-[10px] font-bold text-[#55E6A0]">
                      SECTION 0{idx + 1}
                    </div>
                    <div className="mt-0.5 truncate text-xs font-semibold text-white">
                      {sec.navLabel || sec.title}
                    </div>
                  </a>
                ))}
              </div>
            )}
          </div>
        }
      />

      {page.sections?.map((sec, idx) => {
        const isDarkBand = idx % 2 === 1;

        return (
          <section
            key={sec.id}
            id={sec.id}
            className={cn(
              'relative overflow-hidden py-16 sm:py-24',
              isDarkBand
                ? 'bg-[#082E20] text-white'
                : 'border-t border-border bg-surface-natural text-foreground'
            )}
          >
            <BotanicalWaveBackdrop variant={isDarkBand ? 'dark' : 'light'} />

            <Container size="wide" className="relative z-10 space-y-10">
              <Reveal className="max-w-3xl space-y-2">
                {sec.eyebrow && (
                  <span
                    className={cn(
                      'inline-block font-mono text-[11px] font-bold uppercase tracking-[0.2em]',
                      isDarkBand ? 'text-[#55E6A0]' : 'text-primary'
                    )}
                  >
                    {sec.eyebrow}
                  </span>
                )}
                <h2
                  className={cn(
                    'font-display text-3xl font-extrabold tracking-tight sm:text-4xl',
                    isDarkBand ? 'text-white' : 'text-foreground'
                  )}
                >
                  {sec.title}
                </h2>
                {sec.description && (
                  <p
                    className={cn(
                      'text-sm leading-relaxed sm:text-base',
                      isDarkBand ? 'text-white/80' : 'text-foreground-secondary'
                    )}
                  >
                    {sec.description}
                  </p>
                )}
              </Reveal>

              {sec.paragraphs?.length > 0 && (
                <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                  {sec.paragraphs.map((p, pIdx) => (
                    <motion.div
                      key={p.slice(0, 32)}
                      initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={MOTION_VIEWPORT}
                      transition={{ duration: 0.4, delay: pIdx * 0.06, ease: MOTION_EASE.standard }}
                      className={cn(
                        'flex items-start gap-4 rounded-3xl border p-6',
                        isDarkBand
                          ? 'border-white/15 bg-white/[0.06] text-white/85 backdrop-blur-sm'
                          : 'border-border bg-white text-foreground-secondary shadow-xs'
                      )}
                    >
                      <span
                        className={cn(
                          'flex h-8 w-8 shrink-0 items-center justify-center rounded-xl font-mono text-xs font-bold',
                          isDarkBand ? 'bg-[#C7F9DF] text-[#082D1E]' : 'bg-[#0A3A28] text-[#7AF0B6]'
                        )}
                      >
                        0{pIdx + 1}
                      </span>
                      <p className="text-sm leading-relaxed sm:text-base">{p}</p>
                    </motion.div>
                  ))}
                </div>
              )}

              {sec.stats?.length > 0 && (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {sec.stats.map((st, sIdx) => (
                    <VisualStatRing
                      key={st.label}
                      value={st.value}
                      label={st.label}
                      helper={st.helper}
                      percent={[90, 84, 78, 94][sIdx % 4]}
                      dark={isDarkBand}
                      index={sIdx}
                    />
                  ))}
                </div>
              )}

              {sec.cards?.length > 0 && (
                <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                  {sec.cards.map((card, cIdx) => (
                    <motion.div
                      key={card.title}
                      initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={MOTION_VIEWPORT}
                      transition={{
                        duration: 0.45,
                        delay: (cIdx % 3) * 0.06,
                        ease: MOTION_EASE.standard,
                      }}
                      whileHover={prefersReducedMotion ? undefined : { y: -4 }}
                      className={cn(
                        'flex flex-col justify-between rounded-3xl border p-6 transition-all',
                        isDarkBand
                          ? 'border-white/15 bg-white/[0.06] text-white backdrop-blur-md hover:border-[#55E6A0]/50 hover:bg-white/[0.1]'
                          : 'border-border bg-white text-foreground shadow-xs hover:border-primary/40 hover:shadow-lg'
                      )}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          {card.tag && (
                            <span
                              className={cn(
                                'rounded-full px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider',
                                isDarkBand
                                  ? 'bg-[#55E6A0]/15 text-[#7AF0B6]'
                                  : 'bg-surface-mist text-forest'
                              )}
                            >
                              {card.tag}
                            </span>
                          )}
                          {card.code && (
                            <span
                              className={cn(
                                'font-mono text-xs font-bold',
                                isDarkBand ? 'text-[#55E6A0]' : 'text-primary'
                              )}
                            >
                              {card.code}
                            </span>
                          )}
                        </div>
                        <h3
                          className={cn(
                            'mt-3.5 font-display text-lg font-bold',
                            isDarkBand ? 'text-white' : 'text-forest'
                          )}
                        >
                          {card.title}
                        </h3>
                        {card.summary && (
                          <p
                            className={cn(
                              'mt-2 text-sm leading-relaxed',
                              isDarkBand ? 'text-white/75' : 'text-foreground-secondary'
                            )}
                          >
                            {card.summary}
                          </p>
                        )}
                        {card.bullets?.length > 0 && (
                          <ul
                            className={cn(
                              'mt-4 space-y-2 border-t pt-3 text-xs',
                              isDarkBand
                                ? 'border-white/10 text-white/80'
                                : 'border-border text-foreground-secondary'
                            )}
                          >
                            {card.bullets.map((b) => (
                              <li key={b} className="flex items-start gap-2">
                                <CheckCircle2
                                  className={cn(
                                    'mt-0.5 h-3.5 w-3.5 shrink-0',
                                    isDarkBand ? 'text-[#4FE39C]' : 'text-primary'
                                  )}
                                  aria-hidden="true"
                                />
                                <span>{b}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                      {card.href && (
                        <a
                          href={card.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={cn(
                            'mt-5 inline-flex items-center gap-1.5 text-xs font-bold transition-colors',
                            isDarkBand
                              ? 'text-[#7AF0B6] hover:text-white'
                              : 'text-forest hover:text-primary'
                          )}
                        >
                          <span>{card.linkLabel || 'Open Resource'}</span>
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      )}
                      {card.to && (
                        <Link
                          to={card.to}
                          className={cn(
                            'mt-5 inline-flex items-center gap-1.5 text-xs font-bold transition-colors',
                            isDarkBand
                              ? 'text-[#7AF0B6] hover:text-white'
                              : 'text-forest hover:text-primary'
                          )}
                        >
                          <span>{card.linkLabel || 'Explore Details'}</span>
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </Link>
                      )}
                    </motion.div>
                  ))}
                </div>
              )}

              {sec.checklist?.length > 0 && (
                <ul
                  className={cn(
                    'grid grid-cols-1 gap-4 rounded-3xl border p-6 sm:grid-cols-2 sm:p-8',
                    isDarkBand
                      ? 'border-white/15 bg-white/[0.06] backdrop-blur-md'
                      : 'border-border bg-white shadow-xs'
                  )}
                >
                  {sec.checklist.map((item) => (
                    <li
                      key={item}
                      className={cn(
                        'flex items-start gap-3 text-sm leading-relaxed',
                        isDarkBand ? 'text-white/85' : 'text-foreground-secondary'
                      )}
                    >
                      <CheckCircle2
                        className={cn(
                          'mt-0.5 h-4 w-4 shrink-0',
                          isDarkBand ? 'text-[#4FE39C]' : 'text-primary'
                        )}
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}

              {sec.tags?.length > 0 && (
                <div className="flex flex-wrap gap-2.5">
                  {sec.tags.map((tag) => (
                    <span
                      key={tag}
                      className={cn(
                        'rounded-full border px-4 py-1.5 text-xs font-semibold transition-colors',
                        isDarkBand
                          ? 'border-white/15 bg-white/[0.06] text-[#C7F9DF]'
                          : 'border-border bg-white text-forest shadow-xs'
                      )}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}

              {sec.table && (
                <div className="overflow-x-auto rounded-3xl border border-border bg-white shadow-sm">
                  <table className="w-full min-w-[540px] text-left text-sm">
                    <thead className="border-b border-border bg-[#0A3A28] text-xs font-bold uppercase tracking-wider text-[#C7F9DF]">
                      <tr>
                        {sec.table.headers.map((h) => (
                          <th key={h} className="px-5 py-3.5">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border text-foreground-secondary">
                      {sec.table.rows.map((row, rIdx) => (
                        <tr key={rIdx} className="transition-colors hover:bg-surface-mist/50">
                          {row.map((cell, cIdx) => (
                            <td
                              key={cIdx}
                              className={
                                cIdx === 0 ? 'px-5 py-3.5 font-semibold text-forest' : 'px-5 py-3.5'
                              }
                            >
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {sec.faqs?.length > 0 && (
                <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                  {sec.faqs.map((faq, fIdx) => {
                    const isOpen = Boolean(openFaqMap[fIdx]);
                    return (
                      <div
                        key={faq.q}
                        className={cn(
                          'rounded-3xl border transition-colors',
                          isDarkBand
                            ? isOpen
                              ? 'border-[#55E6A0]/50 bg-white/[0.1]'
                              : 'border-white/15 bg-white/[0.05]'
                            : isOpen
                              ? 'border-primary/40 bg-white shadow-md'
                              : 'border-border bg-white shadow-xs'
                        )}
                      >
                        <button
                          type="button"
                          aria-expanded={isOpen}
                          onClick={() => toggleFaq(fIdx)}
                          className="flex w-full items-center justify-between gap-4 p-6 text-left"
                        >
                          <span
                            className={cn(
                              'font-display text-base font-bold',
                              isDarkBand ? 'text-white' : 'text-forest'
                            )}
                          >
                            {faq.q}
                          </span>
                          <ChevronDown
                            className={cn(
                              'h-5 w-5 shrink-0 transition-transform duration-base',
                              isDarkBand ? 'text-[#55E6A0]' : 'text-primary',
                              isOpen && 'rotate-180'
                            )}
                            aria-hidden="true"
                          />
                        </button>
                        <AnimatePresence initial={false}>
                          {isOpen && (
                            <motion.div
                              initial={prefersReducedMotion ? false : { opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              exit={prefersReducedMotion ? undefined : { opacity: 0, height: 0 }}
                              transition={{ duration: 0.25, ease: MOTION_EASE.standard }}
                              className="overflow-hidden"
                            >
                              <p
                                className={cn(
                                  'border-t px-6 pb-6 pt-4 text-sm leading-relaxed',
                                  isDarkBand
                                    ? 'border-white/10 text-white/80'
                                    : 'border-border text-foreground-secondary'
                                )}
                              >
                                {faq.a}
                              </p>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </div>
              )}

              {sec.structuredCaseStudies?.length > 0 && (
                <div className="space-y-6">
                  {sec.structuredCaseStudies.map((cs, csIdx) => (
                    <motion.article
                      key={cs.company}
                      initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={MOTION_VIEWPORT}
                      transition={{
                        duration: 0.45,
                        delay: csIdx * 0.05,
                        ease: MOTION_EASE.standard,
                      }}
                      className="rounded-3xl border border-border bg-white p-6 shadow-sm sm:p-8"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
                        <div>
                          <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-primary">
                            {cs.sector}
                          </span>
                          <h3 className="mt-1 font-display text-xl font-bold text-forest">
                            {cs.company}
                          </h3>
                        </div>
                        <Badge variant="forest">{cs.tier}</Badge>
                      </div>

                      <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
                        <div className="rounded-2xl border border-border bg-surface-natural p-4">
                          <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                            01 • Challenge
                          </span>
                          <p className="mt-2 text-xs leading-relaxed text-foreground-secondary sm:text-sm">
                            {cs.challenge}
                          </p>
                        </div>
                        <div className="rounded-2xl border border-border bg-surface-natural p-4">
                          <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-primary">
                            02 • Intervention
                          </span>
                          <p className="mt-2 text-xs leading-relaxed text-foreground-secondary sm:text-sm">
                            {cs.intervention}
                          </p>
                        </div>
                        <div className="rounded-2xl border border-primary/25 bg-[#0A3A28] p-4 text-white">
                          <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#55E6A0]">
                            03 • Measurable Results
                          </span>
                          <p className="mt-2 text-xs font-medium leading-relaxed text-[#C7F9DF] sm:text-sm">
                            {cs.results}
                          </p>
                        </div>
                        <div className="rounded-2xl border border-border bg-surface-natural p-4">
                          <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-primary">
                            04 • Business Value
                          </span>
                          <p className="mt-2 text-xs leading-relaxed text-foreground-secondary sm:text-sm">
                            {cs.businessValue}
                          </p>
                        </div>
                      </div>
                    </motion.article>
                  ))}
                </div>
              )}

              {sec.documents?.length > 0 && (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {sec.documents.map((doc) => (
                    <a
                      key={doc.href + doc.title}
                      href={doc.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={cn(
                        'group flex items-center justify-between gap-3 rounded-2xl border p-5 transition-all hover:-translate-y-0.5',
                        isDarkBand
                          ? 'border-white/15 bg-white/[0.06] text-white hover:border-[#55E6A0]/50'
                          : 'border-border bg-white text-forest shadow-xs hover:border-forest hover:shadow-md'
                      )}
                    >
                      <div className="min-w-0">
                        {doc.tag && (
                          <span
                            className={cn(
                              'font-mono text-[10px] font-bold uppercase tracking-wider',
                              isDarkBand ? 'text-[#55E6A0]' : 'text-primary'
                            )}
                          >
                            {doc.tag}
                          </span>
                        )}
                        <p className="mt-0.5 truncate text-sm font-semibold">{doc.title}</p>
                      </div>
                      <FileDown
                        className={cn(
                          'h-4 w-4 shrink-0',
                          isDarkBand ? 'text-[#7AF0B6]' : 'text-primary'
                        )}
                        aria-hidden="true"
                      />
                    </a>
                  ))}
                </div>
              )}

              {sec.contacts?.length > 0 && (
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                  {sec.contacts.map((person) => (
                    <div
                      key={person.email + person.area}
                      className={cn(
                        'flex flex-col justify-between rounded-3xl border p-6 transition-all hover:-translate-y-0.5',
                        isDarkBand
                          ? 'border-white/15 bg-white/[0.06] text-white backdrop-blur-sm hover:border-[#55E6A0]/50'
                          : 'border-border bg-white shadow-xs hover:border-primary/40 hover:shadow-md'
                      )}
                    >
                      <div>
                        <span
                          className={cn(
                            'font-mono text-[10px] font-bold uppercase tracking-wider',
                            isDarkBand ? 'text-[#55E6A0]' : 'text-primary'
                          )}
                        >
                          {person.area}
                        </span>
                        <h3
                          className={cn(
                            'mt-1.5 font-display text-base font-bold',
                            isDarkBand ? 'text-white' : 'text-forest'
                          )}
                        >
                          {person.name}
                        </h3>
                        <p
                          className={cn(
                            'text-xs',
                            isDarkBand ? 'text-white/70' : 'text-foreground-secondary'
                          )}
                        >
                          {person.role}
                        </p>
                      </div>
                      <div
                        className={cn(
                          'mt-4 space-y-1.5 border-t pt-3 text-xs',
                          isDarkBand
                            ? 'border-white/10 text-white/85'
                            : 'border-border text-foreground-secondary'
                        )}
                      >
                        <a
                          href={`mailto:${person.email}`}
                          className="flex items-center gap-2 hover:text-[#7AF0B6]"
                        >
                          <Mail className="h-3.5 w-3.5 shrink-0 text-primary" aria-hidden="true" />
                          <span className="truncate">{person.email}</span>
                        </a>
                        <a
                          href={`tel:${person.phone.replace(/[^+\d]/g, '')}`}
                          className="flex items-center gap-2 hover:text-[#7AF0B6]"
                        >
                          <Phone className="h-3.5 w-3.5 shrink-0 text-primary" aria-hidden="true" />
                          <span>{person.phone}</span>
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </Container>
          </section>
        );
      })}

      {page.cta && (
        <section className="relative overflow-hidden bg-[#082E20] py-16 text-white sm:py-20">
          <BotanicalWaveBackdrop variant="dark" />
          <Container size="wide" className="relative z-10">
            <div className="flex flex-col justify-between gap-8 rounded-3xl border border-white/15 bg-white/[0.05] p-8 backdrop-blur-md lg:flex-row lg:items-center lg:p-11">
              <div className="max-w-2xl space-y-2.5">
                {page.cta.eyebrow && (
                  <span className="inline-block font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#55E6A0]">
                    {page.cta.eyebrow}
                  </span>
                )}
                <h2 className="font-display text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                  {page.cta.title}
                </h2>
                {page.cta.description && (
                  <p className="text-sm leading-relaxed text-white/75 sm:text-base">
                    {page.cta.description}
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-3">
                {page.cta.primaryAction &&
                  (page.cta.primaryAction.href ? (
                    <Button
                      asChild
                      size="lg"
                      className="rounded-full bg-[#C7F9DF] px-6 font-semibold text-[#082D1E] hover:bg-white"
                    >
                      <a
                        href={page.cta.primaryAction.href}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {page.cta.primaryAction.label}
                        <ExternalLink className="ml-2 h-4 w-4" aria-hidden="true" />
                      </a>
                    </Button>
                  ) : (
                    <Button
                      asChild
                      size="lg"
                      className="rounded-full bg-[#C7F9DF] px-6 font-semibold text-[#082D1E] hover:bg-white"
                    >
                      <Link to={page.cta.primaryAction.to}>
                        {page.cta.primaryAction.label}
                        <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                      </Link>
                    </Button>
                  ))}

                {page.cta.secondaryAction &&
                  (page.cta.secondaryAction.href ? (
                    <Button
                      asChild
                      size="lg"
                      variant="outline"
                      className="rounded-full border-white/30 bg-transparent px-6 text-white hover:border-[#55E6A0] hover:bg-white/10 hover:text-white"
                    >
                      <a
                        href={page.cta.secondaryAction.href}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {page.cta.secondaryAction.label}
                        <ExternalLink className="ml-2 h-4 w-4" aria-hidden="true" />
                      </a>
                    </Button>
                  ) : (
                    <Button
                      asChild
                      size="lg"
                      variant="outline"
                      className="rounded-full border-white/30 bg-transparent px-6 text-white hover:border-[#55E6A0] hover:bg-white/10 hover:text-white"
                    >
                      <Link to={page.cta.secondaryAction.to}>{page.cta.secondaryAction.label}</Link>
                    </Button>
                  ))}
              </div>
            </div>
          </Container>
        </section>
      )}
    </>
  );
}
