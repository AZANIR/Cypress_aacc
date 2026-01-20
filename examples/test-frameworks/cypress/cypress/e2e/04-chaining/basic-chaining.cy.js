// ***********************************************************
// Модуль 4: Chaining in Cypress
// Базові приклади використання ланцюжків команд
// ***********************************************************

describe('Модуль 4: Базовий чейнінг', () => {
  beforeEach(() => {
    cy.visit('/text-box')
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
      .parent() // Переходимо до батьківського div
      .should('have.prop', 'tagName', 'DIV')
      .closest('form') // Знаходимо найближчий form елемент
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
