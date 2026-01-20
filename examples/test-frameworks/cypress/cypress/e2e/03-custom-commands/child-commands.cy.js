// ***********************************************************
// Модуль 3: Кастомні команди
// Приклади використання Child команд
// ***********************************************************

describe('Модуль 3: Child команди', () => {
  beforeEach(() => {
    cy.visit('/text-box')
  })

  it('використовує кастомну команду clearAndType', () => {
    // Спочатку знаходимо елемент
    cy.get('#userName')
      // Використовуємо Child команду clearAndType
      // Команда викликається на знайденому елементі
      .clearAndType('New Text')
      // Перевіряємо результат
      .should('have.value', 'New Text')
  })

  it('використовує Child команду в ланцюжку', () => {
    // Child команди можна використовувати в ланцюжках
    cy.get('#userName')
      .clearAndType('John Doe')
      .should('have.value', 'John Doe')
      .clearAndType('Jane Doe')
      .should('have.value', 'Jane Doe')
  })
})
