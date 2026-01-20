// ***********************************************************
// Рішення вправи 3: Використання кастомних команд
// ***********************************************************

describe('Вправа 3: Використання кастомних команд', () => {
  beforeEach(() => {
    cy.visit('https://demoqa.com/text-box')
  })

  it('використовує fillTextBoxForm та clearAndType', () => {
    // Використовуємо Parent команду для заповнення форми
    cy.fillTextBoxForm(
      'John Doe',
      'john@example.com',
      '123 Main Street',
      '456 Oak Avenue'
    )
    
    // Перевірка результату
    cy.get('#output').should('be.visible')
    
    // Повертаємось на форму та використовуємо Child команду
    cy.visit('https://demoqa.com/text-box')
    cy.get('#userName')
      .clearAndType('Jane Doe')
      .should('have.value', 'Jane Doe')
  })
})
