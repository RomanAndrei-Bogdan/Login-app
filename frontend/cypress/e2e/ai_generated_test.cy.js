describe('Register Form', () => {
  it('should display error message when username contains spaces', () => {
    cy.visit('http://localhost:5173/register')
    cy.get('.form-group input[type="text"]').type('username with space')
    cy.get('.form-group input[type="password"]').type('weak password')
    cy.get('form').submit()
    cy.get('.message.message-error').should('be.visible').and('contain', 'Username cannot contain spaces!')
  })

  it('should display error message when password is too weak', () => {
    cy.visit('http://localhost:5173/register')
    cy.get('.form-group input[type="text"]').type('username without space')
    cy.get('.form-group input[type="password"]').type('weak password')
    cy.get('form').submit()
    cy.get('.message.message-error').should('contain', 'Password too weak! Must have at least 8 elements, including 1 number and 1 symbol.');  
  });

  it('should display error message when username is already in use', () => {
    // Note: This test requires the backend to return an error response for a taken username.
    cy.visit('http://localhost:5173/register')
    cy.get('.form-group input[type="text"]').type('taken_username')
    cy.get('.form-group input[type="password"]').type('strong password')
    cy.get('form').submit()
    cy.get('.message.message-error').should('be.visible').and('contain', 'Username is already in use!')
  })
})
