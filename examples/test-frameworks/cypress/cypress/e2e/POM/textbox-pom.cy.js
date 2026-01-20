// ***********************************************************
// Page Object Model тести
// Приклад використання POM підходу для тестування
// ***********************************************************

import TextBoxPage from '../../support/pages/TextBoxPage'

describe('POM: TextBox Page Tests', () => {
  it('should fill and submit text box form', () => {
    // Використання Page Object для тестування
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

  it('should use complex method from Page Object', () => {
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
