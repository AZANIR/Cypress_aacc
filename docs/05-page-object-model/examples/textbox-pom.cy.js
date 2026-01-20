// ***********************************************************
// Модуль 5: Page Object Model
// Приклад: Використання Page Object
// ***********************************************************

import TextBoxPage from '../../../examples/test-frameworks/cypress/cypress/support/pages/TextBoxPage'

describe('Приклад: Page Object Model', () => {
  it('заповнює форму використовуючи Page Object', () => {
    // Використання Page Object для заповнення форми
    TextBoxPage
      .visit()
      .fillFullName('John Doe')
      .fillEmail('john@example.com')
      .fillCurrentAddress('123 Main Street')
      .fillPermanentAddress('456 Oak Avenue')
      .clickSubmit()
      .shouldShowOutput({
        name: 'John Doe',
        email: 'john@example.com',
        currentAddress: '123 Main Street',
        permanentAddress: '456 Oak Avenue'
      })
  })

  it('використовує комплексний метод Page Object', () => {
    // Використання комплексного методу fillAndSubmitForm
    const formData = {
      name: 'Jane Doe',
      email: 'jane@example.com',
      currentAddress: '789 Pine Road',
      permanentAddress: '321 Elm Street'
    }

    TextBoxPage
      .fillAndSubmitForm(formData)
      .shouldShowOutput(formData)
  })
})
