# Модуль 3: Створення кастомних команд у Cypress, їх типи та використання

## Що таке кастомні команди?

Кастомні команди в Cypress - це користувацькі методи, які розширюють стандартний API Cypress для виконання специфічних дій, які часто повторюються в тестах. Вони дозволяють інкапсулювати логіку та робити тести більш читабельними та підтримуваними.

## Чому це важливо?

- **Повторне використання**: Один раз написана команда використовується багато разів
- **Читабельність**: Тести стають більш зрозумілими та лаконічними
- **Підтримуваність**: Зміни в логіці робляться в одному місці
- **Абстракція**: Приховує складну логіку за простим інтерфейсом
- **Консистентність**: Забезпечує однакову поведінку в усіх тестах

## Основні концепції

### 1. Створення кастомної команди

Кастомні команди створюються за допомогою `Cypress.Commands.add()` у файлі `cypress/support/commands.js`.

#### Базовий приклад

```javascript
// cypress/support/commands.js
Cypress.Commands.add('login', (username, password) => {
  cy.visit('/login')
  cy.get('#username').type(username)
  cy.get('#password').type(password)
  cy.get('.submit-button').click()
})

// Використання в тесті
cy.login('john_doe', 'password123')
```

### 2. Типи кастомних команд

#### Parent тип - Команди на рівні `cy`

Ці команди викликаються безпосередньо на об'єкті `cy` і не залежать від контексту елемента.

```javascript
// Створення
Cypress.Commands.add('clickLink', (label) => {
  cy.get('a').contains(label).click()
})

// Використання
cy.clickLink('Buy Now')
```

#### Child тип - Команди в контексті елемента

Ці команди викликаються на знайденому елементі та потребують контексту.

```javascript
// Створення з prevSubject: true
Cypress.Commands.add(
  'console',
  {
    prevSubject: true, // Вказує, що попередній об'єкт обов'язковий
  },
  (subject, method) => {
    method = method || 'log'
    console[method]('The subject is', subject)
    return subject // Повертаємо об'єкт для чейнінгу
  }
)

// Використання
cy.get('button')
  .console('info')
  .then(($button) => {
    // Можемо продовжити роботу з кнопкою
  })

// Некорректний виклик (помилка)
cy.console() // Помилка: команда потребує контексту
```

#### Dual тип - Універсальні команди

Ці команди можуть викликатися як з контекстом, так і без нього.

```javascript
// Створення з prevSubject: 'optional'
Cypress.Commands.add(
  'dismiss',
  {
    prevSubject: 'optional' // Контекст опціональний
  },
  (subject, arg1, arg2) => {
    if (subject) {
      // Логіка з контекстом
      cy.wrap(subject).click()
    } else {
      // Логіка без контексту
      cy.get('.modal').click()
    }
  }
)

// Використання
cy.dismiss() // Без контексту
cy.get('#dialog').dismiss() // З контекстом
```

### 3. Перевизначення команд (overwrite)

`Cypress.Commands.overwrite()` дозволяє змінити поведінку існуючих команд (як кастомних, так і вбудованих).

#### Перевизначення кастомної команди

```javascript
// Початкова команда
Cypress.Commands.add('customCommand', () => {
  console.log('Original implementation')
})

// Перевизначення
Cypress.Commands.overwrite('customCommand', (originalFn) => {
  console.log('New implementation')
  originalFn() // Викликаємо оригінальну функцію
})
```

#### Перевизначення вбудованої команди

```javascript
// Перевизначення cy.type() для приховування паролів
Cypress.Commands.overwrite('type', (originalFn, element, text, options) => {
  if (options && options.sensitive) {
    // Вимкнення оригінального логування
    options.log = false
    // Створення власного логування
    Cypress.log({
      $el: element,
      name: 'type',
      message: '*'.repeat(text.length), // Приховуємо текст
    })
  }
  return originalFn(element, text, options)
})

// Використання
cy.get('#username').type('username@email.com') // Звичайне логування
cy.get('#password').type('superSecret123', { sensitive: true }) // Приховане логування
```

### 4. Кастомні запити (Queries)

Починаючи з Cypress 12, можна створювати кастомні запити за допомогою `Cypress.Commands.addQuery()`.

#### Особливості запитів:

- **Синхронні**: Не повертають проміси
- **Повторювані**: Cypress автоматично повторює їх при необхідності
- **Ідемпотентні**: Повторний виклик не змінює стан

#### Приклад створення запиту

```javascript
Cypress.Commands.addQuery('getById', function (id) {
  return (subject) => {
    // Логіка пошуку за ID
    const element = document.getElementById(id)
    return Cypress.$(element)
  }
})

// Використання
cy.getById('my-element')
```

#### Перевизначення запитів

```javascript
Cypress.Commands.overwriteQuery('get', function (originalFn, ...args) {
  console.log('get викликано з аргументами:', args)
  const innerFn = originalFn.apply(this, args)
  
  return (subject) => {
    console.log('get внутрішня функція викликана з об\'єктом:', subject)
    return innerFn(subject)
  }
})
```

## Практичні приклади

### Приклад 1: Команда для логіну

