// ***********************************************************
// Рішення вправи 3: Комплексний метод
// ***********************************************************

// Додайте цей метод до CheckboxPage класу:

/*
selectDesktop() {
  // 1. Відвідуємо сторінку
  this.visit()
  // 2. Розгортаємо папку "Home"
  this.expandHome()
  // 3. Вибираємо чекбокс "Desktop"
  this.checkDesktop()
  // 4. Повертаємо this для чейнінгу
  return this
}
*/

// Використання в тесті:
/*
import CheckboxPage from '../support/pages/CheckboxPage'

describe('Комплексний метод selectDesktop', () => {
  it('використовує комплексний метод', () => {
    CheckboxPage
      .selectDesktop()
      .shouldBeChecked(CheckboxPage.selectors.desktopCheckbox)
  })
})
*/
