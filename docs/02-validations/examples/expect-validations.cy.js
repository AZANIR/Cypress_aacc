// ***********************************************************
// Модуль 2: Методи валідації у Cypress
// Приклад 2: Використання expect() для складних валідацій
// ***********************************************************

describe('Приклад: Використання expect()', () => {
  beforeEach(() => {
    cy.visit('https://demoqa.com/text-box')
  })

  it('використовує expect() для складних перевірок', () => {
    // Заповнюємо форму
    cy.get('#userName').type('John Doe')
    cy.get('#userEmail').type('john@example.com')
    cy.get('#currentAddress').type('123 Main Street')
    cy.get('#submit').click()

    // Використовуємо expect() для складних перевірок
    cy.get('#output').should(($output) => {
      // Отримуємо текст виводу
      const outputText = $output.text()
      
      // Перевіряємо, що вивід містить очікувані дані
      expect(outputText).to.include('John Doe')
      expect(outputText).to.include('john@example.com')
      expect(outputText).to.include('123 Main Street')
    })
  })

  it('використовує expect() для числових перевірок', () => {
    // Знаходимо всі input елементи
    cy.get('input').then(($inputs) => {
      // Отримуємо кількість елементів
      const count = $inputs.length
      
      // Перевіряємо числові значення
      expect(count).to.be.greaterThan(0)
      expect(count).to.be.at.least(1)
    })
  })
})
