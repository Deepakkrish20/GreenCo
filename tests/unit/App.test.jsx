import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { MotionProvider } from '@/components/animations/MotionProvider';
import { SmoothScrollProvider } from '@/context/SmoothScrollContext';
import { AppRoutes } from '@/routes/AppRoutes';

function renderWithRoute(initialEntry = '/') {
  return render(
    <MemoryRouter initialEntries={[initialEntry]}>
      <MotionProvider>
        <SmoothScrollProvider>
          <AppRoutes />
        </SmoothScrollProvider>
      </MotionProvider>
    </MemoryRouter>
  );
}

describe('Application Routing & Homepage Hero Experience', () => {
  it('renders the production Home hero with navigation landmarks, CTAs, and KPI footprint', async () => {
    renderWithRoute('/');
    expect(
      await screen.findByRole('heading', {
        level: 1,
        name: /Indian Industry's Benchmark for Environmental Performance\./i,
      })
    ).toBeInTheDocument();

    expect(screen.getByRole('navigation', { name: 'Primary Navigation' })).toBeInTheDocument();
    expect(screen.getByRole('main')).toBeInTheDocument();

    const applyCtas = screen.getAllByRole('link', { name: /Apply for GreenCo Rating/i });
    expect(applyCtas[0]).toHaveAttribute('href', 'https://green-co.cubegtp.com');

    const exploreCta = screen.getByRole('link', { name: /Explore Rating System/i });
    expect(exploreCta).toHaveAttribute('href', '/rating');

    expect(screen.getAllByAltText('Confederation of Indian Industry')).toHaveLength(2);
    expect(screen.getAllByAltText('GreenCo')).toHaveLength(2);
    expect(screen.getByText('Companies Working on GreenCo')).toBeInTheDocument();
    expect(screen.getAllByText(/CII GreenCo Summit 2026/i).length).toBeGreaterThan(0);

    // Module 02 homepage sections
    expect(
      screen.getByRole('heading', {
        level: 2,
        name: /A Pioneering Standard Built With Indian Industry\./i,
      })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', {
        level: 2,
        name: /1,000-Point Holistic Performance Evaluation\./i,
      })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', {
        level: 2,
        name: /Our National Environmental Footprint\./i,
      })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', {
        level: 2,
        name: /Targeted Sustainability Certifications\./i,
      })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', {
        level: 2,
        name: /Recent GreenCo Rated Companies\./i,
      })
    ).toBeInTheDocument();

    const hondaCardLink = screen.getByRole('link', {
      name: /Visit Honda Motorcycle & Scooter India Pvt Ltd official website/i,
    });
    expect(hondaCardLink).toHaveAttribute('href', 'https://www.honda2wheelersindia.com/');
    expect(hondaCardLink).toHaveAttribute('target', '_blank');
  });

  it('navigates between routes via React Router and dropdown menu', async () => {
    const user = userEvent.setup();
    renderWithRoute('/');
    await screen.findByRole('heading', { level: 1 });

    const aboutTrigger = screen.getByRole('button', { name: /About/i });
    await user.click(aboutTrigger);
    const aboutMenuLink = screen.getByRole('menuitem', { name: 'About CII & GreenCo' });
    await user.click(aboutMenuLink);

    expect(
      await screen.findByRole('heading', { level: 1, name: 'About GreenCo' }, { timeout: 4000 })
    ).toBeInTheDocument();
  });

  it('renders dedicated Rating, Companies, Resources, Events, and Contact internal pages', async () => {
    renderWithRoute('/rating');
    expect(
      await screen.findByRole(
        'heading',
        {
          level: 1,
          name: /Holistic 1,000-Point Environmental Framework\./i,
        },
        { timeout: 4000 }
      )
    ).toBeInTheDocument();
    expect(screen.getByText(/6-Stage GreenCo Certification Process/i)).toBeInTheDocument();

    renderWithRoute('/companies');
    expect(
      await screen.findByRole(
        'heading',
        { level: 1, name: /GreenCo Rated Companies Directory/i },
        { timeout: 4000 }
      )
    ).toBeInTheDocument();

    renderWithRoute('/resources');
    expect(
      await screen.findByRole(
        'heading',
        {
          level: 1,
          name: /Guides, Publications & Accredited Experts\./i,
        },
        { timeout: 4000 }
      )
    ).toBeInTheDocument();

    renderWithRoute('/events');
    expect(
      await screen.findByRole(
        'heading',
        { level: 1, name: /2026 National GreenCo Calendar\./i },
        { timeout: 4000 }
      )
    ).toBeInTheDocument();

    renderWithRoute('/contact');
    expect(
      await screen.findByRole(
        'heading',
        {
          level: 1,
          name: /Connect With the GreenCo Technical Desk\./i,
        },
        { timeout: 4000 }
      )
    ).toBeInTheDocument();
  }, 15000);

  it('renders the 404 NotFound route for unknown paths', async () => {
    renderWithRoute('/non-existent-route');
    expect(
      await screen.findByRole('heading', { level: 1, name: 'Page Not Found' })
    ).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Return to Home' })).toBeInTheDocument();
  });
});
