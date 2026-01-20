// ***********************************************************
// Рішення вправи 1: Створення Parent команди
// ***********************************************************

// Додайте цей код в cypress/support/commands.js
/*
Cypress.Commands.add('fillTextBoxForm', (name, email, currentAddress, permanentAddress) => {
  cy.visit('/text-box')
  cy.get('#userName').type(name)
  cy.get('#userEmail').type(email)
  cy.get('#currentAddress').type(currentAddress)
  cy.get('#permanentAddress').type(permanentAddress)
  cy.get('#submit').click()
})
*/

// Використання в тесті
describe('Вправа 1: Використання fillTextBoxForm', () => {
  it('заповнює форму використовуючи кастомну команду', () => {
    cy.fillTextBoxForm(
      'John Doe',
      'john@example.com',
      '123 Main Street',
      '456 Oak Avenue'
    )
    
    // Перевірка результату
    cy.get('#output').should('be.visible')
  })
})
