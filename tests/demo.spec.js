const { test, expect } = require('@playwright/test');

test("Viren's Khakhra E2E flow", async ({ page }) => {
  await page.goto('/');

  // Unlock 4-digit PIN (1234)
  for (const d of ['1', '2', '3', '4']) {
    await page.getByRole('button', { name: d, exact: true }).click();
  }

  await expect(page.getByRole('heading', { name: "Viren's Khakhra" })).toBeVisible();

  // Navigate to Orders
  await page.getByRole('link', { name: 'Orders', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'New Order' })).toBeVisible({ timeout: 15000 });

  // Navigate to Packing
  await page.getByRole('link', { name: 'Packing', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Packing & Stock' })).toBeVisible({ timeout: 15000 });

  // Navigate to More -> Father's Report
  await page.getByRole('link', { name: 'More', exact: true }).click();
  await page.getByRole('link', { name: "Father's Report" }).click();
  await expect(page.getByRole('heading', { name: "Father's Daily Report" })).toBeVisible({ timeout: 15000 });
});
