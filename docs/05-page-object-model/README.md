# Модуль 5: Page Object Model in Cypress, його реалізація та використання

## Що таке Page Object Model (POM)?

Page Object Model (POM) - це патерн проектування, який використовується в автоматизованому тестуванні для інкапсуляції інформації про елементи сторінки та дії з ними в окремі класи (Page Objects). Це дозволяє розділити тестову логіку від деталей реалізації UI.

## Чому це важливо?

- **Підтримуваність**: Зміни в UI потребують оновлення тільки в одному місці
- **Повторне використання**: Методи сторінок використовуються в багатьох тестах
- **Читабельність**: Тести стають більш зрозумілими та лаконічними
- **Розділення відповідальності**: Тести описують "що", Page Objects описують "як"
- **Масштабованість**: Легко додавати нові тести та функціонал

## Основні концепції

### 1. Розділення відповідальності

Розділіть код тестів та код сторінок. Тестові файли повинні містити лише виклики методів сторінок та перевірки:

```javascript
// ❌ Погано: вся логіка в тесті
describe('Login Functionality', () => {
  it('should login successfully', () => {
    cy.visit('/login')
    cy.get('#username').type('user123')
    cy.get('#password').type('password123')
    cy.get('.submit-button').click()
    cy.get('.dashboard').should('be.visible')
  })
})

// ✅ Добре: логіка в Page Object
// cypress/support/pages/LoginPage.js
class LoginPage {
  visit() {
    cy.visit('/login')
  }
  
  typeUsername(username) {
    cy.get('#username').type(username)
    return this
  }
  
  typePassword(password) {
    cy.get('#password').type(password)
    return this
  }
  
  clickLoginButton() {
    cy.get('.submit-button').click()
    return this
  }
}

export default new LoginPage()

// Тестовий файл
import LoginPage from '../support/pages/LoginPage'

describe('Login Functionality', () => {
  it('should login successfully', () => {
    LoginPage
      .visit()
      .typeUsername('user123')
      .typePassword('password123')
      .clickLoginButton()
    
    cy.get('.dashboard').should('be.visible')
  })
})
```

### 2. Базовий клас (BasePage)

Створіть базовий клас з загальними методами, які використовуються на всіх сторінках:

```javascript
// cypress/support/pages/BasePage.js
class BasePage {
  // Загальні методи для всіх сторінок
  visit(url) {
    cy.visit(url)
    return this
  }
  
  getElement(selector) {
    return cy.get(selector)
  }
  
  click(selector) {
    cy.get(selector).click()
    return this
  }
  
  type(selector, text) {
    cy.get(selector).type(text)
    return this
  }
  
  shouldBeVisible(selector) {
    cy.get(selector).should('be.visible')
    return this
  }
  
  reloadPage() {
    cy.reload()
    return this
  }
}

export default BasePage
```

### 3. Конкретні Page Objects

Створюйте окремі класи для кожної сторінки, які наслідуються від BasePage:

```javascript
// cypress/support/pages/LoginPage.js
import BasePage from './BasePage'

class LoginPage extends BasePage {
  // Селектори сторінки
  selectors = {
    usernameInput: '#username',
    passwordInput: '#password',
    loginButton: '.submit-button',
    errorMessage: '.error-message'
  }
  
  // Методи сторінки
  visit() {
    super.visit('/login')
    return this
  }
  
  typeUsername(username) {
    this.type(this.selectors.usernameInput, username)
    return this
  }
  
  typePassword(password) {
    this.type(this.selectors.passwordInput, password)
    return this
  }
  
  clickLoginButton() {
    this.click(this.selectors.loginButton)
    return this
  }
  
  shouldShowError(message) {
    this.getElement(this.selectors.errorMessage)
      .should('be.visible')
      .and('include.text', message)
    return this
  }
  
  // Комплексні методи
  login(username, password) {
    this.visit()
      .typeUsername(username)
      .typePassword(password)
      .clickLoginButton()
    return this
  }
}

export default new LoginPage()
```

### 4. Використання Fixtures та Параметрізація

Використовуйте Cypress Fixtures для зберігання тестових даних та параметризуйте тести:

