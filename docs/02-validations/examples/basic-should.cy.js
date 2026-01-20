// ***********************************************************
// Модуль 2: Методи валідації у Cypress
// Приклад 1: Базове використання should()
// ***********************************************************

describe('Приклад: Базове використання should()', () => {
  beforeEach(() => {
    // Відвідуємо сторінку перед кожним тестом
    cy.visit('https://demoqa.com/text-box')
  })

  it('перевіряє видимість елементів', () => {
    // .should('be.visible') - перевіряє, що елемент видимий
    cy.get('#userName')
      .should('be.visible')
    
    // .should('exist') - перевіряє, що елемент існує в DOM
    cy.get('#userEmail')
      .should('exist')
  })

  it('перевіряє атрибути елементів', () => {
    // .should('have.attr', 'id', 'userName') - перевіряє атрибут
    cy.get('#userName')
      .should('have.attr', 'id', 'userName')
    
    // Перевірка типу поля
    cy.get('#userEmail')
      .should('have.attr', 'type', 'email')
  })

  it('перевіряє значення полів', () => {
    // Вводимо текст
    cy.get('#userName')
      .type('John Doe')
      // Перевіряємо, що значення введено правильно
      .should('have.value', 'John Doe')
  })

  it('використовує комбінацію перевірок з and()', () => {
    // Множинні перевірки одного елемента
    cy.get('#userName')
      .should('be.visible')
      .and('exist')
      .and('have.attr', 'id', 'userName')
  })
})
