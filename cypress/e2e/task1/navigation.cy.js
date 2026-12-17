/// <reference types="cypress" />

describe('Task 1 — Navigation Functional Tests (SauceDemo)', () => {
  it('Navigation Test 1: clicks a sidebar menu link and asserts URL and heading match', () => {
    cy.visit('/');

    cy.get('[data-test="username"]').type('standard_user');
    cy.get('[data-test="password"]').type('secret_sauce');
    cy.get('[data-test="login-button"]').click();

    // Open cart first so clicking "All Items" in the burger menu navigates back to Products
    cy.get('[data-test="shopping-cart-link"]').click();
    cy.url().should('include', '/cart.html');

    // Open burger menu and click "All Items" menu link
    cy.get('#react-burger-menu-btn').click();
    cy.get('#inventory_sidebar_link').should('be.visible').click();

    cy.url().should('include', '/inventory.html');
    cy.get('[data-test="title"]').should('be.visible').and('have.text', 'Products');
  });

  it('Navigation Test 2: visits 2 different pages in sequence and verifies headings and title', () => {
    cy.visit('/');
    cy.title().should('eq', 'Swag Labs');

    cy.get('[data-test="username"]').type('standard_user');
    cy.get('[data-test="password"]').type('secret_sauce');
    cy.get('[data-test="login-button"]').click();

    // Page 1 in sequence: Products Catalogue
    cy.url().should('include', '/inventory.html');
    cy.get('[data-test="title"]').should('be.visible').and('have.text', 'Products');

    // Page 2 in sequence: Shopping Cart
    cy.get('[data-test="shopping-cart-link"]').click();
    cy.url().should('include', '/cart.html');
    cy.get('[data-test="title"]').should('be.visible').and('have.text', 'Your Cart');
  });
});
