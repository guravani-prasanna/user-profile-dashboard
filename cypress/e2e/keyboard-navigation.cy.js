describe('Keyboard Navigation', () => {
  it('should be able to navigate the login form using keyboard', () => {
    cy.visit('/login');
    
    cy.get('body').tab();
    cy.focused().should('have.attr', 'data-testid', 'skip-to-main');
    
    cy.focused().tab();
    cy.focused().should('have.attr', 'data-testid', 'username-input');
    cy.focused().type('testuser');
    
    cy.focused().tab();
    cy.focused().should('have.attr', 'data-testid', 'password-input');
    cy.focused().type('password');
    
    cy.focused().tab();
    cy.focused().should('have.attr', 'data-testid', 'login-button');
    cy.focused().click();
    
    cy.url().should('include', '/dashboard');
  });

  it('should be able to navigate the dashboard using keyboard', () => {
    // Mock login first
    cy.visit('/login');
    cy.get('[data-testid="username-input"]').type('testuser');
    cy.get('[data-testid="password-input"]').type('password');
    cy.get('[data-testid="login-button"]').click();
    cy.url().should('include', '/dashboard');
    
    cy.get('body').tab();
    // Assuming skip-to-main is also present on dashboard
    cy.focused().should('have.attr', 'data-testid', 'skip-to-main');
    
    cy.focused().tab();
    // Assuming a link to profile in nav
    cy.focused().should('have.attr', 'href', '/profile/edit');
    
    cy.focused().tab();
    cy.focused().should('have.attr', 'data-testid', 'logout-button');
  });

  it('should be able to navigate the profile form using keyboard', () => {
    // Mock login first
    cy.visit('/login');
    cy.get('[data-testid="username-input"]').type('testuser');
    cy.get('[data-testid="password-input"]').type('password');
    cy.get('[data-testid="login-button"]').click();
    
    cy.visit('/profile/edit');
    
    cy.get('body').tab();
    cy.focused().should('have.attr', 'data-testid', 'skip-to-main');
    
    cy.focused().tab();
    // Navbar links
    cy.focused().should('have.attr', 'href', '/dashboard');
    
    cy.focused().tab();
    cy.focused().should('have.attr', 'data-testid', 'logout-button');
    
    cy.focused().tab();
    cy.focused().should('have.attr', 'data-testid', 'name-input');
    
    cy.focused().tab();
    cy.focused().should('have.attr', 'data-testid', 'email-input');
    
    cy.focused().tab();
    cy.focused().should('have.attr', 'data-testid', 'bio-textarea');
    
    cy.focused().tab();
    cy.focused().should('have.attr', 'data-testid', 'color-preference-select');
    
    cy.focused().tab();
    cy.focused().should('have.attr', 'data-testid', 'save-button');
    
    cy.focused().tab();
    cy.focused().should('have.attr', 'data-testid', 'cancel-button');
  });
});
