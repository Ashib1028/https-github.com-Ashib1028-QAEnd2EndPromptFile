import { test, expect } from '@playwright/test';
import { login } from './checkoutHelpers';

test.describe('Sauce Demo Checkout Workflow - Login', () => {
  test('Login with valid credentials succeeds', async ({ page }) => {
    await login(page);
    await expect(page.locator('.inventory_list')).toBeVisible();
    await expect(page.locator('.shopping_cart_link')).toBeVisible();
  });
});
