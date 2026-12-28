import { CheckCircle2, ExternalLink, FileDown, Mail, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Container } from '@/components/layout/Container';
import { Section } from '@/components/layout/Section';
import { CTABanner } from '@/components/sections/CTABanner';
import { SectionHeading } from '@/components/sections/SectionHeading';
import { PageHeader } from '@/components/shared/PageHeader';
import { WaveHoverLayer } from '@/components/shared/WaveHoverLayer';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';

/**
 * Clean, structured, reusable layout for GreenCo informational sub-pages.
 * Renders verified stats, narrative paragraphs, checklists, cards, data tables,
 * step sequences, FAQs, downloadable PDFs, officer contacts, and CTAs.
 */
export function SubPageLayout({ page }) {
  return (
    <>
      <PageHeader
        eyebrow={page.eyebrow}
        title={page.title}
        description={page.description}
        breadcrumbLabel={page.breadcrumbLabel || page.title}
        parentBreadcrumb={page.parentBreadcrumb}
        anchors={
          page.sections?.map((sec) => ({ label: sec.navLabel || sec.title, href: `#${sec.id}` })) ||
          []
        }
        actions={
          page.headerAction && (
            <Button asChild size="lg" variant="secondary" className="rounded-full">
              {page.headerAction.external ? (
                <a href={page.headerAction.href} target="_blank" rel="noopener noreferrer">
                  {page.headerAction.label}
                  <ExternalLink className="ml-1.5 h-4 w-4" aria-hidden="true" />
                </a>
              ) : (
                <Link to={page.headerAction.to}>{page.headerAction.label}</Link>
              )}
            </Button>
          )
        }
      />

      {page.sections?.map((sec, idx) => (
        <Section
          key={sec.id}
          id={sec.id}
          surface={idx % 2 === 0 ? 'white' : 'natural'}
          spacing="lg"
          className={idx > 0 ? 'border-t border-border' : undefined}
        >
          <Container size="wide" className="space-y-10">
            <SectionHeading eyebrow={sec.eyebrow} title={sec.title} description={sec.description} />

            {sec.paragraphs?.length > 0 && (
              <div className="max-w-4xl space-y-4 text-base leading-relaxed text-foreground-secondary">
                {sec.paragraphs.map((p) => (
                  <p key={p.slice(0, 32)}>{p}</p>
                ))}
              </div>
            )}

            {sec.stats?.length > 0 && (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {sec.stats.map((st) => (
                  <div
                    key={st.label}
                    className="group wave-hover-card relative overflow-hidden rounded-2xl border border-border bg-white p-5 shadow-xs"
                  >
                    <WaveHoverLayer />
                    <div className="font-display text-2xl font-bold text-forest sm:text-3xl">
                      {st.value}
                    </div>
                    <p className="mt-1.5 text-xs font-semibold uppercase tracking-wider text-primary">
                      {st.label}
                    </p>
                    {st.helper && (
                      <p className="mt-1 text-xs text-foreground-secondary">{st.helper}</p>
                    )}
                  </div>
                ))}
              </div>
            )}

            {sec.cards?.length > 0 && (
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                {sec.cards.map((card) => (
                  <div
                    key={card.title}
                    className="group wave-hover-card relative flex flex-col justify-between overflow-hidden rounded-2xl border border-border bg-white p-6 shadow-xs"
                  >
                    <WaveHoverLayer />
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        {card.tag && <Badge variant="mint">{card.tag}</Badge>}
                        {card.code && (
                          <span className="font-mono text-xs font-bold text-primary">
                            {card.code}
                          </span>
                        )}
                      </div>
                      <h3 className="mt-3 font-display text-lg font-bold text-forest">
                        {card.title}
                      </h3>
                      {card.summary && (
                        <p className="mt-2 text-sm leading-relaxed text-foreground-secondary">
                          {card.summary}
                        </p>
                      )}
                      {card.bullets?.length > 0 && (
                        <ul className="mt-4 space-y-2 border-t border-border pt-3 text-xs text-foreground-secondary">
                          {card.bullets.map((b) => (
                            <li key={b} className="flex items-start gap-2">
                              <CheckCircle2
                                className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary"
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
                        className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-forest hover:text-primary"
                      >
                        <span>{card.linkLabel || 'Open Resource'}</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                    {card.to && (
                      <Link
                        to={card.to}
                        className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-forest hover:text-primary"
                      >
                        <span>{card.linkLabel || 'Explore Details'} →</span>
                      </Link>
                    )}
                  </div>
                ))}
              </div>
            )}

            {sec.checklist?.length > 0 && (
              <ul className="grid grid-cols-1 gap-3 rounded-2xl border border-border bg-white p-6 sm:grid-cols-2">
                {sec.checklist.map((item) => (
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
            )}

            {sec.tags?.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {sec.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-border bg-white px-3.5 py-1.5 text-xs font-semibold text-forest"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}

            {sec.table && (
              <div className="overflow-x-auto rounded-2xl border border-border bg-white shadow-xs">
                <table className="w-full min-w-[540px] text-left text-sm">
                  <thead className="border-b border-border bg-surface-natural text-xs font-bold uppercase tracking-wider text-forest">
                    <tr>
                      {sec.table.headers.map((h) => (
                        <th key={h} className="px-4 py-3.5">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border text-foreground-secondary">
                    {sec.table.rows.map((row, rIdx) => (
                      <tr key={rIdx} className="hover:bg-surface-natural/60">
                        {row.map((cell, cIdx) => (
                          <td
                            key={cIdx}
                            className={
                              cIdx === 0 ? 'px-4 py-3 font-semibold text-forest' : 'px-4 py-3'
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
              <div className="space-y-4">
                {sec.faqs.map((faq) => (
                  <div
                    key={faq.q}
                    className="rounded-2xl border border-border bg-white p-5 shadow-xs"
                  >
                    <h3 className="font-display text-base font-bold text-forest">{faq.q}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-foreground-secondary">
                      {faq.a}
                    </p>
                  </div>
                ))}
              </div>
            )}

            {sec.structuredCaseStudies?.length > 0 && (
              <div className="space-y-6">
                {sec.structuredCaseStudies.map((cs) => (
                  <article
                    key={cs.company}
                    className="group wave-hover-card relative overflow-hidden rounded-3xl border border-border bg-white p-6 shadow-xs sm:p-8"
                  >
                    <WaveHoverLayer />
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
                      <div>
                        <span className="text-[11px] font-bold uppercase tracking-wider text-primary">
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
                        <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-foreground-muted">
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
                      <div className="rounded-2xl border border-primary/25 bg-surface-mist p-4">
                        <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-forest">
                          03 • Measurable Results
                        </span>
                        <p className="mt-2 text-xs font-medium leading-relaxed text-forest sm:text-sm">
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
                  </article>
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
                    className="group wave-hover-card relative flex items-center justify-between gap-3 overflow-hidden rounded-2xl border border-border bg-white p-4 transition-colors hover:border-forest"
                  >
                    <WaveHoverLayer />
                    <div className="min-w-0">
                      {doc.tag && (
                        <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-primary">
                          {doc.tag}
                        </span>
                      )}
                      <p className="mt-0.5 truncate text-sm font-semibold text-forest">
                        {doc.title}
                      </p>
                    </div>
                    <FileDown className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                  </a>
                ))}
              </div>
            )}

            {sec.contacts?.length > 0 && (
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {sec.contacts.map((person) => (
                  <div
                    key={person.email + person.area}
                    className="group wave-hover-card relative overflow-hidden rounded-2xl border border-border bg-white p-5 shadow-xs"
                  >
                    <WaveHoverLayer />
                    <span className="text-[11px] font-bold uppercase tracking-wider text-primary">
                      {person.area}
                    </span>
                    <h3 className="mt-1.5 font-display text-base font-bold text-forest">
                      {person.name}
                    </h3>
                    <p className="text-xs text-foreground-secondary">{person.role}</p>
                    <div className="mt-4 space-y-1.5 border-t border-border pt-3 text-xs text-foreground-secondary">
                      <a
                        href={`mailto:${person.email}`}
                        className="flex items-center gap-2 hover:text-forest"
                      >
                        <Mail className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                        <span className="truncate">{person.email}</span>
                      </a>
                      <a
                        href={`tel:${person.phone.replace(/[^+\d]/g, '')}`}
                        className="flex items-center gap-2 hover:text-forest"
                      >
                        <Phone className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                        <span>{person.phone}</span>
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </Container>
        </Section>
      ))}

      {page.cta && (
        <Section surface="white" spacing="md" className="border-t border-border">
          <Container size="wide">
            <CTABanner
              variant="forest"
              eyebrow={page.cta.eyebrow}
              title={page.cta.title}
              description={page.cta.description}
              primaryAction={page.cta.primaryAction}
              secondaryAction={page.cta.secondaryAction}
            />
          </Container>
        </Section>
      )}
    </>
  );
}
