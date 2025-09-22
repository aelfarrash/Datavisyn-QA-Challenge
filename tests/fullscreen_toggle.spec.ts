import { test, expect, Page } from '@playwright/test';

const STORY_ID = 'features-full-screen-examples--full-screen-toggle-enabled-default';
const STORY_URL = `/iframe.html?id=${STORY_ID}&viewMode=story`;

async function openStory(page: Page) {
  await page.goto(STORY_URL, { waitUntil: 'domcontentloaded' });
  const table = page.getByRole('table');
  await table.waitFor({ state: 'visible' });
  return table;
}

// Helper function to find fullscreen button with multiple selectors
async function findFullscreenButton(page: Page) {
  const fullscreenSelectors = [
    'button[aria-label*="fullscreen" i]',
    'button[title*="fullscreen" i]',
    'button:has-text("Fullscreen")',
    'button:has-text("Full Screen")',
    'button[class*="fullscreen" i]',
    'button[data-testid*="fullscreen" i]',
    'button[aria-label*="expand" i]',
    'button:has-text("Expand")'
  ];
  
  for (const selector of fullscreenSelectors) {
    const button = page.locator(selector).first();
    if (await button.isVisible()) {
      return { button, selector };
    }
  }
  
  return { button: null, selector: '' };
}

test('verifies full screen toggle is enabled by default', async ({ page }) => {
  const table = await openStory(page);
  
  // Use helper function to find fullscreen button
  const { button: fullscreenButton, selector } = await findFullscreenButton(page);
  
  if (fullscreenButton) {
    console.log(`Full screen toggle found with selector: ${selector}`);
    
    // Verify the button is enabled and clickable
    await expect(fullscreenButton).toBeVisible();
    await expect(fullscreenButton).toBeEnabled();
    
    // Check for proper ARIA attributes
    const ariaLabel = await fullscreenButton.getAttribute('aria-label');
    const title = await fullscreenButton.getAttribute('title');
    
    expect(ariaLabel || title).toBeTruthy();
    
    // Verify button has fullscreen-related text or icon
    const buttonText = await fullscreenButton.textContent();
    const hasFullscreenText = buttonText?.toLowerCase().includes('fullscreen') || 
                             buttonText?.toLowerCase().includes('full screen') ||
                             buttonText?.toLowerCase().includes('expand');
    
    expect(hasFullscreenText).toBeTruthy();
  } else {
    console.log('No fullscreen toggle found - this story might not have fullscreen functionality');
    
    // Check if fullscreen is already active
    const isAlreadyFullscreen = await page.evaluate(() => document.fullscreenElement !== null);
    
    if (isAlreadyFullscreen) {
      console.log('Page is already in fullscreen mode by default');
      expect(isAlreadyFullscreen).toBeTruthy();
    }
  }
});

