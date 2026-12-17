# Part B — End-to-End (E2E) Testing with Cypress

**Course:** CSE482 — Automated Software Testing (Semester 8, Spring/Fall 2026)  
**Institution:** COMSATS University Islamabad, Lahore Campus  
**Registration No:** `SP23-BSE-103`  
**Application Under Test:** [SauceDemo (`https://www.saucedemo.com`)](https://www.saucedemo.com)

---

## 1. Project & Folder Structure

Task 1 and Task 2 test suites are cleanly separated under `cypress/e2e/` with reusable custom commands in `cypress/support/commands.js`:

```text
PartB_Cypress/
├── cypress.config.js                   # Base URL (https://www.saucedemo.com) & viewport settings
├── package.json                        # Scripts for running all specs, Task 1, Task 2, or Cypress UI
├── README.md                           # Setup guide, test coverage, and reflection paragraph
├── screenshots/
│   ├── 01-cypress-terminal-passing.png # Terminal output showing all 6 specs (18 tests) passing
│   └── 02-cypress-browser-capture.png  # Browser screenshot captured during execution
└── cypress/
    ├── e2e/
    │   ├── task1/
    │   │   ├── login.cy.js             # Login Test 1, Login Test 2, Login Test 3
    │   │   ├── navigation.cy.js        # Navigation Test 1, Navigation Test 2
    │   │   ├── form.cy.js              # Form Test 1 (Checkout information form & confirmation)
    │   │   └── bonus.cy.js             # 4 Extra Practice Bonus Tasks
    │   └── task2/
    │       ├── assertions.cy.js        # beforeEach(), 3 Assertion types & Negative Assertion
    │       └── aliases_commands.cy.js  # Element Aliases (@myAlias) & Custom Command (cy.login)
    └── support/
        ├── commands.js                 # Custom command: Cypress.Commands.add('login', ...)
        └── e2e.js                      # Global support entry & telemetry stubbing
```

---

## 2. What Each Task Covers

### Task 1 — UI Test Suite (`cypress/e2e/task1/`)
Every test in Task 1 uses `cy.visit()`, `cy.get()`, and `cy.should()`:
- **`login.cy.js`**
  - **Login Test 1:** Logs in with valid credentials (`standard_user` / `secret_sauce`) and asserts the user lands on `/inventory.html` with the `"Products"` heading visible.
  - **Login Test 2:** Enters an invalid password and asserts the error banner appears with the mismatch message.
  - **Login Test 3:** Leaves both fields empty, clicks Login, and asserts the `"Username is required"` validation message is shown.
- **`navigation.cy.js`**
  - **Navigation Test 1:** Opens the sidebar burger menu, clicks the `"All Items"` menu link, and asserts both the `/inventory.html` URL and `"Products"` heading match.
  - **Navigation Test 2:** Visits two pages in sequence (Products Catalogue $\rightarrow$ Shopping Cart) and verifies the document title (`"Swag Labs"`) and visible page headings (`"Products"` and `"Your Cart"`).
- **`form.cy.js`**
  - **Form Test 1:** Fills out the Checkout Customer Information form (First Name, Last Name, Postal Code), submits through overview, and asserts the `"Thank you for your order!"` confirmation on `/checkout-complete.html`.
- **`bonus.cy.js` (Extra Practice — 4 Bonus Tasks)**
  - **Bonus 1:** Verifies visibility of a specific button (`Add to cart`), product image (`img.inventory_item_img`), and brand text (`Swag Labs`).
  - **Bonus 2:** Selects `"Price (low to high)"` from the sort dropdown and asserts the product list updates with `"Sauce Labs Onesie"` (`$7.99`) first.
  - **Bonus 3:** Logs out via the sidebar menu and asserts the login page is displayed again.
  - **Bonus 4:** Uses `cy.contains()` to locate product and action elements by text content instead of CSS selectors, and captures a page screenshot during execution via `cy.screenshot()`.

### Task 2 — Assertions, Aliases & Custom Commands (`cypress/e2e/task2/`)
- **`assertions.cy.js`**
  - **`beforeEach()` Hook:** Runs `cy.visit('/')` before every test so individual tests do not repeat it.
  - **Assertion Practice (3 distinct elements & assertion types):**
    1. `cy.get('.login-box').should('be.visible')`
    2. `cy.get('.login_logo').should('have.text', 'Swag Labs')`
    3. `cy.get('[data-test="password"]').should('have.attr', 'type', 'password')`
  - **Negative Assertion:** Uses `cy.get('[data-test="error"]').should('not.exist')` to verify the error banner does not exist on initial load and disappears again after dismissal.
- **`aliases_commands.cy.js` & `cypress/support/commands.js`**
  - **Alias Practice:** Saves an input with `.as('myAlias')` and interacts with `cy.get('@myAlias')` multiple times in the same test, plus aliases the cart link (`@cartLink`) across multiple item additions.
  - **Custom Command:** Defines `cy.login(username, password)` in `cypress/support/commands.js` and reuses it across tests for both standard authentication and locked-out user verification.

---

## 3. Setup & How to Run the Tests

### Install Dependencies
```bash
npm install
```

### Run All Tests Headlessly (Task 1 + Bonus + Task 2)
```bash
npx cypress run
```

### Run Task 1 Only
```bash
npm run cy:task1
# or: npx cypress run --spec "cypress/e2e/task1/**/*.cy.js"
```

### Run Task 2 Only
```bash
npm run cy:task2
# or: npx cypress run --spec "cypress/e2e/task2/**/*.cy.js"
```

### Run a Single Spec File
```bash
npx cypress run --spec "cypress/e2e/task1/login.cy.js"
npx cypress run --spec "cypress/e2e/task2/assertions.cy.js"
```

### Open Cypress Interactive Test Runner (Browser GUI)
```bash
npx cypress open
```

---

## 4. Reflection: Challenge Faced & How It Was Solved

One challenge I encountered while testing SauceDemo in Cypress was dealing with background analytics requests and asynchronous sidebar menu transitions causing occasional page-load delays or premature clicks. Specifically, SauceDemo sends telemetry pings to Backtrace servers during navigation that can delay the browser's `load` event, and the slide-out burger menu renders its links behind an animation before they become interactive. Initially, clicking `#inventory_sidebar_link` or `#logout_sidebar_link` immediately after opening the menu could race against the sidebar transition, while `cy.visit('/')` sometimes waited longer than necessary on third-party telemetry requests. I solved the page-load delay by stubbing the Backtrace telemetry endpoints with `cy.intercept()` in `cypress/support/e2e.js` and setting `chromeWebSecurity: false` in `cypress.config.js`. For the animated menu links and dynamic DOM updates, chaining `.should('be.visible')` before `.click()` leveraged Cypress's built-in automatic retry mechanism instead of relying on brittle `cy.wait()` delays, making every spec pass reliably.

---

## 5. Screenshots

### All Specs Passing in Terminal (`npx cypress run`)
![All Cypress Specs Passing](screenshots/01-cypress-terminal-passing.png)

### Browser Capture During Execution (`cy.screenshot()`)
![Cypress Browser Capture](screenshots/02-cypress-browser-capture.png)
