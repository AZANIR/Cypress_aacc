// ***********************************************************
// Рішення вправи 1: Створення Page Object для Checkbox
// ***********************************************************

// Створіть файл: cypress/support/pages/CheckboxPage.js

/*
import BasePage from './BasePage'

class CheckboxPage extends BasePage {
  selectors = {
    homeToggle: '.rct-icon-expand-close',
    desktopCheckbox: 'input[type="checkbox"][id="tree-node-desktop"]',
    desktopLabel: 'label[for="tree-node-desktop"]'
  }

  visit() {
    super.visit('/checkbox')
    return this
  }

  expandHome() {
    cy.get(this.selectors.homeToggle).click()
    return this
  }

  checkDesktop() {
    cy.get(this.selectors.desktopLabel).click()
    return this
  }

  shouldBeChecked(selector) {
    cy.get(selector).should('be.checked')
    return this
  }
}

export default new CheckboxPage()
*/

// Використання в тесті:
/*
import CheckboxPage from '../support/pages/CheckboxPage'

describe('Checkbox Page Tests', () => {
  it('should select desktop checkbox', () => {
    CheckboxPage
      .visit()
      .expandHome()
      .checkDesktop()
      .shouldBeChecked(CheckboxPage.selectors.desktopCheckbox)
  })
})
*/
