// ***********************************************************
// Кастомні команди для Cypress
// ***********************************************************

// Приклад Parent команди - логін
// Примітка: на demoqa.com немає сторінки /login, тому команда демонструє синтаксис
// В реальному проекті замініть '/login' на правильний URL
Cypress.Commands.add('login', (username, password) => {
  // В реальному проекті:
  // cy.visit('/login')
  // cy.get('#username').type(username)
  // cy.get('#password').type(password)
  // cy.get('button[type="submit"]').click()
  
  // Для демо-сайту просто відвідуємо головну сторінку
  // щоб команда не падала з помилкою 404
  cy.visit('/')
  // Демонструємо, що команда приймає параметри
  cy.log(`Login command called with username: ${username}`)
})

// Приклад Parent команди - навігація
Cypress.Commands.add('navigateTo', (path) => {
  cy.visit(path)
})

// Приклад Child команди - очищення та введення тексту
Cypress.Commands.add(
  'clearAndType',
  {
    prevSubject: true
  },
  (subject, text) => {
    cy.wrap(subject).clear().type(text)
    return cy.wrap(subject)
  }
)

// Приклад Dual команди - закриття модального вікна
Cypress.Commands.add(
  'closeModal',
  {
    prevSubject: 'optional'
  },
  (subject) => {
    if (subject) {
      cy.wrap(subject).find('.close-button').click()
    } else {
      cy.get('.modal:visible').find('.close-button').click()
    }
  }
)

// Приклад перевизначення команди type для приховування паролів
Cypress.Commands.overwrite('type', (originalFn, element, text, options) => {
  if (options && options.sensitive) {
    options.log = false
    Cypress.log({
      $el: element,
      name: 'type',
      message: '*'.repeat(text.length),
    })
  }
  return originalFn(element, text, options)
})
