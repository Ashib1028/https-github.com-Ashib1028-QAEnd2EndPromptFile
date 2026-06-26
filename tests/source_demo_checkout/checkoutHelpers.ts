import { expect, Page } from '@playwright/test';

export const sauceDemoBase = 'https://www.saucedemo.com';
export const credentials = {
  username: 'standard_user',
  password: 'secret_sauce',
};

export async function login(page: Page) {
  await page.goto(`${sauceDemoBase}/`);
  await expect(page.locator('#user-name')).toBeVisible();
  await page.fill('#user-name', credentials.username);
  await page.fill('#password', credentials.password);
  await page.click('#login-button');
  await expect(page).toHaveURL(/.*inventory.html/);
}

export async function addProductToCart(page: Page, productIndex = 0) {
  const items = page.locator('.inventory_item');
  const itemCount = await items.count();
  expect(itemCount).toBeGreaterThanOrEqual(1);
  const product = items.nth(productIndex);
  const productName = await product.locator('.inventory_item_name').textContent();
  await product.locator('button:has-text("Add to cart")').click();
  return productName?.trim() || '';
}

export async function addProductsToCart(page: Page, count: number) {
  const items = page.locator('.inventory_item');
  const itemCount = await items.count();
  expect(itemCount).toBeGreaterThan(0);
  const selected: string[] = [];
  for (let index = 0; index < Math.min(count, itemCount); index++) {
    const product = items.nth(index);
    const productName = await product.locator('.inventory_item_name').textContent();
    await product.locator('button:has-text("Add to cart")').click();
    selected.push(productName?.trim() || `product-${index}`);
  }
  return selected;
}

export async function goToCart(page: Page) {
  await page.click('.shopping_cart_link');
  await expect(page).toHaveURL(/.*cart.html/);
}

export async function startCheckout(page: Page) {
  await page.click('[data-test="checkout"]');
  await expect(page).toHaveURL(/.*checkout-step-one.html/);
}

export async function enterCheckoutInformation(page: Page, firstName: string, lastName: string, postalCode: string) {
  await expect(page.locator('[data-test="firstName"]')).toBeVisible();
  await page.fill('[data-test="firstName"]', firstName);
  await page.fill('[data-test="lastName"]', lastName);
  await page.fill('[data-test="postalCode"]', postalCode);
  await page.click('[data-test="continue"]');
}

export async function finishCheckout(page: Page) {
  await page.click('[data-test="finish"]');
  await expect(page).toHaveURL(/.*checkout-complete.html/);
}

export async function getItemTotal(page: Page) {
  const subtotalText = await page.locator('.summary_subtotal_label').textContent();
  return subtotalText?.replace(/[^0-9.]/g, '') || '';
}

export async function getTaxTotal(page: Page) {
  const taxText = await page.locator('.summary_tax_label').textContent();
  return taxText?.replace(/[^0-9.]/g, '') || '';
}

export async function getFinalTotal(page: Page) {
  const totalText = await page.locator('.summary_total_label').textContent();
  return totalText?.replace(/[^0-9.]/g, '') || '';
}
