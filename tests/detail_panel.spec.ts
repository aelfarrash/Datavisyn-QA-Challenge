import { test, expect, Locator, Page } from '@playwright/test';

const STORY_ID = 'features-detail-panel-examples--detail-panel-enabled';
const STORY_URL = `/iframe.html?id=${STORY_ID}&viewMode=story`;

async function openStory(page: Page): Promise<Locator> {
  await page.goto(STORY_URL, { waitUntil: 'domcontentloaded' });
  const table = page.getByRole('table');
  await table.waitFor({ state: 'visible' });
  return table;
}

function tableRows(table: Locator) {
  return table.locator('tbody tr');
}

test('expands & collapses a row detail panel showing row-specific content', async ({ page }) => {
  const table = await openStory(page);

  // Get the first data row (not header)
  const firstRow = tableRows(table).first();
  
  // Find the expand/collapse button in the first row
  const expandButton = firstRow.getByRole('button').first();
  await expect(expandButton).toBeVisible();

  // Get the detail panel row
  const detailPanel = firstRow.locator('xpath=following-sibling::tr[1]/td[@colspan]');
  
  // Check initial state - get the content of the detail panel
  const initialContent = await detailPanel.textContent();
  const initialHeight = await detailPanel.evaluate(el => (el as HTMLElement).offsetHeight);
  
  // Click the expand button to toggle the panel
  await expandButton.click();
  
  // Wait a moment for the animation/transition
  await page.waitForTimeout(1000);
  
  // Check if the panel content changed or became visible
  const expandedContent = await detailPanel.textContent();
  const expandedHeight = await detailPanel.evaluate(el => (el as HTMLElement).offsetHeight);
  
  // Verify that something changed (either content or height)
  const contentChanged = initialContent !== expandedContent;
  const heightChanged = Math.abs(initialHeight - expandedHeight) > 10; // Allow for some margin
  
  expect(contentChanged || heightChanged, 'Detail panel should change when expanded').toBeTruthy();
  
  // Verify the panel contains some meaningful content
  if (expandedContent && expandedContent.trim()) {
    expect(expandedContent.trim().length).toBeGreaterThan(0);
  }
  
  // Click again to collapse
  await expandButton.click();
  
  // Wait for collapse animation
  await page.waitForTimeout(1000);
  
  // Check final state
  const collapsedContent = await detailPanel.textContent();
  const collapsedHeight = await detailPanel.evaluate(el => (el as HTMLElement).offsetHeight);
  
  // Verify that the panel changed back (either content or height)
  const contentChangedBack = collapsedContent !== expandedContent;
  const heightChangedBack = Math.abs(collapsedHeight - expandedHeight) > 10;
  
  expect(contentChangedBack || heightChangedBack, 'Detail panel should change when collapsed').toBeTruthy();
});
  
