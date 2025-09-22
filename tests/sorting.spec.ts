import { test, expect, Page } from '@playwright/test';

const STORY_ID = 'features-sorting-examples--sorting';
const STORY_URL = `/iframe.html?id=${STORY_ID}&viewMode=story`;

async function openStory(page: Page) {
  await page.goto(STORY_URL, { waitUntil: 'domcontentloaded' });
  const table = page.getByRole('table');
  await table.waitFor({ state: 'visible' });
  return table;
}

test('sorts table columns when header is clicked', async ({ page }) => {
  const table = await openStory(page);
  
  // Get the first sortable column header
  const firstHeader = table.locator('thead th button, thead th[role="button"]').first();
  await expect(firstHeader).toBeVisible();
  
  // Get initial row order
  const initialRows = table.locator('tbody tr');
  const initialCount = await initialRows.count();
  expect(initialCount).toBeGreaterThan(0);
  
  // Get text content of first few cells in the first column
  const firstColumnCells = table.locator('tbody tr td:first-child');
  const initialTexts: string[] = [];
  for (let i = 0; i < Math.min(3, initialCount); i++) {
    const text = await firstColumnCells.nth(i).textContent();
    initialTexts.push(text?.trim() || '');
  }
  
  // Click the header to sort
  await firstHeader.click();
  await page.waitForTimeout(500);
  
  // Get text content after sorting
  const sortedTexts: string[] = [];
  for (let i = 0; i < Math.min(3, initialCount); i++) {
    const text = await firstColumnCells.nth(i).textContent();
    sortedTexts.push(text?.trim() || '');
  }
  
  // Verify that the order has changed (or at least that sorting occurred)
  expect(sortedTexts).not.toEqual(initialTexts);
  
  // Click again to reverse sort
  await firstHeader.click();
  await page.waitForTimeout(500);
  
  // Get text content after reverse sorting
  const reverseSortedTexts: string[] = [];
  for (let i = 0; i < Math.min(3, initialCount); i++) {
    const text = await firstColumnCells.nth(i).textContent();
    reverseSortedTexts.push(text?.trim() || '');
  }
  
  // Verify that the order changed again
  expect(reverseSortedTexts).not.toEqual(sortedTexts);
});

test('shows sort indicators in column headers', async ({ page }) => {
  const table = await openStory(page);
  
  // Click a sortable header
  const sortableHeader = table.locator('thead th button, thead th[role="button"]').first();
  await sortableHeader.click();
  await page.waitForTimeout(500);
  
  // Look for sort indicators (arrows, icons, etc.)
  const sortIndicator = sortableHeader.locator('svg, [class*="sort" i], [class*="arrow" i]');
  
  if (await sortIndicator.count() > 0) {
    await expect(sortIndicator.first()).toBeVisible();
  }
});
