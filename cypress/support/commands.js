/// <reference types="cypress" />

/**
 * Custom command: cy.login(username, password)
 * Fills the username and password inputs on SauceDemo and clicks the Login button.
 */
Cypress.Commands.add('login', (username, password) => {
  cy.get('[data-test="username"]').clear().type(username);
  cy.get('[data-test="password"]').clear().type(password);
  cy.get('[data-test="login-button"]').click();
});
