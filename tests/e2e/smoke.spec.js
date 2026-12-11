import { expect, test } from '@playwright/test';

test('home page renders complete editorial experience, navigation, and institutional footer', async ({
  page,
}) => {
  const errors = [];
  page.on('pageerror', (err) => errors.push(err.message));

  await page.goto('/');
  await expect(
    page.getByRole('heading', {
      level: 1,
      name: /Indian Industry's Benchmark for Environmental Performance\./i,
    })
  ).toBeVisible();
  await expect(page.getByRole('navigation', { name: 'Primary Navigation' })).toBeVisible();
  await expect(page.getByRole('contentinfo')).toBeVisible();

  // Clicking advisory service card redirects directly to /contact with service selected
  await page.getByRole('link', { name: /Carbon Border Adjustment Mechanism \(CBAM\)/i }).click();
  await expect(page).toHaveURL(/\/contact\?service=/);
  await expect(page.locator('#contact-topic')).toHaveValue(
    'Carbon Border Adjustment Mechanism (CBAM)'
  );
  expect(errors).toEqual([]);
});

test('all navigation routes, hash targets, and filters resolve cleanly', async ({ page }) => {
  const routeChecks = [
    { path: '/about', heading: 'About GreenCo' },
    { path: '/about#careers', heading: 'About GreenCo', hash: '#careers' },
    { path: '/rating', heading: 'Holistic 1,000-Point Environmental Framework.' },
    { path: '/rating#process', heading: 'Holistic 1,000-Point Environmental Framework.', hash: '#process' },
    { path: '/rating#programs', heading: 'Holistic 1,000-Point Environmental Framework.', hash: '#programs' },
    { path: '/companies', heading: 'GreenCo Rated Companies Directory' },
    { path: '/companies#forum', heading: 'GreenCo Rated Companies Directory', hash: '#forum' },
    { path: '/resources', heading: 'Guides, Publications & Accredited Experts.' },
    { path: '/resources#case-studies', heading: 'Guides, Publications & Accredited Experts.', hash: '#case-studies' },
    { path: '/resources#facilitators', heading: 'Guides, Publications & Accredited Experts.', hash: '#facilitators' },
    { path: '/resources#videos', heading: 'Guides, Publications & Accredited Experts.', hash: '#videos' },
    { path: '/events', heading: '2026 National GreenCo Calendar.' },
    { path: '/contact', heading: 'Connect With the GreenCo Technical Desk.' },
  ];

  for (const rc of routeChecks) {
    await page.goto(rc.path);
    await expect(page.getByRole('heading', { level: 1, name: rc.heading })).toBeVisible();
    if (rc.hash) {
      await expect(page.locator(rc.hash)).toBeVisible();
    }
  }

  // Search filter in 1,201-unit Rated Companies Registry
  await page.goto('/companies');
  await page.getByLabel('Filter rated companies by name, city, or state').fill('Titan');
  await expect(page.locator('tbody tr').first()).toContainText(/Titan/i);
});
