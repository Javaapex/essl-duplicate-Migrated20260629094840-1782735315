# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: auth.setup.ts >> create authenticated session
- Location: auth.setup.ts:7:6

# Error details

```
Error: Auth setup failed: still on login page after submitting credentials. Check that the test user was registered successfully and credentials are correct.
```

# Page snapshot

```yaml
- generic [ref=e3]:
  - generic [ref=e5]:
    - heading "Sign in to your account" [level=2] [ref=e6]
    - paragraph [ref=e7]: Invalid email or password
    - textbox "Enter email" [ref=e9]: playwright_test_user@example.com
    - textbox "Enter password" [ref=e11]: PlaywrightTest123!
    - button "Login" [active] [ref=e12] [cursor=pointer]
  - paragraph [ref=e14]:
    - text: Don't have an account?
    - link "Click here to register" [ref=e15] [cursor=pointer]:
      - /url: /register
```

# Test source

```ts
  1  | import { test as setup, expect } from '@playwright/test';
  2  | import path from 'path';
  3  | 
  4  | const baseUrl = process.env.BASE_URL || 'http://localhost:64110';
  5  | export const authFile = path.join(__dirname, 'auth.json');
  6  | 
  7  | setup('create authenticated session', async ({ page }) => {
  8  | 
  9  |   // Register the test user (safe to fail if already registered)
  10 |   try {
  11 |     await page.goto(`${baseUrl}/register`);
  12 |     await page.waitForLoadState('networkidle');
  13 |   await page.locator('[placeholder="Firstname"]').fill('TestUser');
  14 |   await page.locator('[placeholder="Lastname"]').fill('Playwright');
  15 |   await page.locator('[placeholder="Email"]').fill('playwright_test_user@example.com');
  16 |   await page.locator('[placeholder="Password"]').fill('PlaywrightTest123!');
  17 |   await page.locator('[placeholder="Birthdate"]').fill('1990-01-15');
  18 |   await page.locator('[placeholder="Phone"]').fill('1234567890');
  19 |   await page.locator('[placeholder="Address"]').fill('123 Test Street');
  20 |     await page.locator('button:has-text("Register"), input[type=submit], button').click();
  21 |     await page.waitForLoadState('networkidle');
  22 |   } catch (_) {}
  23 | 
  24 |   // Login with the dynamically detected locators for this application
  25 |   await page.goto(`${baseUrl}/`);
  26 |   await page.waitForLoadState('networkidle');
  27 |   await page.locator('[placeholder="Enter email"]').fill('playwright_test_user@example.com');
  28 |   await page.locator('[placeholder="Enter password"]').fill('PlaywrightTest123!');
  29 |   await page.locator('button:has-text("Login"), input[type=submit], button').click();
  30 | 
  31 |   // Wait for API response — networkidle ensures the auth request completes
  32 |   await page.waitForLoadState('networkidle');
  33 | 
  34 |   // Verify login succeeded: should have navigated away from the login page
  35 |   const loginPageIndicator = page.locator('[placeholder="Enter email"]');
  36 |   const stillOnLogin = await loginPageIndicator.isVisible().catch(() => false);
  37 |   if (stillOnLogin) {
> 38 |     throw new Error(
     |           ^ Error: Auth setup failed: still on login page after submitting credentials. Check that the test user was registered successfully and credentials are correct.
  39 |       'Auth setup failed: still on login page after submitting credentials. ' +
  40 |       'Check that the test user was registered successfully and credentials are correct.'
  41 |     );
  42 |   }
  43 | 
  44 |   // Save cookies + localStorage so all tests in the "tests" project reuse this session
  45 |   await page.context().storageState({ path: authFile });
  46 | });
  47 | 
```