/// <reference types="cypress" />

describe('Task 1 — Extra Practice (Bonus Tasks)', () => {
  it('Bonus 1: verifies that a specific button, product image, and brand text are visible', () => {
    cy.visit('/');

    cy.get('[data-test="username"]').type('standard_user');
    cy.get('[data-test="password"]').type('secret_sauce');
    cy.get('[data-test="login-button"]').should('be.visible').click();

    // Check brand text, product image, and Add to Cart button visibility
    cy.get('.app_logo').should('be.visible').and('have.text', 'Swag Labs');
    cy.get('img.inventory_item_img').first().should('be.visible');
    cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').should('be.visible');
  });

  it('Bonus 2: selects a sort dropdown option and asserts the product order updates', () => {
    cy.visit('/');

    cy.get('[data-test="username"]').type('standard_user');
    cy.get('[data-test="password"]').type('secret_sauce');
    cy.get('[data-test="login-button"]').click();

    // Select "Price (low to high)" from the sort dropdown
    cy.get('[data-test="product-sort-container"]').select('lohi');

    // Assert the cheapest product ($7.99 Sauce Labs Onesie) moves to the top
    cy.get('[data-test="inventory-item-name"]').first().should('have.text', 'Sauce Labs Onesie');
    cy.get('[data-test="inventory-item-price"]').first().should('have.text', '$7.99');
  });

  it('Bonus 3: logs out from the sidebar menu and asserts the login page is shown again', () => {
    cy.visit('/');

    cy.get('[data-test="username"]').type('standard_user');
    cy.get('[data-test="password"]').type('secret_sauce');
    cy.get('[data-test="login-button"]').click();
    cy.url().should('include', '/inventory.html');

    // Open sidebar menu and click Logout
    cy.get('#react-burger-menu-btn').click();
    cy.get('#logout_sidebar_link').should('be.visible').click();

    // Assert user is back on the login screen
    cy.get('[data-test="login-button"]').should('be.visible');
    cy.get('[data-test="username"]').should('be.visible');
  });

  it('Bonus 4: uses cy.contains() to locate elements by text and captures a screenshot', () => {
    cy.visit('/');

    cy.get('[data-test="username"]').type('standard_user');
    cy.get('[data-test="password"]').type('secret_sauce');
    cy.get('[data-test="login-button"]').click();

    // Find product by text content using cy.contains() instead of a CSS selector
    cy.contains('Sauce Labs Backpack').should('be.visible').click();
    cy.url().should('include', '/inventory-item.html');

    cy.contains('button', 'Add to cart').click();
    cy.contains('button', 'Remove').should('be.visible');

    // Capture page state during execution with cy.screenshot()
    cy.screenshot('backpack-detail-added');
  });
});
