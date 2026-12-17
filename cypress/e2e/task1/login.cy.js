/// <reference types="cypress" />

describe('Task 1 — Login Functional Tests (SauceDemo)', () => {
  it('Login Test 1: logs in with valid credentials and lands on the Products dashboard', () => {
    cy.visit('/');

    cy.get('[data-test="username"]').type('standard_user');
    cy.get('[data-test="password"]').type('secret_sauce');
    cy.get('[data-test="login-button"]').click();

    cy.url().should('include', '/inventory.html');
    cy.get('[data-test="title"]').should('be.visible').and('have.text', 'Products');
    cy.get('.inventory_list').should('be.visible');
  });

  it('Login Test 2: displays an error message when an incorrect password is entered', () => {
    cy.visit('/');

    cy.get('[data-test="username"]').type('standard_user');
    cy.get('[data-test="password"]').type('wrong_password_123');
    cy.get('[data-test="login-button"]').click();

    cy.get('[data-test="error"]')
      .should('be.visible')
      .and('contain.text', 'Username and password do not match any user in this service');
  });

  it('Login Test 3: displays a validation message when both fields are left empty', () => {
    cy.visit('/');

    cy.get('[data-test="login-button"]').click();

    cy.get('[data-test="error"]')
      .should('be.visible')
      .and('contain.text', 'Username is required');
  });
});
