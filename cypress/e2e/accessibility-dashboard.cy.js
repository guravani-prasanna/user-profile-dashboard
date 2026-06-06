describe('Dashboard Page Accessibility', () => {
  beforeEach(() => {
    // Mock login first
    cy.visit('/login');
    cy.get('[data-testid="username-input"]').type('testuser');
    cy.get('[data-testid="password-input"]').type('password');
    cy.get('[data-testid="login-button"]').click();
    cy.url().should('include', '/dashboard');
  });

  it('should have no accessibility violations on load', () => {
    cy.injectAxe();
    cy.checkA11yAndLog();
  });

  it('should have all required elements with data-testid attributes', () => {
    cy.get('[data-testid="main-navigation"]').should('exist');
    cy.get('[data-testid="user-table"]').should('exist');
    cy.get('[data-testid="user-row-0"]').should('exist');
    cy.get('[data-testid="user-row-1"]').should('exist');
    cy.get('[data-testid="user-row-2"]').should('exist');
    cy.get('[data-testid="page-heading"]').should('exist');
    cy.get('[data-testid="logout-button"]').should('exist');
  });
});
