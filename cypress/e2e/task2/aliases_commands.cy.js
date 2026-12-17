/// <reference types="cypress" />

describe('Task 2 — Element Aliases & Custom Commands', () => {
  beforeEach(() => {
    cy.visit('/');
  });

  it('Alias Practice 1: saves an input element as @myAlias and interacts with it multiple times', () => {
    // Save username field under alias @myAlias
    cy.get('[data-test="username"]').as('myAlias');

    // First interaction using alias
    cy.get('@myAlias').type('draft_user');
    cy.get('@myAlias').should('have.value', 'draft_user');

    // Later interaction with @myAlias in the same test to replace with valid username
    cy.get('@myAlias').clear().type('standard_user');
    cy.get('@myAlias').should('have.value', 'standard_user');

    cy.get('[data-test="password"]').type('secret_sauce');
    cy.get('[data-test="login-button"]').click();
    cy.url().should('include', '/inventory.html');
  });

  it('Alias Practice 2: uses cy.login() custom command and aliases the cart link across item additions', () => {
    cy.login('standard_user', 'secret_sauce');

    // Save shopping cart link element as an alias
    cy.get('[data-test="shopping-cart-link"]').as('cartLink');

    cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    cy.get('@cartLink').should('have.text', '1');

    cy.get('[data-test="add-to-cart-sauce-labs-bike-light"]').click();
    cy.get('@cartLink').should('have.text', '2').click();

    cy.url().should('include', '/cart.html');
    cy.get('[data-test="inventory-item"]').should('have.length', 2);
  });

  it('Custom Command 1: authenticates a standard user via reusable cy.login() command', () => {
    cy.login('standard_user', 'secret_sauce');

    cy.url().should('include', '/inventory.html');
    cy.get('[data-test="title"]').should('be.visible').and('have.text', 'Products');
  });

  it('Custom Command 2: reuses cy.login() to verify locked-out account error feedback', () => {
    cy.login('locked_out_user', 'secret_sauce');

    cy.get('[data-test="error"]')
      .should('be.visible')
      .and('contain.text', 'Sorry, this user has been locked out.');
  });
});
