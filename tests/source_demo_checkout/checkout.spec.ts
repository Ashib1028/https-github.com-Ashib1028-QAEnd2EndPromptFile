import { test, expect } from '@playwright/test';
import { addProductToCart, enterCheckoutInformation, finishCheckout, goToCart, login, getFinalTotal, getItemTotal, getTaxTotal, addProductsToCart, startCheckout } from './checkoutHelpers';

test.describe('Sauce Demo Checkout Workflow - Checkout', () => {
  test('Complete checkout flow with valid customer information', async ({ page }) => {
    await login(page);
    await addProductToCart(page);
    await goToCart(page);
    await startCheckout(page);
    await enterCheckoutInformation(page, 'Ashib', 'Rahman', '12345');
    await expect(page).toHaveURL(/.*checkout-step-two.html/);

    await expect(page.locator('.summary_info')).toBeVisible();
    const itemTotal = await getItemTotal(page);
    const taxTotal = await getTaxTotal(page);
    const finalTotal = await getFinalTotal(page);

    expect(parseFloat(finalTotal)).toBeGreaterThan(parseFloat(itemTotal));
    expect(parseFloat(taxTotal)).toBeGreaterThanOrEqual(0);

    await finishCheckout(page);
    await expect(page.locator('.complete-header')).toContainText('Thank you for your order');
    await expect(page.locator('.complete-text')).toContainText('Your order has been dispatched');
  });

  test('Multiple products checkout calculates totals correctly', async ({ page }) => {
    await login(page);
    const products = await addProductsToCart(page, 2);
    await goToCart(page);
    await startCheckout(page);
    await enterCheckoutInformation(page, 'Ashib', 'Rahman', '12345');

    const itemTotal = parseFloat(await getItemTotal(page));
    const taxTotal = parseFloat(await getTaxTotal(page));
    const finalTotal = parseFloat(await getFinalTotal(page));

    expect(itemTotal).toBeGreaterThan(0);
    expect(finalTotal).toBeCloseTo(itemTotal + taxTotal, 2);
    await finishCheckout(page);
    await expect(page.locator('.complete-header')).toBeVisible();
    await expect(page.locator('.complete-text')).toContainText('Your order has been dispatched');

    await expect(products.length).toBe(2);
  });
});
