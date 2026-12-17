import './commands';

// Block third-party Backtrace telemetry on SauceDemo so cy.visit() never stalls on analytics pings
beforeEach(() => {
  cy.intercept('POST', '**/events.backtrace.io/**', { statusCode: 200, body: {} });
  cy.intercept('POST', '**/universe.backtrace.io/**', { statusCode: 200, body: {} });
});
