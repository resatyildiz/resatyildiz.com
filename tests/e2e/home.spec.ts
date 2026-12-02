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
