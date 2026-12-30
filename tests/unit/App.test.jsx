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
      await screen.findByRole(
        'heading',
        {
          level: 1,
          name: /Transforming Industry\. Advancing Sustainability\./i,
        },
        { timeout: 4000 }
      )
    ).toBeInTheDocument();

    expect(screen.getByRole('navigation', { name: 'Primary Navigation' })).toBeInTheDocument();
    expect(screen.getByRole('main')).toBeInTheDocument();

    const applyCtas = screen.getAllByRole('link', { name: /Apply for GreenCo Rating/i });
    expect(applyCtas[0]).toHaveAttribute('href', 'https://green-co.cubegtp.com');

    const consultCta = screen.getAllByRole('link', { name: /Request a Consultation/i });
    expect(consultCta[0]).toHaveAttribute('href', '/get-involved/request-consultation');

    expect(screen.getAllByAltText('Confederation of Indian Industry')).toHaveLength(2);
    expect(screen.getAllByAltText('GreenCo')).toHaveLength(2);
    expect(screen.getByText(/1,500\+ Companies Advancing GreenCo/i)).toBeInTheDocument();
    expect(screen.getAllByText(/CII GreenCo Summit 2026/i).length).toBeGreaterThan(0);

    // Module 02 homepage sections (Whole-GreenCo aligned headings)
    expect(
      screen.getByRole('heading', {
        level: 2,
        name: /Advancing India’s Industrial Green Transition\./i,
      })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', {
        level: 2,
        name: /Nine Ecological Domains Guiding Industry\./i,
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
        name: /Circularity, Water Positivity & Operational Net Zero\./i,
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
        name: /Industry Pioneers Advancing Sustainability\./i,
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

  it('renders visual-first interactive About subpages accurately', async () => {
    const user = userEvent.setup();

    renderWithRoute('/about/council-overview');
    expect(
      await screen.findByRole(
        'heading',
        { level: 1, name: 'Council Overview & Purpose' },
        { timeout: 4000 }
      )
    ).toBeInTheDocument();
    await user.click(screen.getByRole('tab', { name: 'National & State Ecosystem' }));
    expect(
      await screen.findByText(/Industry–Government–Civil Society Convergence/i)
    ).toBeInTheDocument();

    renderWithRoute('/about/vision-mission');
    expect(
      await screen.findByRole(
        'heading',
        { level: 1, name: 'Vision, Mission & Journey' },
        { timeout: 4000 }
      )
    ).toBeInTheDocument();
    await user.click(screen.getByRole('tab', { name: '2022–2026' }));
    expect(
      await screen.findByText(/Specialized Decarbonization & 1,201\+ Rated Entries/i)
    ).toBeInTheDocument();

    renderWithRoute('/about/leadership-governance');
    expect(
      await screen.findByRole(
        'heading',
        { level: 1, name: 'Leadership & Governance' },
        { timeout: 4000 }
      )
    ).toBeInTheDocument();
    expect(screen.getByText('Mr. Vikram Kasbekar')).toBeInTheDocument();
    expect(screen.getByText('N Muthusezhiyan')).toBeInTheDocument();
    await user.click(screen.getByRole('tab', { name: /STAGE 03/i }));
    expect(await screen.findByText(/Independent Judges’ Panel Award/i)).toBeInTheDocument();

    renderWithRoute('/about/cii-gbc');
    expect(
      await screen.findByRole(
        'heading',
        { level: 1, name: 'CII Green Business Centre' },
        { timeout: 4000 }
      )
    ).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: /Open Assessment Portal/i })
    ).toHaveAttribute('href', 'https://green-co.cubegtp.com');
  }, 20000);

  it('renders interactive visual Rating subpages accurately', async () => {
    const user = userEvent.setup();

    renderWithRoute('/rating/framework-criteria');
    expect(
      await screen.findByRole('heading', { level: 1, name: 'Framework & Criteria' }, { timeout: 4000 })
    ).toBeInTheDocument();
    await user.click(screen.getByRole('tab', { name: 'Version / RSPCB Specification' }));
    expect(await screen.findByText('Energy Efficiency')).toBeInTheDocument();

    renderWithRoute('/rating/levels-benefits');
    expect(
      await screen.findByRole(
        'heading',
        { level: 1, name: 'Rating Levels & Benefits' },
        { timeout: 4000 }
      )
    ).toBeInTheDocument();
    await user.click(screen.getByRole('tab', { name: /550 – 649 pts/i }));
    expect(await screen.findByText('25% Reduction')).toBeInTheDocument();

    renderWithRoute('/rating/process-eligibility');
    expect(
      await screen.findByRole(
        'heading',
        { level: 1, name: 'Process, Eligibility & FAQs' },
        { timeout: 4000 }
      )
    ).toBeInTheDocument();
    await user.click(screen.getByRole('tab', { name: /STEP 04/i }));
    expect(await screen.findByText(/STAGE 04 OF 06/i)).toBeInTheDocument();
    await user.type(screen.getByLabelText('Filter eligible sectors'), 'Airports');
    expect(screen.getByText(/Showing 1 of 24 Verified Sectors/i)).toBeInTheDocument();

    renderWithRoute('/rating/greenco-lite');
    expect(
      await screen.findByRole('heading', { level: 1, name: 'GreenCo Lite' }, { timeout: 4000 })
    ).toBeInTheDocument();
    expect(screen.getByText('Energy Efficiency & Utilities')).toBeInTheDocument();
  }, 20000);

  it('renders interactive innovative Solutions & Services subpages accurately', async () => {
    const user = userEvent.setup();

    renderWithRoute('/solutions/sustainability-strategy');
    expect(
      await screen.findByRole(
        'heading',
        { level: 1, name: 'Sustainability Strategy' },
        { timeout: 4000 }
      )
    ).toBeInTheDocument();
    await user.click(screen.getByRole('tab', { name: /PHASE 02/i }));
    expect(
      await screen.findByText(/Strategic Roadmap & Capex Prioritization/i)
    ).toBeInTheDocument();

    renderWithRoute('/solutions/net-zero-decarbonisation');
    expect(
      await screen.findByRole(
        'heading',
        { level: 1, name: 'Net Zero & Decarbonisation' },
        { timeout: 4000 }
      )
    ).toBeInTheDocument();
    await user.click(screen.getByRole('tab', { name: /LEVER 03/i }));
    expect(
      await screen.findByText(/Eliminate Hard-to-Abate Thermal Scope 1 Emissions/i)
    ).toBeInTheDocument();

    renderWithRoute('/solutions/water-waste-circularity');
    expect(
      await screen.findByRole(
        'heading',
        { level: 1, name: 'Water, Waste & Circularity' },
        { timeout: 4000 }
      )
    ).toBeInTheDocument();
    await user.click(screen.getByRole('tab', { name: /CERT 02/i }));
    expect(
      await screen.findByRole('link', { name: /Inquire for Water Neutrality Certification/i })
    ).toBeInTheDocument();

    renderWithRoute('/solutions/lca-carbon-supply-chain');
    expect(
      await screen.findByRole(
        'heading',
        { level: 1, name: 'LCA, Carbon & Supply Chain' },
        { timeout: 4000 }
      )
    ).toBeInTheDocument();
    await user.click(
      screen.getByRole('button', { name: /Carbon Border Adjustment Mechanism/i })
    );
    expect(
      await screen.findByText(/Embedded Intensity → EU Importer XML/i)
    ).toBeInTheDocument();

    renderWithRoute('/solutions/training-implementation');
    expect(
      await screen.findByRole(
        'heading',
        { level: 1, name: 'Training & Implementation' },
        { timeout: 4000 }
      )
    ).toBeInTheDocument();
    await user.click(screen.getByRole('tab', { name: /Day 02/i }));
    expect(
      await screen.findByText(/Ecofriendly Environment & Innovation/i)
    ).toBeInTheDocument();
  }, 25000);

  it('renders redesigned AboutPage preserving all CII, GBC, pillar, and careers content', async () => {
    renderWithRoute('/about');
    expect(
      await screen.findByRole('heading', { level: 1, name: 'About GreenCo' }, { timeout: 4000 })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 2, name: /Confederation of Indian Industry \(CII\)/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', {
        level: 2,
        name: /CII–Sohrabji Godrej Green Business Centre \(GBC\)/i,
      })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 2, name: /Work With CII-GreenCo Technical Leadership/i })
    ).toBeInTheDocument();
    expect(screen.getByText('N Muthusezhiyan')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Portal Registration/i })).toHaveAttribute(
      'href',
      'https://green-co.cubegtp.com'
    );
  }, 15000);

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
