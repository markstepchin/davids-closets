import { test, expect } from '@playwright/test';

test.describe('Homepage', () => {
  test('renders heading and CTA', async ({ page }) => {
    await page.goto('/');
    await expect(
      page.getByRole('heading', {
        level: 1,
        name: 'Custom closets & storage solutions in the Spokane area.',
      }),
    ).toBeVisible();
    await expect(page.getByRole('link', { name: 'Get a quote' }).first()).toBeVisible();
  });

  test('has correct page title', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveTitle(/David's Custom Closets/);
    await expect(page).toHaveTitle(/Custom closets in Spokane and Coeur d'Alene/);
  });

  test('has meta description', async ({ page }) => {
    await page.goto('/');
    const meta = page.locator('meta[name="description"]');
    await expect(meta).toHaveAttribute('content', /Custom reach-in, walk-in, garage, and pantry closets/);
  });

  test('header nav is only Home and About', async ({ page }) => {
    await page.goto('/');
    const nav = page.getByRole('navigation', { name: 'Primary navigation' });
    await expect(nav.getByRole('link', { name: 'Home' })).toBeVisible();
    await expect(nav.getByRole('link', { name: 'About' })).toBeVisible();
    await expect(nav.getByRole('link', { name: 'Services' })).toHaveCount(0);
    await expect(nav.getByRole('link', { name: 'Reviews' })).toHaveCount(0);
    await expect(nav.getByRole('link', { name: 'Blog' })).toHaveCount(0);
  });

  test('shows closet types with floor prices', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('heading', { level: 2, name: 'Reach-in' })).toBeVisible();
    await expect(page.getByRole('heading', { level: 2, name: 'Walk-in' })).toBeVisible();
    await expect(page.getByRole('heading', { level: 2, name: 'Garage' })).toBeVisible();
    await expect(page.getByRole('heading', { level: 2, name: 'Pantry' })).toBeVisible();
    await expect(page.getByText('From $2,000')).toBeVisible();
    await expect(page.getByText('From $3,500')).toBeVisible();
    await expect(page.getByText('From $2,500')).toBeVisible();
    await expect(page.getByText('From $1,500')).toBeVisible();
  });

  test('reviews section shows client quotes', async ({ page }) => {
    await page.goto('/');
    const reviews = page.locator('#reviews');
    await expect(reviews.getByRole('heading', { name: 'What our clients say' })).toBeVisible();
    await expect(reviews.getByText('Customer reviews')).toBeVisible();
    await expect(reviews.getByText('Mark S')).toBeVisible();
    await expect(reviews.getByText('Robert Johnson')).toBeVisible();
    await expect(reviews.getByText('Samantha Noris')).toBeVisible();
    await expect(reviews.getByText('Leave a review')).toBeVisible();
  });

  test('before/after sliders are keyboard operable', async ({ page }) => {
    await page.goto('/');
    const slider = page.getByRole('slider', { name: 'Compare before and after' }).first();
    await expect(slider).toBeVisible();
    await slider.focus();
    await expect(slider).toBeFocused();
  });
});
