# QAE2E.md

# QA End-to-End Workflow

## Project Information

**Story ID:** SCRUM-101

**Story Title:**
As a customer, I want to complete my purchase through checkout so that I can order products online.

**Application URL:**
[https://www.saucedemo.com](https://www.saucedemo.com)

## Test Credentials

| Username        | Password       |
| --------------- | -------------- |
| `standard_user` | `secret_sauce` |

---

# Repository Configuration

## GitHub Repository

**Repository URL:**

```text
https://github.com/Ashib1028/https-github.com-Ashib1028-QAEnd2EndPromptFile.git
```

**Default Branch:**

```text
main
```

---

# Objective

Validate the complete end-to-end checkout workflow using AI agents, Playwright MCP Browser Tools, and GitHub MCP Server.

The workflow should:

* Read and understand the user story.
* Generate a comprehensive test plan.
* Perform exploratory testing.
* Generate Playwright automation scripts.
* Execute and heal failed tests automatically.
* Produce a detailed Markdown test report.
* Commit all generated artifacts to the configured GitHub repository.

---

# Step 1 - Read User Story

## Tool

File System

## Action

Read the user story from:

```text
user_stories/Scrum101_e-commerce_checkout.md
```

## Objective

Analyze and summarize the following information:

* Story Title
* Business Objective
* Application URL
* Test Credentials
* Acceptance Criteria
* Functional Requirements

## Expected Output

Generate a structured summary containing:

* Business Goal
* Functional Scope
* Acceptance Criteria
* Required Test Data

---

# Step 2 - Create Test Plan

## Agent

Playwright Test Planner Agent

## Action

Explore the application and analyze the acceptance criteria.

## Objective

Generate a comprehensive test plan covering:

### Happy Path

* Login using valid credentials
* Add products to cart
* Navigate to Cart
* Verify cart details
* Proceed to Checkout
* Enter valid customer information
* Continue to the next checkout step

### Negative Scenarios

* Empty First Name
* Empty Last Name
* Empty Zip/Postal Code
* All fields left blank

### Edge Cases

* Single product checkout
* Multiple product checkout
* Verify total price calculation
* Continue Shopping navigation
* Browser refresh during checkout
* Cart persistence

## Output

Save the generated test plan as:

```text
specs/source_demo_checkout_test_plan.md
```

---

# Step 3 - Exploratory Testing

## Tool

Playwright MCP Browser Tools

## Action

Execute every scenario defined in the generated test plan.

## Verify

### Login

* User can log in successfully.

### Product Selection

* Products can be added to the cart.

### Cart Review

Verify:

* Product Name
* Product Description
* Product Price
* Product Quantity
* Total Price
* Continue Shopping button
* Checkout button

### Checkout Information

Verify:

* First Name field
* Last Name field
* Zip/Postal Code field
* Continue button
* Cancel button

### Form Validation

Verify:

* Missing First Name
* Missing Last Name
* Missing Zip Code
* Appropriate validation messages

## Capture

* Screenshots
* Expected Results
* Actual Results
* Defects
* Console Errors (if any)

## Deliverables

* Exploratory Testing Notes
* Screenshot Evidence
* Defect Documentation

---

# Step 4 - Generate Automation Scripts

## Agent

Playwright Test Generator Agent

## Action

Generate JavaScript Playwright automation scripts using:

* User Story
* Acceptance Criteria
* Test Plan
* Exploratory Testing Findings

## Output Directory

```text
tests/source_demo_checkout/
```

## Suggested File Structure

```text
tests/
└── source_demo_checkout/
    ├── login.spec.js
    ├── cart.spec.js
    ├── checkout.spec.js
    ├── validation.spec.js
    └── utils/
```

## Best Practices

* JavaScript Playwright
* Robust selectors
* Explicit waits
* Assertions
* Page Object Model (recommended)
* Independent test cases
* Reusable helper methods
* Configurable test data
* Multi-browser execution
* Clean and maintainable code

---

# Step 5 - Execute and Heal Tests

## Agent

Playwright Test Healer Agent

## Action

Execute the generated Playwright test suite.

## If Failures Occur

Automatically:

* Diagnose the failure.
* Identify flaky tests.
* Repair broken selectors.
* Improve wait strategies.
* Retry execution.
* Update the automation scripts if healing is successful.

## Expected Output

Generate an execution summary containing:

* Total Tests
* Passed
* Failed
* Skipped
* Healed Tests
* Remaining Failures
* Execution Duration

---

# Step 6 - Generate Test Report

## Agent

GitHub Copilot Agent

## Action

Generate a comprehensive Markdown report.

## Report Contents

### Executive Summary

Include:

* Story ID
* Story Title
* Application URL
* Test Environment
* Execution Date

### Manual Testing Results

Include:

* Executed Scenarios
* Passed
* Failed
* Blocked
* Observations

### Automation Results

Include:

* Total Tests
* Passed
* Failed
* Skipped
* Healed
* Execution Time

### Defect Log

Include:

* Defect ID
* Description
* Severity
* Priority
* Steps to Reproduce
* Expected Result
* Actual Result
* Screenshot Reference
* Status

### Acceptance Criteria Coverage

| Acceptance Criteria        | Coverage | Status |
| -------------------------- | -------- | ------ |
| AC1 - Cart Review          | ✅        | Pass   |
| AC2 - Checkout Information | ✅        | Pass   |

## Output

Save the report as:

```text
reports/source_demo_checkout_test_report.md
```

---

# Step 7 - Commit to GitHub

## Tool

GitHub MCP Server

## Repository

```text
https://github.com/Ashib1028/https-github.com-Ashib1028-QAEnd2EndPromptFile.git
```

## Action

Stage all generated artifacts.

Commit the following:

* User Story
* Test Plan
* Exploratory Testing Notes
* Automation Scripts
* Screenshots
* Test Report
* QAE2E.md

## Commit Message

```text
feat: complete SCRUM-101 end-to-end QA automation workflow
```

## Push

Push all committed artifacts to:

```text
https://github.com/Ashib1028/https-github.com-Ashib1028-QAEnd2EndPromptFile.git
```

---

# Acceptance Criteria

## AC1 - Cart Review

Verify that:

* User is logged in.
* User can navigate to the Cart page.
* All added products are displayed.
* Product Name is displayed.
* Product Description is displayed.
* Product Price is displayed.
* Product Quantity is displayed.
* Total Price is calculated correctly.
* Continue Shopping button is available.
* Checkout button is available.

---

## AC2 - Checkout Information

Verify that:

* Checkout page opens successfully.
* First Name field is displayed.
* Last Name field is displayed.
* Zip/Postal Code field is displayed.
* All fields are mandatory.
* Validation messages appear for missing required fields.
* User can continue after entering valid information.

---

# Expected Deliverables

```text
user_stories/
└── Scrum101_e-commerce_checkout.md

specs/
└── source_demo_checkout_test_plan.md

tests/
└── source_demo_checkout/
    ├── login.spec.js
    ├── cart.spec.js
    ├── checkout.spec.js
    ├── validation.spec.js

reports/
└── source_demo_checkout_test_report.md

screenshots/
└── ...

QAE2E.md
```

---

# Success Criteria

The workflow is considered successful when:

* ✅ User story is analyzed successfully.
* ✅ Test plan is generated.
* ✅ Exploratory testing is completed.
* ✅ Playwright automation scripts are generated.
* ✅ Test execution completes successfully.
* ✅ Failed tests are automatically healed where possible.
* ✅ A comprehensive Markdown test report is generated.
* ✅ All artifacts are committed and pushed to the configured GitHub repository.
