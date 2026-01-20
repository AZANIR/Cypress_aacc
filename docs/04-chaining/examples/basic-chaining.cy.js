// ***********************************************************
// Модуль 4: Chaining in Cypress
// Приклад 1: Базовий чейнінг
// ***********************************************************

describe('Приклад: Базовий чейнінг', () => {
  beforeEach(() => {
    cy.visit('https://demoqa.com/text-box')
  })

  it('використовує базовий ланцюжок команд', () => {
    // Ланцюжок команд для заповнення форми
    cy.get('#userName')
      .type('John Doe')
      .should('have.value', 'John Doe')
      .get('#userEmail')
      .type('john@example.com')
      .should('have.value', 'john@example.com')
  })

  it('використовує чейнінг з навігацією по DOM', () => {
    // Знаходимо елемент і навігуємо по DOM
    cy.get('#userName')
      .type('Test User')
      .parent()
      .should('have.prop', 'tagName', 'FORM')
      .find('#userEmail')
      .type('test@example.com')
  })

  it('використовує чейнінг з валідаціями', () => {
    // Ланцюжок з множинними валідаціями
    cy.get('#userName')
      .should('be.visible')
      .and('exist')
      .and('have.attr', 'id', 'userName')
      .type('John Doe')
      .should('have.value', 'John Doe')
  })
})
