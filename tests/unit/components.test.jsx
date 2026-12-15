import { describe, expect, it } from 'vitest';
import { render, screen, waitForElementToBeRemoved } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { Leaf } from 'lucide-react';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { TextLink } from '@/components/ui/TextLink';
import { SectionHeading } from '@/components/sections/SectionHeading';
import { StatsGrid } from '@/components/sections/StatBlock';
import { FeatureGrid } from '@/components/sections/FeatureGrid';
import { CertificationCard } from '@/components/sections/CertificationCard';
import { CTABanner } from '@/components/sections/CTABanner';
import { MediaTextSection } from '@/components/sections/MediaTextSection';

describe('Design System Reusable Components', () => {
  it('opens and closes mobile menu with persistent Portal Login CTA', async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter>
        <Header />
      </MemoryRouter>
    );

    const toggle = screen.getByRole('button', { name: 'Open navigation menu' });
    await user.click(toggle);

    const mobileNav = screen.getByRole('navigation', { name: 'Mobile Navigation' });
    expect(mobileNav).toBeInTheDocument();
    expect(mobileNav.querySelector('a[href="https://green-co.cubegtp.com"]')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Close navigation menu' }));
    await waitForElementToBeRemoved(() =>
      screen.queryByRole('navigation', { name: 'Mobile Navigation' })
    );
  });

  it('closes desktop dropdown on Escape key', async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter>
        <Header />
      </MemoryRouter>
    );

    const trigger = screen.getByRole('button', { name: /Rating System/i });
    await user.click(trigger);
    expect(trigger).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByRole('menu', { name: 'Rating System submenu' })).toBeInTheDocument();

    await user.keyboard('{Escape}');
    expect(trigger).toHaveAttribute('aria-expanded', 'false');
  });

  it('renders UI primitives, layout sections, and content cards accurately', () => {
    render(
      <MemoryRouter>
        <Button variant="forest">Forest CTA</Button>
        <Badge variant="gold">Gold Tier</Badge>
        <TextLink to="/rating" showArrow>
          Explore Framework
        </TextLink>
        <SectionHeading eyebrow="Overview" title="GreenCo System" description="Framework summary" />
        <StatsGrid items={[{ value: '737+', label: 'Rated Companies' }]} />
        <FeatureGrid
          items={[
            {
              icon: <Leaf className="h-5 w-5" />,
              title: 'Energy Efficiency',
              description: 'Benchmarking thermal and electrical consumption.',
            },
          ]}
        />
        <CertificationCard
          tierLabel="Platinum"
          tierVariant="platinum"
          title="Sample Facility"
          meta={[{ label: 'Validity', value: '36 Months' }]}
        />
        <MediaTextSection
          eyebrow="Case Study"
          title="Circular Water Stewardship"
          description="Zero liquid discharge transformation."
          media={<div data-testid="media-slot" />}
          mediaCaption="Verified industrial implementation"
        />
        <CTABanner
          title="Begin Certification"
          primaryAction={{ label: 'Apply Now', href: 'https://portal.greenco.in/' }}
        />
        <Footer />
      </MemoryRouter>
    );

    expect(screen.getByRole('button', { name: 'Forest CTA' })).toBeInTheDocument();
    expect(screen.getByText('Gold Tier')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Explore Framework' })).toBeInTheDocument();
    expect(screen.getByText('737+')).toBeInTheDocument();
    expect(screen.getByText('Energy Efficiency')).toBeInTheDocument();
    expect(screen.getByText('Sample Facility')).toBeInTheDocument();
    expect(screen.getByTestId('media-slot')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Apply Now' })).toBeInTheDocument();
    const footer = screen.getByRole('contentinfo');
    expect(footer).toBeInTheDocument();
    expect(screen.getByText('Madanmohan Reddy N')).toBeInTheDocument();
    expect(screen.getByText('Shiny Samuel')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Scroll back to top' })).toBeInTheDocument();
  });
});