```javascript
// cypress/fixtures/users.json
{
  "validUser": {
    "username": "john_doe",
    "password": "password123"
  },
  "invalidUser": {
    "username": "invalid",
    "password": "wrong"
  }
}

// Тестовий файл
import LoginPage from '../support/pages/LoginPage'

describe('Login Functionality', () => {
  beforeEach(() => {
    cy.fixture('users').as('users')
  })
  
  it('should login successfully with valid credentials', function() {
    const { validUser } = this.users
    
    LoginPage
      .login(validUser.username, validUser.password)
    
    cy.get('.dashboard').should('be.visible')
  })
  
  it('should show error with invalid credentials', function() {
    const { invalidUser } = this.users
    
    LoginPage
      .visit()
      .typeUsername(invalidUser.username)
      .typePassword(invalidUser.password)
      .clickLoginButton()
      .shouldShowError('Invalid credentials')
  })
})
```

## Практичні приклади

### Приклад 1: Простий Page Object

```javascript
// cypress/support/pages/TextBoxPage.js
class TextBoxPage {
  visit() {
    cy.visit('https://demoqa.com/text-box')
    return this
  }
  
  fillFullName(name) {
    cy.get('#userName').type(name)
    return this
  }
  
  fillEmail(email) {
    cy.get('#userEmail').type(email)
    return this
  }
  
  fillCurrentAddress(address) {
    cy.get('#currentAddress').type(address)
    return this
  }
  
  clickSubmit() {
    cy.get('#submit').click()
    return this
  }
  
  shouldShowOutput(name, email, address) {
    cy.get('#output').should('be.visible')
    cy.get('#name').should('include.text', name)
    cy.get('#email').should('include.text', email)
    cy.get('#currentAddress').should('include.text', address)
    return this
  }
}

export default new TextBoxPage()

// Тестовий файл
import TextBoxPage from '../support/pages/TextBoxPage'

describe('TextBox Page', () => {
  it('should fill and submit form', () => {
    TextBoxPage
      .visit()
      .fillFullName('John Doe')
      .fillEmail('john@example.com')
      .fillCurrentAddress('123 Main St')
      .clickSubmit()
      .shouldShowOutput('John Doe', 'john@example.com', '123 Main St')
  })
})
```

### Приклад 2: Page Object з BasePage

```javascript
// cypress/support/pages/BasePage.js
class BasePage {
  visit(url) {
    cy.visit(url)
    return this
  }
  
  get(selector) {
    return cy.get(selector)
  }
  
  click(selector) {
    cy.get(selector).click()
    return this
  }
  
  type(selector, text) {
    cy.get(selector).type(text)
    return this
  }
}

export default BasePage

// cypress/support/pages/DashboardPage.js
import BasePage from './BasePage'

class DashboardPage extends BasePage {
  selectors = {
    welcomeMessage: '.welcome-message',
    userMenu: '.user-menu',
    logoutButton: '.logout-button'
  }
  
  shouldShowWelcomeMessage(username) {
    this.get(this.selectors.welcomeMessage)
      .should('be.visible')
      .and('include.text', username)
    return this
  }
  
  logout() {
    this.click(this.selectors.userMenu)
    this.click(this.selectors.logoutButton)
    return this
  }
}

export default new DashboardPage()
```

### Приклад 3: Комплексний Page Object

```javascript
// cypress/support/pages/ProductPage.js
class ProductPage {
  selectors = {
    productList: '.product-list',
    productItem: '.product-item',
    productName: '.product-name',
    addToCartButton: '.add-to-cart',
    cartIcon: '.cart-icon',
    cartCount: '.cart-count'
  }
  
  visit() {
    cy.visit('/products')
    return this
  }
  
  getProductByName(name) {
    return cy.get(this.selectors.productList)
      .find(this.selectors.productItem)
      .contains(this.selectors.productName, name)
      .parent()
  }
  
  addProductToCart(productName) {
    this.getProductByName(productName)
      .find(this.selectors.addToCartButton)
      .click()
    return this
  }
  
  shouldHaveCartCount(count) {
    cy.get(this.selectors.cartIcon)
      .find(this.selectors.cartCount)
      .should('have.text', count.toString())
    return this
  }
  
  shouldShowProduct(name) {
    cy.get(this.selectors.productList)
      .contains(this.selectors.productName, name)
      .should('be.visible')
    return this
  }
}

export default new ProductPage()
```

## Порівняння підходів

### POM vs Прямі команди в тестах

