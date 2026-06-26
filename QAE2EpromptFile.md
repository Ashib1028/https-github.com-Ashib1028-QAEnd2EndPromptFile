# User Story: SCRUm-101 - E-commerce Checkout Process

## Story Title
As a customer, I want to complete my purchase through a checkout so that I can order products online. 

## Story Description
Implement a complete checkout flow that allows customers to review their chart, enter shipping information, select payment method and confirm their order. The checkout process should be intutive, secure and provide clear feedback at each step. 

## AAplication URL
https://www.saucedemo.com

## Test Credentials
- Username: `standard_user`
- password: `secret_sauce`

## Acceptance Criteria

### AC1: Cart Review
- Given I am a logged-in user with items in my cart
- WHEN I navigate to the cart page
- THEN I should see all added items with their details (name, description, price, quantity)
- AND I should see the total price calculation
- AND I should have options to continue shopping or proceed to checkout

### AC2: Checkout Information Entry
- Given I am on the cart page with items
- WHEN I Click  the "Checkout" button
- THEN I should be redirected to the checkout information page
- AND I should see form felds for First Name, Last Name, and Zip/Postal Code
- AND all firlds should be mandatory
- WHEN I leave any filed empty and click Continue
- THEN I should see an error message indicating which field is required
