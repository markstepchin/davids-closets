import { test, expect } from '@playwright/test';

test.describe('Quote page', () => {
  test('renders the consultation form', async ({ page }) => {
    await page.goto('/contact');
    await expect(page.getByRole('heading', { level: 1, name: 'Request a Free Consultation' })).toBeVisible();
    await expect(page.getByLabel(/^name/i)).toBeVisible();
    await expect(page.getByLabel(/phone/i).first()).toBeVisible();
    await expect(page.getByLabel(/^email/i)).toBeVisible();
    await expect(page.getByLabel(/^city/i)).toBeVisible();
    await expect(page.getByLabel(/what would you like to organize/i)).toBeVisible();
    await expect(page.getByLabel(/approximate budget/i)).toBeVisible();
    await expect(page.getByLabel(/when are you looking to start/i)).toBeVisible();
    await expect(page.getByLabel(/anything else we should know/i)).toBeVisible();
    await expect(page.getByRole('checkbox', { name: /agree to be contacted/i })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Request My Free Consultation' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'What happens next' })).toBeVisible();
    await expect(page.getByRole('link', { name: /call/i }).first()).toBeVisible();
    await expect(page.getByRole('link', { name: /email/i })).toHaveCount(0);
  });
});
