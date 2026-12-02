import { expect, test } from '@playwright/test';

test.describe('Home page', () => {
  test('introduces the profile and links to the CV', async ({ page }) => {
    await page.goto('/');

    await expect(
      page.getByRole('heading', { level: 1, name: 'Reşat Yıldız' }),
    ).toBeVisible();
    await expect(
      page.getByRole('link', { name: 'Download CV' }),
    ).toHaveAttribute('href', '/resat-yildiz-cv.pdf');
  });

  test('switches to Turkish and back', async ({ page }) => {
    await page.goto('/');

    await page.getByRole('link', { name: 'Türkçe' }).click();
    await expect(page).toHaveURL(/\/tr$/);
    await expect(page.locator('html')).toHaveAttribute('lang', 'tr');
    await expect(
      page.getByRole('heading', { level: 2, name: 'Deneyim', exact: true }),
    ).toBeVisible();

    await page.getByRole('link', { name: 'English' }).click();
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  });

  test('loads without runtime errors', async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (error) => errors.push(error.message));
    page.on('console', (message) => {
      if (message.type() === 'error') errors.push(message.text());
    });

    await page.goto('/');
    await page.waitForFunction(
      () =>
        new Promise((resolve) => {
          requestIdleCallback(() => {
            resolve(true);
          });
        }),
    );

    expect(errors).toEqual([]);
  });

  test('does not overflow horizontally', async ({ page }) => {
    await page.goto('/');

    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth,
    );

    expect(overflow).toBeLessThanOrEqual(0);
  });

  test('renders a localized 404 page', async ({ page }) => {
    const response = await page.goto('/tr/olmayan-sayfa');

    expect(response?.status()).toBe(404);
    await expect(
      page.getByRole('heading', { name: 'Sayfa bulunamadı' }),
    ).toBeVisible();
  });
});

test.describe('Theme', () => {
  test.describe('with a dark system preference', () => {
    test.use({ colorScheme: 'dark' });

    test('starts in dark mode', async ({ page }) => {
      await page.goto('/');

      await expect(page.locator('html')).toHaveClass(/dark/);
    });
  });

  test.describe('with a light system preference', () => {
    test.use({ colorScheme: 'light' });

    test('persists the selected theme across visits', async ({ page }) => {
      await page.goto('/');
      await expect(page.locator('html')).not.toHaveClass(/dark/);

      await page.getByRole('button', { name: 'Toggle dark mode' }).click();
      await expect(page.locator('html')).toHaveClass(/dark/);

      await page.reload();
      await expect(page.locator('html')).toHaveClass(/dark/);
    });
  });
});
