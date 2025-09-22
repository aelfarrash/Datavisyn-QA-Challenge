import { test, expect, Page } from '@playwright/test';

const STORY_ID = 'features-detail-panel-examples--detail-panel-enabled';
const STORY_URL = `/iframe.html?id=${STORY_ID}&viewMode=story`;

async function openStory(page: Page) {
  await page.goto(STORY_URL, { waitUntil: 'domcontentloaded' });
  const table = page.getByRole('table');
  await table.waitFor({ state: 'visible' });
  return table;
}

test('verifies table basic structure', async ({ page }) => {
  const table = await openStory(page);
  
  // Check that table is visible
  await expect(table).toBeVisible();
  
  // Check for table headers
  const headers = table.locator('thead th');
  const headerCount = await headers.count();
  expect(headerCount).toBeGreaterThan(0);
  
  // Check for table rows
  const rows = table.locator('tbody tr');
  const rowCount = await rows.count();
  expect(rowCount).toBeGreaterThan(0);
  
  // Verify table has proper styling classes
  const tableClass = await table.getAttribute('class');
  expect(tableClass).toContain('mantine-Table');
});

test('verifies table dimensions and content', async ({ page }) => {
  const table = await openStory(page);
  
  // Check that table has proper dimensions
  const tableBox = await table.boundingBox();
  expect(tableBox).toBeTruthy();
  expect(tableBox!.width).toBeGreaterThan(0);
  expect(tableBox!.height).toBeGreaterThan(0);
  
  // Check for proper table structure
  const thead = table.locator('thead');
  const tbody = table.locator('tbody');
  
  await expect(thead).toBeVisible();
  await expect(tbody).toBeVisible();
  
  // Check that cells have content
  const firstCell = table.locator('tbody tr:first-child td:first-child');
  const cellText = await firstCell.textContent();
  expect(cellText).toBeTruthy();
  expect(cellText!.trim().length).toBeGreaterThan(0);
});

test('verifies table accessibility', async ({ page }) => {
  const table = await openStory(page);
  
  // Check for proper ARIA attributes
  const tableRole = await table.getAttribute('role');
  expect(tableRole).toBe('table');
  
  // Check for table headers
  const headers = table.locator('thead th');
  const headerCount = await headers.count();
  expect(headerCount).toBeGreaterThan(0);
  
  // Verify headers have text content
  for (let i = 0; i < Math.min(headerCount, 3); i++) {
    const header = headers.nth(i);
    const headerText = await header.textContent();
    expect(headerText).toBeTruthy();
    expect(headerText!.trim().length).toBeGreaterThan(0);
  }
  
  // Check for interactive elements
  const interactiveElements = table.locator('button, [role="button"], input, select');
  const interactiveCount = await interactiveElements.count();
  expect(interactiveCount).toBeGreaterThan(0);
});
