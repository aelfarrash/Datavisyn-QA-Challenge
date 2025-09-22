import { test, expect } from '@playwright/test';

test('verifies Mantine React Table Storybook loads correctly', async ({ page }) => {
  await page.goto('https://www.mantine-react-table.dev/iframe.html?args=&id=features-detail-panel-examples--detail-panel-enabled&viewMode=story');
  await expect(page).toHaveTitle('features-detail-panel-examples--detail-panel-enabled');
  
  // Verify the table is present
  const table = page.getByRole('table');
  await expect(table).toBeVisible();
});

