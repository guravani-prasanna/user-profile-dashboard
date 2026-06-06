describe('Login Page Accessibility', () => {
  it('should have no accessibility violations on load', () => {
    cy.visit('/login');
    cy.injectAxe();
    cy.checkA11yAndLog(null, {
      includedImpacts: ['critical', 'serious', 'moderate', 'minor']
    });
  });

  it('should have all required elements with data-testid attributes', () => {
    cy.visit('/login');
    cy.get('[data-testid="login-form"]').should('exist');
    cy.get('[data-testid="username-input"]').should('exist');
    cy.get('[data-testid="password-input"]').should('exist');
    cy.get('[data-testid="login-button"]').should('exist');
    // We can't guarantee error is visible on load, but the container should exist
    cy.get('[data-testid="login-error"]').should('exist');
    cy.get('[data-testid="skip-to-main"]').should('exist');
  });
});
