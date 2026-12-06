const { test, expect } = require('@playwright/test');

test('Multi-page mobile app works across all tabs', async ({ page }) => {
  await page.goto('/demo');
  await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();

  // Navigate to Tasks
  await page.getByRole('link', { name: /Tasks/i }).click();
  await expect(page.getByRole('heading', { name: 'Tasks' })).toBeVisible();
  await page.getByPlaceholder('Add a new task...').fill('Ship Android APK');
  await page.getByRole('button', { name: 'Add Task' }).click();
  await expect(page.getByText('Ship Android APK')).toBeVisible();

  // Navigate to Wallet
  await page.getByRole('link', { name: /Wallet/i }).click();
  await expect(page.getByRole('heading', { name: 'Wallet' })).toBeVisible();
  await expect(page.getByTestId('wallet-balance')).toHaveText('₹4,550');

  // Navigate to Settings
  await page.getByRole('link', { name: /Settings/i }).click();
  await expect(page.getByRole('heading', { name: 'Settings' })).toBeVisible();
});
