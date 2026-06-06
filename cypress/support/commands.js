Cypress.Commands.add('checkA11yAndLog', (context, options) => {
  cy.checkA11y(context, options, (violations) => {
    cy.task('logA11y', violations);
  });
});