| Аспект | POM | Прямі команди |
|--------|-----|---------------|
| **Підтримуваність** | ✅ Висока | ❌ Низька |
| **Читабельність** | ✅ Висока | ⚠️ Середня |
| **Повторне використання** | ✅ Так | ❌ Ні |
| **Складність** | ⚠️ Вища | ✅ Нижча |
| **Масштабованість** | ✅ Висока | ❌ Низька |

### Коли використовувати POM:

✅ Великі проекти з багатьма сторінками  
✅ Часті зміни в UI  
✅ Командна робота  
✅ Потрібна висока підтримуваність

### Коли POM може бути надлишковим:

⚠️ Малі проекти з невеликою кількістю тестів  
⚠️ Прототипи та MVP  
⚠️ Одноразові тести

**Важливо**: Завдяки наявності реалізації кастомних команд та специфічної реалізації асинхронності у Cypress, використання POM може бути виправдане тільки у випадку наявності великого фреймворку, який покриває велику кількість функціоналу.

## Реальні сценарії застосування

### Сценарій 1: Тестування форми з валідацією

```javascript
// cypress/support/pages/RegistrationPage.js
class RegistrationPage {
  visit() {
    cy.visit('/register')
    return this
  }
  
  fillForm(userData) {
    cy.get('#firstName').type(userData.firstName)
    cy.get('#lastName').type(userData.lastName)
    cy.get('#email').type(userData.email)
    cy.get('#password').type(userData.password)
    cy.get('#confirmPassword').type(userData.password)
    return this
  }
  
  submit() {
    cy.get('button[type="submit"]').click()
    return this
  }
  
  shouldShowSuccessMessage() {
    cy.get('.success-message')
      .should('be.visible')
      .and('include.text', 'Registration successful')
    return this
  }
  
  shouldShowError(field, message) {
    cy.get(`#${field}-error`)
      .should('be.visible')
      .and('include.text', message)
    return this
  }
}

export default new RegistrationPage()

// Тест
import RegistrationPage from '../support/pages/RegistrationPage'

describe('Registration', () => {
  it('should register successfully', () => {
    const userData = {
      firstName: 'John',
      lastName: 'Doe',
      email: 'john@example.com',
      password: 'SecurePass123'
    }
    
    RegistrationPage
      .visit()
      .fillForm(userData)
      .submit()
      .shouldShowSuccessMessage()
  })
})
```

### Сценарій 2: Робота зі складними компонентами

```javascript
// cypress/support/pages/SearchPage.js
class SearchPage {
  visit() {
    cy.visit('/search')
    return this
  }
  
  search(query) {
    cy.get('#search-input').type(query)
    cy.get('#search-button').click()
    return this
  }
  
  shouldShowResults(count) {
    cy.get('.search-results')
      .should('be.visible')
      .find('.result-item')
      .should('have.length', count)
    return this
  }
  
  selectFilter(filterName) {
    cy.get('.filters')
      .find('input[type="checkbox"]')
      .contains(filterName)
      .click()
    return this
  }
  
  shouldShowNoResults() {
    cy.get('.no-results')
      .should('be.visible')
      .and('include.text', 'No results found')
    return this
  }
}

export default new SearchPage()
```

## Висновки та рекомендації

### ✅ Рекомендації:

1. **Розділяйте відповідальність** - тести описують "що", Page Objects описують "як"
2. **Створюйте BasePage** - для загальних методів та функціоналу
3. **Використовуйте селектори як властивості** - легше підтримувати та змінювати
4. **Повертайте `this`** - для підтримки чейнінгу методів
5. **Створюйте комплексні методи** - для часто використовуваних послідовностей дій
6. **Використовуйте Fixtures** - для тестових даних

### ❌ Чого уникати:

1. **Занадто складних Page Objects** - розбивайте на менші, більш фокусовані класи
2. **Жорстко закодованих значень** - використовуйте параметри та Fixtures
3. **Дублювання логіки** - використовуйте BasePage для загальних методів
4. **Змішування логіки** - Page Objects не повинні містити тестову логіку

### 🎯 Ключові моменти:

- POM покращує підтримуваність та читабельність тестів
- Правильна структура Page Objects важлива для масштабованості
- Використання POM виправдане для великих проектів
- BasePage спрощує створення нових Page Objects

---

**Наступний крок**: Перейдіть до [практичних прикладів](./examples/) або [вправ](./exercises/exercises.md)
