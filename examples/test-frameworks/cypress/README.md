# Cypress Навчальний Проект

Повнофункціональний Cypress проект для навчального курсу з автоматизованого тестування.

## 📋 Зміст

- [Встановлення](#встановлення)
- [Структура проекту](#структура-проекту)
- [Запуск тестів](#запуск-тестів)
- [Підходи до тестування](#підходи-до-тестування)
- [Модулі курсу](#модулі-курсу)

## 🚀 Встановлення

### Передумови

- **Node.js**: версія >= 16.x
- **npm**: версія >= 8.x

### Кроки встановлення

1. **Встановіть залежності:**
   ```bash
   npm install
   ```

2. **Перевірте встановлення Cypress:**
   ```bash
   npx cypress verify
   ```

## 📁 Структура проекту

```
cypress/
├── e2e/                              # Тестові файли
│   ├── POM/                          # Page Object Model тести
│   │   ├── textbox-pom.cy.js
│   │   └── README.md
│   ├── 01-work-with-elements/        # Модуль 1: Методи взаємодії
│   ├── 02-validations/               # Модуль 2: Валідації
│   ├── 03-custom-commands/           # Модуль 3: Кастомні команди
│   ├── 04-chaining/                  # Модуль 4: Chaining
│   └── 05-page-object-model/         # Модуль 5: POM
├── fixtures/                          # Тестові дані
│   └── example.json
└── support/                           # Підтримуючі файли
    ├── commands.js                    # Кастомні команди
    ├── e2e.js                         # Глобальні налаштування
    ├── pages/                         # Page Objects
    │   ├── BasePage.js
    │   └── TextBoxPage.js
```

## ▶️ Запуск тестів

### Відкриття Cypress Test Runner

```bash
npm run test:open
```

Або:

```bash
npx cypress open
```

### Запуск тестів у headless режимі

```bash
npm run test
```

Або:

```bash
npx cypress run
```

### Запуск конкретних тестів

```bash
# POM тести
npm run test:pom

# Тести модуля 1
npm run test:module1

# Тести модуля 2
npm run test:module2

# Тести модуля 3
npm run test:module3

# Тести модуля 4
npm run test:module4

# Тести модуля 5
npm run test:module5
```

## 🎯 Підходи до тестування

### 1. Page Object Model (POM) — модуль 5

**Розташування прикладів:** 
- навчальні тести модуля 5: `cypress/e2e/05-page-object-model/`
- додаткові POM-приклади: `cypress/e2e/POM/`

**Опис:** Патерн проектування Page Object Model (POM) для інкапсуляції елементів сторінки та дій з ними.

**Приклад (POM):**
```javascript
import TextBoxPage from '../../support/pages/TextBoxPage'

TextBoxPage
  .visit()
  .fillFullName('John Doe')
  .clickSubmit()
```

**Документація:** [POM README](./cypress/e2e/POM/README.md)

### 2. Behavior-Driven Development (BDD)

> BDD-приклади видалені з цього навчального проєкту, щоб зосередитися на базових E2E та Page Object Model (POM).

## 📚 Модулі курсу

### Модуль 1: Методи взаємодії з елементами

**Розташування:** `cypress/e2e/01-work-with-elements/`

**Теми:**
- `cy.get()` - основний метод пошуку
- `find()` - пошук нащадків
- `contains()` - пошук за текстом
- Навігаційні методи (`parent()`, `children()`, `siblings()`)

### Модуль 2: Методи валідації

**Розташування:** `cypress/e2e/02-validations/`

**Теми:**
- `should()` - основна команда валідації
- `expect()` - розширені валідації
- Перевірка тексту, атрибутів, стану елементів

### Модуль 3: Кастомні команди

**Розташування:** `cypress/e2e/03-custom-commands/`

**Теми:**
- Parent команди
- Child команди
- Dual команди
- Перевизначення команд (`overwrite`)

### Модуль 4: Chaining

**Розташування:** `cypress/e2e/04-chaining/`

**Теми:**
- Ланцюжки команд
- Автоматичне очікування
- Контекст ланцюжка

### Модуль 5: Page Object Model (POM)

**Розташування:** `cypress/e2e/05-page-object-model/`

**Теми:**
- Створення Page Objects
- BasePage клас
- Використання Fixtures
- Комплексні методи

## 🔧 Конфігурація

### cypress.config.js

Основні налаштування:
- **baseUrl**: `https://demoqa.com`
- **defaultCommandTimeout**: 10000ms
- **Підтримка Cucumber**: для BDD тестів

### Кастомні команди

Всі кастомні команди знаходяться в `cypress/support/commands.js`:
- `cy.login()` - команда для логіну
- `cy.navigateTo()` - команда для навігації
- `.clearAndType()` - Child команда
- `.closeModal()` - Dual команда

## 📖 Додаткові ресурси

- [Cypress Documentation](https://docs.cypress.io/)
- [Cypress API Reference](https://docs.cypress.io/api/table-of-contents)
- [Cucumber Documentation](https://cucumber.io/docs/cucumber/)
- [DemoQA](https://demoqa.com/) - сайт для тестування

## 🐛 Вирішення проблем

### Проблема: Тести не знаходять елементи

**Рішення:**
- Перевірте, що `baseUrl` правильно налаштований
- Перевірте доступність сайту
- Збільште `defaultCommandTimeout` якщо потрібно

## 📝 Ліцензія

MIT License

---

**Приємного навчання та успішного тестування!** 🚀