```javascript
// cypress/support/commands.js
Cypress.Commands.add('login', (username, password) => {
  cy.visit('/login')
  cy.get('#username').type(username)
  cy.get('#password').type(password)
  cy.get('button[type="submit"]').click()
  cy.url().should('include', '/dashboard')
})

// Використання
describe('User Dashboard', () => {
  it('displays user information', () => {
    cy.login('john_doe', 'password123')
    cy.get('.user-info').should('be.visible')
  })
})
```

### Приклад 2: Команда з параметрами за замовчуванням

```javascript
Cypress.Commands.add('selectProduct', (productName = 'Default Product') => {
  cy.get('.product-list').contains(productName).click()
})

// Використання
cy.selectProduct() // Використається 'Default Product'
cy.selectProduct('Special Product') // Використається переданий параметр
```

### Приклад 3: Child команда для роботи з елементом

```javascript
Cypress.Commands.add(
  'clearAndType',
  {
    prevSubject: true
  },
  (subject, text) => {
    cy.wrap(subject).clear().type(text)
    return cy.wrap(subject) // Повертаємо для чейнінгу
  }
)

// Використання
cy.get('#email')
  .clearAndType('new@email.com')
  .should('have.value', 'new@email.com')
```

### Приклад 4: Dual команда для різних сценаріїв

```javascript
Cypress.Commands.add(
  'closeModal',
  {
    prevSubject: 'optional'
  },
  (subject) => {
    if (subject) {
      // Закриваємо конкретний модальний елемент
      cy.wrap(subject).find('.close-button').click()
    } else {
      // Закриваємо будь-який відкритий модальний елемент
      cy.get('.modal:visible').find('.close-button').click()
    }
  }
)

// Використання
cy.closeModal() // Закриває будь-який модальний елемент
cy.get('#myModal').closeModal() // Закриває конкретний модальний елемент
```

## Порівняння підходів

### Parent vs Child vs Dual

| Тип | Коли використовувати | Приклад |
|-----|---------------------|---------|
| **Parent** | Дії незалежні від елементів | `cy.login()`, `cy.navigateTo()` |
| **Child** | Дії над конкретним елементом | `.clearAndType()`, `.scrollIntoView()` |
| **Dual** | Гнучкі команди для обох випадків | `.dismiss()`, `.closeModal()` |

### Commands vs Queries

| Аспект | Commands | Queries |
|--------|----------|---------|
| **Призначення** | Виконання дій | Отримання стану |
| **Повернення** | Може бути асинхронним | Завжди синхронне |
| **Повторюваність** | Може викликатися один раз | Автоматично повторюється |
| **Ідемпотентність** | Не обов'язкова | Обов'язкова |

## Реальні сценарії застосування

### Сценарій 1: Команда для заповнення форми

```javascript
Cypress.Commands.add('fillRegistrationForm', (userData) => {
  cy.get('#firstName').type(userData.firstName)
  cy.get('#lastName').type(userData.lastName)
  cy.get('#email').type(userData.email)
  cy.get('#password').type(userData.password)
  cy.get('#confirmPassword').type(userData.password)
  cy.get('button[type="submit"]').click()
})

// Використання
const userData = {
  firstName: 'John',
  lastName: 'Doe',
  email: 'john@example.com',
  password: 'SecurePass123'
}
cy.fillRegistrationForm(userData)
```

### Сценарій 2: Команда для перевірки наявності елемента

```javascript
Cypress.Commands.add(
  'shouldExistAndBeVisible',
  {
    prevSubject: true
  },
  (subject) => {
    cy.wrap(subject)
      .should('exist')
      .and('be.visible')
    return cy.wrap(subject)
  }
)

// Використання
cy.get('.important-element')
  .shouldExistAndBeVisible()
  .click()
```

### Сценарій 3: Перевизначення для безпеки

```javascript
// Приховування чутливих даних у логах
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

// Використання
cy.get('#password').type('secret123', { sensitive: true })
```

## Висновки та рекомендації

### ✅ Рекомендації:

1. **Створюйте команди для повторюваних дій** - це покращить підтримуваність
2. **Використовуйте правильний тип команди** - Parent, Child або Dual
3. **Повертайте subject у Child командах** - для підтримки чейнінгу
4. **Документуйте команди** - додавайте коментарі про призначення та параметри
5. **Тестуйте команди окремо** - перевіряйте, що команди працюють правильно

### ❌ Чого уникати:

1. **Занадто складних команд** - розбивайте на менші, більш фокусовані
2. **Перевизначення вбудованих команд без потреби** - це може призвести до неочікуваної поведінки
3. **Глобальних змінних у командах** - використовуйте параметри
4. **Асинхронного коду у Queries** - queries мають бути синхронними

### 🎯 Ключові моменти:

- Кастомні команди покращують читабельність та підтримуваність тестів
- Правильний вибір типу команди важливий для її ефективного використання
- Перевизначення команд дає гнучкість, але вимагає обережності
- Queries - потужний інструмент для створення власних методів пошуку

---

**Наступний крок**: Перейдіть до [практичних прикладів](./examples/) або [вправ](./exercises/exercises.md)
