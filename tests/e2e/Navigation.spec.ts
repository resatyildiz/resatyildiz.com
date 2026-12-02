import { expect, test } from '@playwright/test';

test.describe('Navigation', () => {
  test('renders the homepage', async ({ page }) => {
    await page.goto('/');

    await expect(
      page.getByRole('heading', {
        name: 'Who am I?',
      }),
    ).toBeVisible();
  });
});
