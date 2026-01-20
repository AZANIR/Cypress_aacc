// ***********************************************************
// Рішення вправи 2: Створення Child команди
// ***********************************************************

// Додайте цей код в cypress/support/commands.js
/*
Cypress.Commands.add(
  'clearAndType',
  {
    prevSubject: true // Вказує, що команда потребує контексту елемента
  },
  (subject, text) => {
    // Очищаємо поле та вводимо новий текст
    cy.wrap(subject).clear().type(text)
    // Повертаємо контекст для чейнінгу
    return cy.wrap(subject)
  }
)
*/

// Використання в тесті:
/*
describe('Child команда clearAndType', () => {
  beforeEach(() => {
    cy.visit('https://demoqa.com/text-box')
  })

  it('використовує clearAndType для зміни значення', () => {
    // Спочатку вводимо текст
    cy.get('#userName').type('Old Text')
    
    // Використовуємо Child команду для очищення та введення нового тексту
    cy.get('#userName')
      .clearAndType('New Text')
      .should('have.value', 'New Text')
  })
})
*/
