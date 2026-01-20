// ***********************************************************
// Модуль 2: Методи валідації у Cypress
// Складні валідації з використанням expect()
// ***********************************************************

describe('Модуль 2: Складні валідації з expect()', () => {
  beforeEach(() => {
    cy.visit('/text-box')
  })

  it('використовує expect() для складних перевірок', () => {
    // Вводимо дані
    cy.get('#userName').type('John Doe')
    cy.get('#userEmail').type('john@example.com')
    cy.get('#submit').click()

    // Використовуємо expect() для складних перевірок
    cy.get('#output').should(($output) => {
      // Отримуємо текст виводу
      const outputText = $output.text()
      
      // Перевіряємо, що вивід містить очікувані дані
      expect(outputText).to.include('John Doe')
      expect(outputText).to.include('john@example.com')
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

  it('комбінує should() та expect()', () => {
    // Використовуємо should() для базової перевірки
    cy.get('#userName')
      .should('be.visible')
      // Використовуємо expect() всередині should() для складних перевірок
      .should(($input) => {
        const placeholder = $input.attr('placeholder')
        expect(placeholder).to.be.a('string')
        expect(placeholder.length).to.be.greaterThan(0)
      })
  })
})
