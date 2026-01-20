// ***********************************************************
// Рішення вправи 4: Складна валідація з expect()
// ***********************************************************

describe('Вправа 4: Складна валідація з expect()', () => {
  it('перевіряє вивід форми', () => {
    cy.visit('https://demoqa.com/text-box')
    
    // Заповнюємо форму даними
    cy.get('#userName').type('John Doe')
    cy.get('#userEmail').type('john@example.com')
    cy.get('#currentAddress').type('123 Main Street')
    
    // Натискаємо кнопку Submit
    cy.get('#submit').click()
    
    // Використовуємо expect() для перевірки виводу
    cy.get('#output').should(($output) => {
      const outputText = $output.text()
      
      // Перевіряємо, що вивід містить введені дані
      expect(outputText).to.include('John Doe')
      expect(outputText).to.include('john@example.com')
      expect(outputText).to.include('123 Main Street')
    })
  })
})