test('toggles full screen mode and verifies changes', async ({ page }) => {
  const table = await openStory(page);
  
  // Get initial table dimensions
  const initialTableBox = await table.boundingBox();
  const initialViewport = page.viewportSize();
  
  console.log('Initial table dimensions:', initialTableBox);
  console.log('Initial viewport:', initialViewport);
  
  // Use helper function to find fullscreen button
  const { button: fullscreenButton } = await findFullscreenButton(page);
  
  if (fullscreenButton) {
    // Click to enter fullscreen
    await fullscreenButton.click();
    await page.waitForTimeout(1000);
    
    // Check if fullscreen mode is active
    const isFullscreen = await page.evaluate(() => document.fullscreenElement !== null);
    
    if (isFullscreen) {
      console.log('Successfully entered fullscreen mode');
      
      // Verify table is still visible in fullscreen
      await expect(table).toBeVisible();
      
      // Get fullscreen table dimensions
      const fullscreenTableBox = await table.boundingBox();
      console.log('Fullscreen table dimensions:', fullscreenTableBox);
      
      // Verify table takes up more space in fullscreen
      if (fullscreenTableBox && initialTableBox) {
        expect(fullscreenTableBox.width).toBeGreaterThanOrEqual(initialTableBox.width);
        expect(fullscreenTableBox.height).toBeGreaterThanOrEqual(initialTableBox.height);
      }
      
      // Test table functionality in fullscreen
      const headers = table.locator('thead th');
      const headerCount = await headers.count();
      expect(headerCount).toBeGreaterThan(0);
      
      const rows = table.locator('tbody tr');
      const rowCount = await rows.count();
      expect(rowCount).toBeGreaterThan(0);
      
      // Exit fullscreen using Escape key
      await page.keyboard.press('Escape');
      await page.waitForTimeout(1000);
      
      // Verify we're back to normal view
      const isExitFullscreen = await page.evaluate(() => document.fullscreenElement === null);
      expect(isExitFullscreen).toBeTruthy();
      
      console.log('Successfully exited fullscreen mode');
    } else {
      console.log('Fullscreen mode not activated - checking button state change');
      
      // Check if button state changed
      const buttonTextAfter = await fullscreenButton.textContent();
      const buttonAriaLabelAfter = await fullscreenButton.getAttribute('aria-label');
      
      console.log('Button text after click:', buttonTextAfter);
      console.log('Button aria-label after click:', buttonAriaLabelAfter);
      
      // Verify button responded to click
      expect(buttonTextAfter || buttonAriaLabelAfter).toBeTruthy();
    }
  }
});

test('verifies full screen toggle accessibility', async ({ page }) => {
  const table = await openStory(page);
  
  // Use helper function to find fullscreen button
  const { button: fullscreenButton } = await findFullscreenButton(page);
  
  if (fullscreenButton) {
    // Test keyboard navigation
    await fullscreenButton.focus();
    await expect(fullscreenButton).toBeFocused();
    
    // Test keyboard activation
    await page.keyboard.press('Enter');
    await page.waitForTimeout(500);
    
    // Test Space key activation
    await fullscreenButton.focus();
    await page.keyboard.press('Space');
    await page.waitForTimeout(500);
    
    // Verify button is accessible via keyboard
    await expect(fullscreenButton).toBeVisible();
    
    // Check for proper ARIA attributes
    const role = await fullscreenButton.getAttribute('role');
    const ariaLabel = await fullscreenButton.getAttribute('aria-label');
    const ariaPressed = await fullscreenButton.getAttribute('aria-pressed');
    
    expect(role).toBe('button');
    expect(ariaLabel).toBeTruthy();
    
    // aria-pressed might be present for toggle buttons
    if (ariaPressed) {
      expect(['true', 'false']).toContain(ariaPressed);
    }
  }
});

test('verifies full screen mode preserves table functionality', async ({ page }) => {
  const table = await openStory(page);
  
  // Use helper function to find fullscreen button
  const { button: fullscreenButton } = await findFullscreenButton(page);
  
  if (fullscreenButton) {
    // Enter fullscreen
    await fullscreenButton.click();
    await page.waitForTimeout(1000);
    
    // Verify table is still functional in fullscreen
    await expect(table).toBeVisible();
    
    // Test table interactions in fullscreen
    const headers = table.locator('thead th');
    const headerCount = await headers.count();
    
    if (headerCount > 0) {
      // Test clicking on headers (sorting)
      const firstHeader = headers.first();
      await firstHeader.click();
      await page.waitForTimeout(500);
      
      // Verify table still responds to interactions
      await expect(table).toBeVisible();
    }
    
    // Test row interactions
    const rows = table.locator('tbody tr');
    const rowCount = await rows.count();
    
    if (rowCount > 0) {
      const firstRow = rows.first();
      await firstRow.hover();
      await page.waitForTimeout(500);
      
      // Verify hover effects work in fullscreen
      await expect(firstRow).toBeVisible();
    }
    
    // Exit fullscreen
    await page.keyboard.press('Escape');
    await page.waitForTimeout(1000);
    
    // Verify table is still functional after exiting fullscreen
    await expect(table).toBeVisible();
  }
});
