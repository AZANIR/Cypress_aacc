// ***********************************************************
// Модуль 3: Кастомні команди
// Приклад 2: Child команда
// ***********************************************************

describe('Приклад: Child команда', () => {
  beforeEach(() => {
    cy.visit('https://demoqa.com/text-box')
  })

  it('використовує кастомну Child команду clearAndType', () => {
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
