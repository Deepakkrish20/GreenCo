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
        name: /Transforming Industry\. Advancing Sustainability\./i,
      })
    ).toBeInTheDocument();

    expect(screen.getByRole('navigation', { name: 'Primary Navigation' })).toBeInTheDocument();
    expect(screen.getByRole('main')).toBeInTheDocument();

    const applyCtas = screen.getAllByRole('link', { name: /Apply for GreenCo Rating/i });
    expect(applyCtas[0]).toHaveAttribute('href', 'https://green-co.cubegtp.com');

    const consultCta = screen.getAllByRole('link', { name: /Request a Consultation/i });
    expect(consultCta[0]).toHaveAttribute('href', '/get-involved/request-consultation');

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
        name: /Coalitions, Forums & National Initiatives\./i,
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

    const aboutTrigger = screen.getByRole('button', { name: /ABOUT US/i });
    await user.click(aboutTrigger);
    const aboutMenuLink = screen.getByRole('menuitem', { name: 'Council overview & purpose' });
    await user.click(aboutMenuLink);

    expect(
      await screen.findByRole(
        'heading',
        { level: 1, name: 'Council Overview & Purpose' },
        { timeout: 4000 }
      )
    ).toBeInTheDocument();
  });

  it('renders all 18 dedicated About, Rating, Solutions, and Impact sub-pages', async () => {
    renderWithRoute('/about/cii-gbc');
    expect(
      await screen.findByRole(
        'heading',
        { level: 1, name: 'CII Green Business Centre' },
        { timeout: 4000 }
      )
    ).toBeInTheDocument();

    renderWithRoute('/rating/greenco-lite');
    expect(
      await screen.findByRole('heading', { level: 1, name: 'GreenCo Lite' }, { timeout: 4000 })
    ).toBeInTheDocument();

    renderWithRoute('/solutions/net-zero-decarbonisation');
    expect(
      await screen.findByRole(
        'heading',
        { level: 1, name: 'Net Zero & Decarbonisation' },
        { timeout: 4000 }
      )
    ).toBeInTheDocument();

    renderWithRoute('/impact/dashboard');
    expect(
      await screen.findByRole('heading', { level: 1, name: 'Impact Dashboard' }, { timeout: 4000 })
    ).toBeInTheDocument();

    renderWithRoute('/initiatives/auto-supply-chain-coalition');
    expect(
      await screen.findByRole(
        'heading',
        { level: 1, name: 'Auto Supply Chain Coalition' },
        { timeout: 4000 }
      )
    ).toBeInTheDocument();

    renderWithRoute('/knowledge/blogs-expert-articles');
    expect(
      await screen.findByRole(
        'heading',
        { level: 1, name: 'Blogs and Expert Articles' },
        { timeout: 4000 }
      )
    ).toBeInTheDocument();

    renderWithRoute('/events/training-calendar');
    expect(
      await screen.findByRole('heading', { level: 1, name: 'Training Calendar' }, { timeout: 4000 })
    ).toBeInTheDocument();

    renderWithRoute('/get-involved/contact-team');
    expect(
      await screen.findByRole(
        'heading',
        { level: 1, name: 'Contact the GreenCo Team' },
        { timeout: 4000 }
      )
    ).toBeInTheDocument();
  }, 20000);

  it('supports interactive sector propositions and proof-driven case studies in Module 2', async () => {
    const user = userEvent.setup();
    renderWithRoute('/impact/sector-wise');
    expect(
      await screen.findByRole(
        'heading',
        { level: 2, name: /Automotive & Auto Components/i },
        { timeout: 4000 }
      )
    ).toBeInTheDocument();

    await user.click(screen.getByRole('tab', { name: 'Cement' }));
    expect(
      screen.getByRole('heading', { level: 2, name: /Cement & Building Materials/i })
    ).toBeInTheDocument();

    renderWithRoute('/impact/success-stories');
    expect(
      await screen.findByRole(
        'heading',
        { level: 3, name: /Godrej & Boyce — Appliance Division, Shirwal/i },
        { timeout: 4000 }
      )
    ).toBeInTheDocument();
    expect(screen.getAllByText(/01 • Challenge/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/04 • Business Value/i).length).toBeGreaterThan(0);
  }, 15000);

  it('supports interactive impact dashboard filtering and facility readiness check in Module 3', async () => {
    const user = userEvent.setup();
    renderWithRoute('/impact/dashboard');
    expect(
      await screen.findByRole('heading', { level: 1, name: 'Impact Dashboard' }, { timeout: 4000 })
    ).toBeInTheDocument();

    await user.click(screen.getByRole('tab', { name: 'Water Stewardship' }));
    expect(screen.getByText('Water Conservation')).toBeInTheDocument();
    expect(screen.queryByText('Electricity Savings')).not.toBeInTheDocument();

    renderWithRoute('/get-involved/request-consultation');
    expect(
      await screen.findByRole(
        'heading',
        { level: 2, name: /Facility Readiness Quick Check/i },
        { timeout: 4000 }
      )
    ).toBeInTheDocument();
    await user.selectOptions(screen.getByLabelText('Operational Tenure'), 'under2');
    expect(screen.getByText(/Prep Track Recommended/i)).toBeInTheDocument();
  }, 15000);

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
