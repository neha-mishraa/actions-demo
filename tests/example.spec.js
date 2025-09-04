const { test, expect } = require('@playwright/test');

test('dummy e2e test - check page title', async ({ page }) => {
  await page.goto('https://example.com');
  await expect(page).toHaveTitle(/Example Domain/);
});
