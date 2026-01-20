// ***********************************************************
// Базовий клас для всіх Page Objects
// Містить загальні методи, які використовуються на всіх сторінках
// ***********************************************************

class BasePage {
  /**
   * Відвідування сторінки
   * @param {string} url - URL сторінки
   * @returns {BasePage} - Повертає this для чейнінгу
   */
  visit(url) {
    cy.visit(url)
    return this
  }

  /**
   * Отримання елемента за селектором
   * @param {string} selector - CSS селектор
   * @returns {Cypress.Chainable} - Cypress об'єкт для чейнінгу
   */
  getElement(selector) {
    return cy.get(selector)
  }

  /**
   * Клік по елементу
   * @param {string} selector - CSS селектор
   * @returns {BasePage} - Повертає this для чейнінгу
   */
  click(selector) {
    cy.get(selector).click()
    return this
  }

  /**
   * Введення тексту в поле
   * @param {string} selector - CSS селектор
   * @param {string} text - Текст для введення
   * @returns {BasePage} - Повертає this для чейнінгу
   */
  type(selector, text) {
    cy.get(selector).type(text)
    return this
  }

  /**
   * Перевірка видимості елемента
   * @param {string} selector - CSS селектор
   * @returns {BasePage} - Повертає this для чейнінгу
   */
  shouldBeVisible(selector) {
    cy.get(selector).should('be.visible')
    return this
  }

  /**
   * Перезавантаження сторінки
   * @returns {BasePage} - Повертає this для чейнінгу
   */
  reloadPage() {
    cy.reload()
    return this
  }

  /**
   * Очікування на появу елемента
   * @param {string} selector - CSS селектор
   * @param {number} timeout - Таймаут в мілісекундах
   * @returns {BasePage} - Повертає this для чейнінгу
   */
  waitForElement(selector, timeout = 10000) {
    cy.get(selector, { timeout }).should('be.visible')
    return this
  }
}

export default BasePage
