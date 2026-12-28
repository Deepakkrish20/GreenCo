import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Container } from '@/components/layout/Container';
import { Section } from '@/components/layout/Section';
import { Reveal } from '@/components/animations/Reveal';
import { StaggerGroup, StaggerItem } from '@/components/animations/StaggerGroup';
import { SectionHeading } from '@/components/sections/SectionHeading';
import { WaveHoverLayer } from '@/components/shared/WaveHoverLayer';
import { Badge } from '@/components/ui/Badge';
import { COLLECTIVE_ACTION_DATA } from '@/data/home';

/**
 * Step 05 — Collective Action homepage section showcasing the Auto Supply Chain Coalition,
 * Materials Circularity, Regional Forums, and MSME / State Regulatory Programmes.
 */
export function CollectiveActionSection() {
  return (
    <Section
      id="collective-action"
      surface="natural"
      spacing="lg"
      className="border-t border-border"
    >
      <Container size="wide" className="space-y-12">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <Reveal>
            <SectionHeading
              eyebrow={COLLECTIVE_ACTION_DATA.eyebrow}
              title={COLLECTIVE_ACTION_DATA.title}
              description={COLLECTIVE_ACTION_DATA.description}
            />
          </Reveal>
        </div>

        <StaggerGroup className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
          {COLLECTIVE_ACTION_DATA.items.map((item) => (
            <StaggerItem key={item.title}>
              <Link
                to={item.to}
                className="group wave-hover-card relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-border bg-white p-6 shadow-xs transition-all duration-fast hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <WaveHoverLayer />
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <Badge variant="mint">{item.tag}</Badge>
                    <span className="font-mono text-xs font-bold text-primary">{item.code}</span>
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold text-forest transition-colors group-hover:text-primary">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-foreground-secondary">
                    {item.summary}
                  </p>
                </div>

                <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-forest group-hover:text-primary">
                  <span>{item.ctaLabel}</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform duration-fast group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </span>
              </Link>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </Container>
    </Section>
  );
}
