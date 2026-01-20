// ***********************************************************
// Page Object для сторінки Text Box (demoqa.com)
// Приклад реалізації Page Object Model
// ***********************************************************

import BasePage from './BasePage'

class TextBoxPage extends BasePage {
  // Селектори сторінки
  selectors = {
    fullNameInput: '#userName',
    emailInput: '#userEmail',
    currentAddressInput: '#currentAddress',
    permanentAddressInput: '#permanentAddress',
    submitButton: '#submit',
    output: '#output'
  }

  /**
   * Відвідування сторінки Text Box
   * @returns {TextBoxPage} - Повертає this для чейнінгу
   */
  visit() {
    super.visit('/text-box')
    return this
  }

  /**
   * Заповнення поля "Full Name"
   * @param {string} name - Ім'я користувача
   * @returns {TextBoxPage} - Повертає this для чейнінгу
   */
  fillFullName(name) {
    this.type(this.selectors.fullNameInput, name)
    return this
  }

  /**
   * Заповнення поля "Email"
   * @param {string} email - Email користувача
   * @returns {TextBoxPage} - Повертає this для чейнінгу
   */
  fillEmail(email) {
    this.type(this.selectors.emailInput, email)
    return this
  }

  /**
   * Заповнення поля "Current Address"
   * @param {string} address - Поточна адреса
   * @returns {TextBoxPage} - Повертає this для чейнінгу
   */
  fillCurrentAddress(address) {
    this.type(this.selectors.currentAddressInput, address)
    return this
  }

  /**
   * Заповнення поля "Permanent Address"
   * @param {string} address - Постійна адреса
   * @returns {TextBoxPage} - Повертає this для чейнінгу
   */
  fillPermanentAddress(address) {
    this.type(this.selectors.permanentAddressInput, address)
    return this
  }

  /**
   * Натискання кнопки Submit
   * @returns {TextBoxPage} - Повертає this для чейнінгу
   */
  clickSubmit() {
    this.click(this.selectors.submitButton)
    return this
  }

  /**
   * Перевірка виводу форми
   * @param {Object} data - Об'єкт з даними для перевірки
   * @param {string} data.name - Очікуване ім'я
   * @param {string} data.email - Очікуваний email
   * @param {string} data.currentAddress - Очікувана поточна адреса
   * @param {string} data.permanentAddress - Очікувана постійна адреса
   * @returns {TextBoxPage} - Повертає this для чейнінгу
   */
  shouldShowOutput(data) {
    // Перевіряємо, що output блок видимий
    this.getElement(this.selectors.output).should('be.visible')
    
    // На demoqa.com структура output: <div id="output"><div><p>Name:John Doe</p>...</div></div>
    // Перевіряємо текст всередині output блоку
    if (data.name) {
      this.getElement(this.selectors.output).should('include.text', data.name)
    }
    if (data.email) {
      this.getElement(this.selectors.output).should('include.text', data.email)
    }
    if (data.currentAddress) {
      this.getElement(this.selectors.output).should('include.text', data.currentAddress)
    }
    if (data.permanentAddress) {
      this.getElement(this.selectors.output).should('include.text', data.permanentAddress)
    }
    
    return this
  }

  /**
   * Комплексний метод: заповнення та відправка форми
   * @param {Object} formData - Дані форми
   * @returns {TextBoxPage} - Повертає this для чейнінгу
   */
  fillAndSubmitForm(formData) {
    this.visit()
    
    if (formData.name) this.fillFullName(formData.name)
    if (formData.email) this.fillEmail(formData.email)
    if (formData.currentAddress) this.fillCurrentAddress(formData.currentAddress)
    if (formData.permanentAddress) this.fillPermanentAddress(formData.permanentAddress)
    
    this.clickSubmit()
    return this
  }
}

export default new TextBoxPage()
