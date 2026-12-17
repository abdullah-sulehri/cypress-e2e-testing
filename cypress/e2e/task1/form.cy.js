/// <reference types="cypress" />

describe('Task 1 — Form Submission Functional Test (SauceDemo)', () => {
  it('Form Test 1: fills out the checkout customer form, submits it, and verifies order confirmation', () => {
    cy.visit('/');

    // Authenticate and add an item to unlock the checkout form
    cy.get('[data-test="username"]').type('standard_user');
    cy.get('[data-test="password"]').type('secret_sauce');
    cy.get('[data-test="login-button"]').click();

    cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    cy.get('[data-test="shopping-cart-link"]').click();
    cy.get('[data-test="checkout"]').click();

    // Fill out the Checkout Information form
    cy.url().should('include', '/checkout-step-one.html');
    cy.get('[data-test="firstName"]').type('Abdullah');
    cy.get('[data-test="lastName"]').type('Sulehri');
    cy.get('[data-test="postalCode"]').type('54000');
    cy.get('[data-test="continue"]').click();

    // Verify overview page and complete submission
    cy.url().should('include', '/checkout-step-two.html');
    cy.get('[data-test="title"]').should('have.text', 'Checkout: Overview');
    cy.get('[data-test="finish"]').click();

    // Assert confirmation page and success message
    cy.url().should('include', '/checkout-complete.html');
    cy.get('[data-test="complete-header"]')
      .should('be.visible')
      .and('have.text', 'Thank you for your order!');
  });
});
