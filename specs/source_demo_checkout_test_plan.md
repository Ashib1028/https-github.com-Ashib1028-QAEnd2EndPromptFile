# Source Demo Checkout Test Plan

## Project
- Story ID: SCRUM-101
- Application: https://www.saucedemo.com
- Test Credentials: standard_user / secret_sauce

## Objective
Validate the end-to-end checkout flow for Sauce Demo, including cart review, checkout information entry, overview validation, and order confirmation.

## Assumptions
- Tests start from a fresh browser session.
- The user is not logged in at the start of each scenario.
- The cart is empty before each scenario.
- The Sauce Demo site is reachable and stable.

## Test Scenarios

### 1. Happy path: login, add product, checkout, and confirm order
**Steps:**
1. Open the Sauce Demo login page.
2. Enter valid credentials and submit.
3. Add one product to the cart.
4. Open the cart page.
5. Verify product name, description, price, quantity, and total.
6. Click Checkout.
7. Enter valid first name, last name, and postal code.
8. Continue to the overview page.
9. Verify item total, tax, and final total.
10. Finish checkout.
11. Verify the order confirmation page and return to products.

**Expected Results:**
- Login succeeds.
- Cart shows the selected item correctly.
- Checkout information is accepted.
- Overview totals are displayed.
- Order completion page appears with confirmation text.

### 2. Negative validation: missing first name
**Steps:**
1. Log in and add one product to the cart.
2. Open the cart page and click Checkout.
3. Leave First Name blank.
4. Enter valid Last Name and Postal Code.
5. Click Continue.

**Expected Results:**
- The page stays on checkout information.
- A validation error appears for the missing First Name.

### 3. Negative validation: missing last name
**Steps:**
1. Log in and add one product to the cart.
2. Open the cart page and click Checkout.
3. Enter valid First Name.
4. Leave Last Name blank.
5. Enter valid Postal Code.
6. Click Continue.

**Expected Results:**
- The page stays on checkout information.
- A validation error appears for the missing Last Name.

### 4. Negative validation: missing postal code
**Steps:**
1. Log in and add one product to the cart.
2. Open the cart page and click Checkout.
3. Enter valid First Name and Last Name.
4. Leave Postal Code blank.
5. Click Continue.

**Expected Results:**
- The page stays on checkout information.
- A validation error appears for the missing Postal Code.

### 5. Cart review and continue shopping navigation
**Steps:**
1. Log in and add two products to the cart.
2. Open the cart page.
3. Verify both products are listed with names, descriptions, and prices.
4. Click Continue Shopping.

**Expected Results:**
- Both items remain in the cart.
- The app returns to the product inventory page.

### 6. Price calculation edge case: multiple products and totals
**Steps:**
1. Log in and add two products to the cart.
2. Open the cart page.
3. Verify the displayed item total equals the sum of product prices.
4. Proceed to checkout and enter valid customer information.
5. Verify tax and final total values on the overview page.

**Expected Results:**
- Item total, tax, and final total match the expected calculation based on selected products.

## Deliverables
- Playwright tests in `tests/source_demo_checkout/`
- Test report in `reports/source_demo_checkout_test_report.md`
- Supporting test plan in `specs/source_demo_checkout_test_plan.md`
