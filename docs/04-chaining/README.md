# Модуль 4: Chaining in Cypress, їх використання

## Що таке Chaining (чейнінг) у Cypress?

Chaining (ланцюжок команд) - це механізм послідовного виклику команд Cypress, де кожна команда повертає об'єкт, на якому можна викликати наступну команду. Це дозволяє створювати зрозумілий та лаконічний синтаксис для написання тестів.

## Чому це важливо?

- **Читабельність**: Ланцюжки команд роблять код більш зрозумілим та структурованим
- **Автоматичне очікування**: Cypress автоматично чекає на виконання кожної команди
- **Елегантність**: Лаконічний синтаксис робить тести більш елегантними
- **Потужність**: Дозволяє створювати складні сценарії в одному ланцюжку

## Основні концепції

### 1. Послідовність команд

Кожна команда Cypress повертає об'єкт, який дозволяє подальше викликання команд. Це дозволяє створювати послідовні ланцюжки:

```javascript
// Базовий ланцюжок команд
cy.get('.login-form')
  .type('username')
  .should('have.value', 'username')
  .find('.submit-button')
  .click()
```

### 2. Автоматичне очікування

Cypress вбудовано підтримує автоматичне очікування на виконання команд. Це означає, що Cypress буде чекати, доки відбудеться вказана подія, перш ніж перейти до наступної команди:

```javascript
// Cypress автоматично чекає на появу елемента
cy.get('.message')
  .should('be.visible') // Чекає, доки елемент стане видимим
  .and('have.text', 'Login successful') // Потім перевіряє текст
```

### 3. Відстеження стану елементів

Механізм чейнінгу дозволяє здійснювати виклики до команд, які відстежують стан елементів:

```javascript
cy.get('.button')
  .should('be.visible')
  .and('have.class', 'active')
  .and('not.be.disabled')
  .click()
```

### 4. Кастомні команди в ланцюжках

Ви можете визначати власні кастомні команди і використовувати їх у ланцюжках чейнінгу:

```javascript
// Визначення кастомної команди
Cypress.Commands.add('login', () => {
  cy.get('#username').type('user123')
  cy.get('#password').type('password123')
  cy.get('.submit-button').click()
})

// Використання в ланцюжку
cy.login()
  .get('.dashboard')
  .should('be.visible')
```

### 5. Контекст ланцюжка

Ланцюжок команд утримує контекст, що дозволяє працювати зі змінними, об'єктами або елементами, які були вибрані попередніми командами:

```javascript
// Збереження контексту
const loginForm = cy.get('.login-form')
loginForm.type('username')
loginForm.should('have.class', 'active')
```

## Практичні приклади

### Приклад 1: Базовий чейнінг

```javascript
describe('Базовий чейнінг', () => {
  it('використовує ланцюжок команд', () => {
    cy.visit('/login')
    
    // Ланцюжок для заповнення форми
    cy.get('#username')
      .type('john_doe')
      .should('have.value', 'john_doe')
      .get('#password')
      .type('password123')
      .get('button[type="submit"]')
      .click()
  })
})
```

### Приклад 2: Чейнінг з валідаціями

```javascript
describe('Чейнінг з валідаціями', () => {
  it('перевіряє стан елементів у ланцюжку', () => {
    cy.visit('/dashboard')
    
    cy.get('.user-card')
      .should('be.visible')
      .and('have.class', 'active')
      .find('.user-name')
      .should('have.text', 'John Doe')
      .parent()
      .find('.user-email')
      .should('include.text', '@example.com')
  })
})
```

### Приклад 3: Складний чейнінг з навігацією

```javascript
describe('Складний чейнінг', () => {
  it('навігує по DOM у ланцюжку', () => {
    cy.visit('/products')
    
    cy.get('.product-list')
      .find('.product-item')
      .first()
      .should('be.visible')
      .find('.product-title')
      .should('not.be.empty')
      .parent()
      .find('.add-to-cart')
      .click()
      .get('.cart-count')
      .should('have.text', '1')
  })
})
```

### Приклад 4: Чейнінг з кастомними командами

