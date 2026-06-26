import { test, expect } from '@playwright/test';
import { addProductToCart, addProductsToCart, goToCart, login } from './checkoutHelpers';

test.describe('Sauce Demo Checkout Workflow - Cart', () => {
  test('Cart page displays selected product details', async ({ page }) => {
    await login(page);
    const productName = await addProductToCart(page);
    await goToCart(page);

    const cartItem = page.locator('.cart_item').first();
    await expect(cartItem.locator('.inventory_item_name')).toHaveText(productName || '');
    await expect(cartItem.locator('.inventory_item_desc')).toBeVisible();
    await expect(cartItem.locator('.inventory_item_price')).toBeVisible();
    await expect(cartItem.locator('.cart_quantity')).toHaveText('1');
    await expect(page.locator('.cart_list')).toBeVisible();
    await expect(page.locator('[data-test="continue-shopping"]')).toBeVisible();
    await expect(page.locator('[data-test="checkout"]')).toBeVisible();
  });

  test('Continue shopping returns to the inventory page without losing items in cart', async ({ page }) => {
    await login(page);
    const selectedProducts = await addProductsToCart(page, 2);
    await goToCart(page);
    await page.click('[data-test="continue-shopping"]');
    await expect(page).toHaveURL(/.*inventory.html/);
    await expect(page.locator('.shopping_cart_badge')).toHaveText('2');
    const cartBadge = page.locator('.shopping_cart_badge');
    await expect(cartBadge).toBeVisible();
    await expect(page.locator('.inventory_list')).toBeVisible();
  });
});
