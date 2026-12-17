/// <reference types="cypress" />

describe('Task 2 — Assertions, Negative Assertions & beforeEach Hook', () => {
  // beforeEach Hook: visits the base URL before every test so cy.visit() is not repeated
  beforeEach(() => {
    cy.visit('/');
  });

  it('Assertion Practice 1 (be.visible): verifies the login form container is visible', () => {
    cy.get('.login-box').should('be.visible');
  });

  it('Assertion Practice 2 (have.text): verifies the header logo displays the exact text "Swag Labs"', () => {
    cy.get('.login_logo').should('have.text', 'Swag Labs');
  });

  it('Assertion Practice 3 (have.attr): verifies the password field has masked type and placeholder attributes', () => {
    cy.get('[data-test="password"]')
      .should('have.attr', 'type', 'password')
      .and('have.attr', 'placeholder', 'Password');
  });

  it('Negative Assertion (not.exist): verifies error alert does not exist initially and disappears when dismissed', () => {
    // Initially no error message element exists in the DOM
    cy.get('[data-test="error"]').should('not.exist');

    // Trigger an error and then dismiss it to verify it is removed again
    cy.get('[data-test="login-button"]').click();
    cy.get('[data-test="error"]').should('be.visible');
    cy.get('[data-test="error-button"]').click();
    cy.get('[data-test="error"]').should('not.exist');
  });
});
