import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { Container } from '@/components/layout/Container';
import { Reveal } from '@/components/animations/Reveal';
import { ROUTES } from '@/constants/routes';

/**
 * Shared editorial sub-page header with breadcrumb navigation, crisp serif/sans
 * hierarchy, subtle forest canvas, and optional quick-jump anchor pills.
 */
export function PageHeader({
  eyebrow,
  title,
  description,
  breadcrumbLabel,
  parentBreadcrumb = null,
  anchors = [],
  actions = null,
}) {
  return (
    <section className="relative overflow-hidden border-b border-border bg-[#12261A] pb-14 pt-12 text-white sm:pb-16 sm:pt-16">
      {/* Subtle architectural botanical glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#22C55E]/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#D3B67A]/35 to-transparent"
      />

      <Container size="wide" className="relative z-10 space-y-8">
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-2 text-xs text-white/70"
        >
          <Link to={ROUTES.HOME} className="transition-colors hover:text-white">
            Home
          </Link>
          {parentBreadcrumb && (
            <>
              <ChevronRight className="h-3.5 w-3.5 text-white/40" aria-hidden="true" />
              <Link to={parentBreadcrumb.to} className="transition-colors hover:text-white">
                {parentBreadcrumb.label}
              </Link>
            </>
          )}
          <ChevronRight className="h-3.5 w-3.5 text-white/40" aria-hidden="true" />
          <span className="font-semibold text-[#D3B67A]">{breadcrumbLabel || title}</span>
        </nav>

        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <Reveal className="max-w-3xl space-y-4">
            {eyebrow && (
              <span className="inline-block font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#4ADE80]">
                {eyebrow}
              </span>
            )}
            <h1 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              {title}
            </h1>
            {description && (
              <p className="max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
                {description}
              </p>
            )}
          </Reveal>

          {actions && <div className="shrink-0">{actions}</div>}
        </div>

        {anchors.length > 0 && (
          <div className="flex flex-wrap items-center gap-2 border-t border-white/10 pt-5">
            <span className="mr-2 text-[11px] font-semibold uppercase tracking-wider text-white/50">
              Jump to:
            </span>
            {anchors.map((anchor) => (
              <a
                key={anchor.href}
                href={anchor.href}
                className="rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-white/85 transition-colors hover:border-[#4ADE80]/50 hover:bg-white/10 hover:text-white"
              >
                {anchor.label}
              </a>
            ))}
          </div>
        )}
      </Container>
    </section>
  );
}
