import { test as setup, expect } from '@playwright/test';
import path from 'path';

const baseUrl = process.env.BASE_URL || 'http://localhost:64110';
export const authFile = path.join(__dirname, 'auth.json');

setup('create authenticated session', async ({ page }) => {

  // Register the test user (safe to fail if already registered)
  try {
    await page.goto(`${baseUrl}/register`);
    await page.waitForLoadState('networkidle');
  await page.locator('[placeholder="Firstname"]').fill('TestUser');
  await page.locator('[placeholder="Lastname"]').fill('Playwright');
  await page.locator('[placeholder="Email"]').fill('playwright_test_user@example.com');
  await page.locator('[placeholder="Password"]').fill('PlaywrightTest123!');
  await page.locator('[placeholder="Birthdate"]').fill('1990-01-15');
  await page.locator('[placeholder="Phone"]').fill('1234567890');
  await page.locator('[placeholder="Address"]').fill('123 Test Street');
    await page.locator('button:has-text("Register"), input[type=submit], button').click();
    await page.waitForLoadState('networkidle');
  } catch (_) {}

  // Login with the dynamically detected locators for this application
  await page.goto(`${baseUrl}/`);
  await page.waitForLoadState('networkidle');
  await page.locator('[placeholder="Enter email"]').fill('playwright_test_user@example.com');
  await page.locator('[placeholder="Enter password"]').fill('PlaywrightTest123!');
  await page.locator('button:has-text("Login"), input[type=submit], button').click();

  // Wait for API response — networkidle ensures the auth request completes
  await page.waitForLoadState('networkidle');

  // Verify login succeeded: should have navigated away from the login page
  const loginPageIndicator = page.locator('[placeholder="Enter email"]');
  const stillOnLogin = await loginPageIndicator.isVisible().catch(() => false);
  if (stillOnLogin) {
    throw new Error(
      'Auth setup failed: still on login page after submitting credentials. ' +
      'Check that the test user was registered successfully and credentials are correct.'
    );
  }

  // Save cookies + localStorage so all tests in the "tests" project reuse this session
  await page.context().storageState({ path: authFile });
});
