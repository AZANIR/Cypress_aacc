# Page Object Model (POM) Тести

## Що таке Page Object Model?

Page Object Model (POM) - це патерн проектування, який інкапсулює інформацію про елементи сторінки та дії з ними в окремі класи (Page Objects). Це дозволяє розділити тестову логіку від деталей реалізації UI.

## Структура POM тестів

```
cypress/
├── e2e/
│   └── POM/                    # POM тести
│       ├── textbox-pom.cy.js
│       └── README.md
└── support/
    └── pages/                   # Page Objects
        ├── BasePage.js          # Базовий клас
        └── TextBoxPage.js       # Конкретний Page Object
```

## Як використовувати

### 1. Імпорт Page Object

```javascript
import TextBoxPage from '../../support/pages/TextBoxPage'
```

### 2. Використання в тестах

```javascript
describe('POM Tests', () => {
  it('should test using Page Object', () => {
    TextBoxPage
      .visit()
      .fillFullName('John Doe')
      .clickSubmit()
  })
})
```

## Переваги POM

- ✅ **Підтримуваність**: Зміни в UI потребують оновлення тільки в Page Object
- ✅ **Повторне використання**: Методи використовуються в багатьох тестах
- ✅ **Читабельність**: Тести стають більш зрозумілими
- ✅ **Розділення відповідальності**: Тести описують "що", Page Objects описують "як"

## Запуск POM тестів

```bash
# Запуск всіх POM тестів
npm run test:pom

# Або через Cypress UI
npm run test:open
# Потім виберіть папку POM
```

## Документація

Детальна документація про Page Object Model знаходиться в:
- [Модуль 5: Page Object Model](../../../../docs/05-page-object-model/README.md)
