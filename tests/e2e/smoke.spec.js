import { expect, test } from '@playwright/test';

test('home page renders complete editorial experience, navigation, and institutional footer', async ({
  page,
}) => {
  await page.goto('/');
  await expect(
    page.getByRole('heading', {
      level: 1,
      name: /Indian Industry's Benchmark for Environmental Performance\./i,
    })
  ).toBeVisible();
  await expect(page.getByRole('navigation', { name: 'Primary Navigation' })).toBeVisible();
  await expect(page.getByRole('contentinfo')).toBeVisible();
});
