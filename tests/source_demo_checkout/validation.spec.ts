import { test, expect } from '@playwright/test';
import { addProductToCart, enterCheckoutInformation, goToCart, login, startCheckout } from './checkoutHelpers';

test.describe('Sauce Demo Checkout Workflow - Validation', () => {
  test('Shows validation error when first name is missing', async ({ page }) => {
    await login(page);
    await addProductToCart(page);
    await goToCart(page);
    await startCheckout(page);
    await enterCheckoutInformation(page, '', 'Rahman', '12345');
    await expect(page.locator('[data-test="error"]')).toContainText('First Name is required');
    await expect(page).toHaveURL(/.*checkout-step-one.html/);
  });

  test('Shows validation error when last name is missing', async ({ page }) => {
    await login(page);
    await addProductToCart(page);
    await goToCart(page);
    await startCheckout(page);
    await enterCheckoutInformation(page, 'Ashib', '', '12345');
    await expect(page.locator('[data-test="error"]')).toContainText('Last Name is required');
    await expect(page).toHaveURL(/.*checkout-step-one.html/);
  });

  test('Shows validation error when postal code is missing', async ({ page }) => {
    await login(page);
    await addProductToCart(page);
    await goToCart(page);
    await startCheckout(page);
    await enterCheckoutInformation(page, 'Ashib', 'Rahman', '');
    await expect(page.locator('[data-test="error"]')).toContainText('Postal Code is required');
    await expect(page).toHaveURL(/.*checkout-step-one.html/);
  });
});
