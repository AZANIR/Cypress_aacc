// ***********************************************************
// Модуль 5: Page Object Model
// Приклад тесту з використанням Page Object Model
// ***********************************************************

import TextBoxPage from '../../support/pages/TextBoxPage'

describe('Модуль 5: Page Object Model - TextBox', () => {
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

  it('використовує Fixtures з Page Object', () => {
    // Завантажуємо дані з fixtures
    cy.fixture('example').then((data) => {
      const user = data.user

      TextBoxPage
        .visit()
        .fillFullName(user.name)
        .fillEmail(user.email)
        .fillCurrentAddress(user.currentAddress)
        .fillPermanentAddress(user.permanentAddress)
        .clickSubmit()
        .shouldShowOutput({
          name: user.name,
          email: user.email,
          currentAddress: user.currentAddress,
          permanentAddress: user.permanentAddress
        })
    })
  })
})
