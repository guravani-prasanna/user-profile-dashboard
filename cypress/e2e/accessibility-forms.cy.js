describe('Profile Edit Page Accessibility', () => {
  beforeEach(() => {
    // Mock login first
    cy.visit('/login');
    cy.get('[data-testid="username-input"]').type('testuser');
    cy.get('[data-testid="password-input"]').type('password');
    cy.get('[data-testid="login-button"]').click();
    
    // Navigate to profile edit
    cy.visit('/profile/edit');
  });

  it('should have no accessibility violations on load', () => {
    cy.injectAxe();
    cy.checkA11yAndLog();
  });

  it('should have all required elements with data-testid attributes', () => {
    cy.get('[data-testid="profile-form"]').should('exist');
    cy.get('[data-testid="name-input"]').should('exist');
    cy.get('[data-testid="email-input"]').should('exist');
    cy.get('[data-testid="bio-textarea"]').should('exist');
    cy.get('[data-testid="color-preference-select"]').should('exist');
    cy.get('[data-testid="save-button"]').should('exist');
    cy.get('[data-testid="cancel-button"]').should('exist');
    cy.get('[data-testid="success-message"]').should('exist');
  });
});