```javascript
// Кастомна команда, яка повертає контекст
Cypress.Commands.add('fillForm', (data) => {
  cy.get('#firstName').type(data.firstName)
  cy.get('#lastName').type(data.lastName)
  return cy.get('form') // Повертаємо для чейнінгу
})

// Використання
cy.fillForm({ firstName: 'John', lastName: 'Doe' })
  .find('button[type="submit"]')
  .click()
  .get('.success-message')
  .should('be.visible')
```

## Порівняння підходів

### Чейнінг vs Окремі команди

**З чейнінгом (рекомендовано):**
```javascript
cy.get('.button')
  .should('be.visible')
  .and('have.class', 'active')
  .click()
```

**Без чейнінгу (не рекомендовано):**
```javascript
cy.get('.button')
cy.get('.button').should('be.visible')
cy.get('.button').should('have.class', 'active')
cy.get('.button').click()
```

### Переваги чейнінгу:

✅ **Менше дублювання** - не потрібно повторювати селектори  
✅ **Краща читабельність** - код читається як речення  
✅ **Ефективність** - менше запитів до DOM  
✅ **Контекст** - автоматичне збереження контексту між командами

## Реальні сценарії застосування

### Сценарій 1: Заповнення та валідація форми

```javascript
it('заповнює та валідує форму реєстрації', () => {
  cy.visit('/register')
  
  // Ланцюжок для заповнення форми
  cy.get('#email')
    .type('john@example.com')
    .should('have.value', 'john@example.com')
    .get('#password')
    .type('SecurePass123')
    .should('have.attr', 'type', 'password')
    .get('#confirmPassword')
    .type('SecurePass123')
    .get('button[type="submit"]')
    .should('not.be.disabled')
    .click()
    .get('.success-message')
    .should('be.visible')
    .and('include.text', 'Registration successful')
})
```

### Сценарій 2: Робота зі списком елементів

```javascript
it('працює зі списком товарів', () => {
  cy.visit('/products')
  
  cy.get('.product-list')
    .find('.product-item')
    .should('have.length.at.least', 1)
    .first()
    .should('be.visible')
    .find('.product-name')
    .should('not.be.empty')
    .parent()
    .find('.add-to-cart')
    .click()
    .get('.cart-icon')
    .find('.badge')
    .should('have.text', '1')
})
```

### Сценарій 3: Навігація та перевірка

```javascript
it('навігує по меню та перевіряє контент', () => {
  cy.visit('/')
  
  cy.get('nav')
    .find('a')
    .contains('Products')
    .click()
    .url()
    .should('include', '/products')
    .get('.page-title')
    .should('have.text', 'Products')
    .get('.product-list')
    .should('be.visible')
})
```

## Висновки та рекомендації

### ✅ Рекомендації:

1. **Використовуйте чейнінг для пов'язаних дій** - це робить код більш читабельним
2. **Групуйте валідації з `and()`** - для множинних перевірок одного елемента
3. **Зберігайте контекст** - використовуйте `parent()`, `find()`, `children()` для навігації
4. **Повертайте контекст у кастомних командах** - для підтримки чейнінгу
5. **Розбивайте довгі ланцюжки** - якщо ланцюжок стає занадто довгим, розбийте його

### ❌ Чого уникати:

1. **Занадто довгих ланцюжків** - якщо ланцюжок має більше 10 команд, розбийте його
2. **Змішування контекстів** - не змішуйте роботу з різними елементами в одному ланцюжку
3. **Втрати контексту** - використовуйте `cy.get()` тільки коли потрібно змінити контекст
4. **Дублювання селекторів** - використовуйте чейнінг замість повторного виклику `cy.get()`

### 🎯 Ключові моменти:

- Чейнінг - це основа синтаксису Cypress
- Кожна команда автоматично чекає на виконання перед наступною
- Контекст зберігається між командами в ланцюжку
- Правильне використання чейнінгу робить тести елегантнішими та надійнішими

---

**Наступний крок**: Перейдіть до [практичних прикладів](./examples/) або [вправ](./exercises/exercises.md)
