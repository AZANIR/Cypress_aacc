# 🎓 Навчальний курс: Автоматизоване тестування з Cypress

Комплексний навчальний посібник для студентів курсу автоматизованого тестування з використанням Cypress. Курс розрахований на студентів без попередніх знань у тестуванні та охоплює всі основні теми від базових методів до складних патернів проектування.

## 📖 Про курс

Цей репозиторій містить повний навчальний матеріал для вивчення автоматизованого тестування з Cypress. Кожен модуль включає:

- ✅ **Теоретичні пояснення** простою мовою з детальними коментарями
- ✅ **Практичні робочі приклади коду** з детальними коментарями українською до кожного рядка
- ✅ **Порівняння підходів** для розуміння коли що використовувати
- ✅ **Реальні сценарії** тестування на реальних сайтах
- ✅ **Практичні вправи** для закріплення матеріалів
- ✅ **Рішення вправ** для самоперевірки

## 🚀 Готові робочі приклади

Проект містить **повнофункціональний Cypress фреймворк** у папці `examples/test-frameworks/cypress/`:

- ✅ Всі тести працюють з [DemoQA](https://demoqa.com/)
- ✅ Всі основні навчальні тести проходять успішно
- ✅ Всі тести містять детальні коментарі українською мовою
- ✅ Готовий до запуску: `npm install && npm run test:open`
- ✅ **Page Object Model (POM)** тести з повною реалізацією

## 📚 Зміст курсу

### Модуль 1: Методи взаємодії з елементами у Cypress

**Основи пошуку та вибору елементів**

- `cy.get()` - основний метод пошуку з детальними поясненнями
- `find()` - пошук вкладених елементів
- `contains()` - пошук за текстовим вмістом
- Навігаційні методи: `children()`, `parent()`, `closest()`, `siblings()`, `prev()`
- Спеціальні методи: `focused()`, `invoke()`, `its()`, `title()`

📁 [Документація](./docs/01-work-with-elements/README.md) | [Приклади](./docs/01-work-with-elements/examples/) | [Вправи](./docs/01-work-with-elements/exercises/)

---

### Модуль 2: Методи валідації у Cypress (should and expect)

**Перевірка стану та вмісту елементів**

- `should()` - основна команда валідації з автоматичним очікуванням
- `expect()` - розширені валідації з бібліотеки Chai
- Перевірка тексту, атрибутів, стилів, класів
- Перевірка видимості та існування елементів
- Комбінація умов з `and()`
- Складні валідації з обробкою даних

📁 [Документація](./docs/02-validations/README.md) | [Приклади](./docs/02-validations/examples/) | [Вправи](./docs/02-validations/exercises/)

---

### Модуль 3: Створення кастомних команд у Cypress, їх типи та використання

**Розширення функціональності Cypress**

- Створення кастомних команд (`Cypress.Commands.add()`)
- Типи команд: Parent, Child, Dual
- Перевизначення команд (`Cypress.Commands.overwrite()`)
- Кастомні запити (Queries) з Cypress 12+
- Параметризація команд
- Повторне використання логіки

📁 [Документація](./docs/03-custom-commands/README.md) | [Приклади](./docs/03-custom-commands/examples/) | [Вправи](./docs/03-custom-commands/exercises/)

---

### Модуль 4: Chaining in Cypress, їх використання

**Механізм ланцюжків команд**

- Послідовність команд та автоматичне очікування
- Відстеження стану елементів у ланцюжках
- Кастомні команди в ланцюжках
- Контекст ланцюжка та збереження стану
- Навігація по DOM у ланцюжках
- Best practices для чейнінгу

📁 [Документація](./docs/04-chaining/README.md) | [Приклади](./docs/04-chaining/examples/) | [Вправи](./docs/04-chaining/exercises/)

---

### Модуль 5: Page Object Model (POM) in Cypress, його реалізація та використання

**Патерн проектування для підтримуваних тестів**

- Розділення відповідальності між тестами та Page Objects
- Створення BasePage класу
- Конкретні Page Objects для кожної сторінки
- Використання Fixtures та параметризація
- Комплексні методи та повторне використання
- Інтеграція зі звітами

📁 [Документація](./docs/05-page-object-model/README.md) | [Приклади](./docs/05-page-object-model/examples/) | [Вправи](./docs/05-page-object-model/exercises/)

---

## 🚀 Швидкий старт

### Передумови

- **Node.js**: версія >= 16.x
- **npm**: версія >= 8.x
- **Базові знання JavaScript** (рекомендовано)

### Встановлення

1. **Перевірте встановлення Node.js:**
   ```bash
   node --version
   npm --version
   ```

2. **Перейдіть в папку проекту:**
   ```bash
   cd examples/test-frameworks/cypress
   ```

3. **Встановіть залежності:**
   ```bash
   npm install
   ```

4. **Запустіть Cypress:**
   ```bash
   npm run test:open
   ```

   Або через npx:
   ```bash
   npx cypress open
   ```

## 📁 Структура проекту

```
Cypress_aacc/
├── docs/                                    # Документація модулів
│   ├── 01-work-with-elements/               # Модуль 1
│   │   ├── README.md                        # Теоретичне пояснення
│   │   ├── examples/                        # Практичні приклади коду
│   │   ├── exercises/                       # Практичні вправи
│   │   │   ├── exercises.md                 # Опис вправ
│   │   │   └── solutions/                   # Рішення вправ
│   │   └── scenarios/                       # Реальні сценарії (опціонально)
│   ├── 02-validations/                      # Модуль 2
│   ├── 03-custom-commands/                  # Модуль 3
│   ├── 04-chaining/                         # Модуль 4
│   └── 05-page-object-model/                # Модуль 5: Page Object Model (POM)
├── examples/test-frameworks/cypress/        # ⭐ ПОВНОЦІННИЙ CYPRESS ПРОЕКТ
│   ├── cypress/
│   │   ├── e2e/                            # Тестові файли
│   │   │   ├── POM/                        # Додаткові Page Object Model (POM) приклади
│   │   │   │   ├── textbox-pom.cy.js
│   │   │   │   └── README.md
│   │   │   ├── 01-work-with-elements/      # Тести для модуля 1
│   │   │   ├── 02-validations/             # Тести для модуля 2
│   │   │   ├── 03-custom-commands/         # Тести для модуля 3
│   │   │   ├── 04-chaining/                # Тести для модуля 4
│   │   │   └── 05-page-object-model/       # Тести для модуля 5
│   │   ├── fixtures/                       # Тестові дані
│   │   │   └── example.json
│   │   └── support/                        # Підтримуючі файли
│   │       ├── pages/                      # Page Objects для Page Object Model (POM)
│   │       │   ├── BasePage.js
│   │       │   └── TextBoxPage.js
│   │       ├── commands.js                 # Кастомні команди
│   │       └── e2e.js                      # Глобальні налаштування
│   ├── package.json
│   ├── cypress.config.js
│   └── README.md                           # Документація проекту
├── prezentations/                          # Презентації по темах
│   ├── 01_work_with_elements.md
│   ├── 02_validations.md
│   ├── 03_custom_commands.md
│   ├── 04_chaining.md
│   └── 05_Pom.md
├── README.md                               # Цей файл - навігація по курсу
├── LICENSE
└── .gitignore
```

## 🎯 Як використовувати курс

### Для студентів

1. **Почніть з встановлення** - дотримуйтесь інструкцій у розділі "Швидкий старт"
2. **Вивчайте теми послідовно** - від Модуля 1 до Модуля 5
3. **Читайте теоретичний матеріал** - кожна тема має README.md в `docs/XX-topic/`
4. **Переглядайте презентації** - всі презентації в `prezentations/`
5. **Переглядайте приклади** - всі приклади в `docs/XX-topic/examples/`
6. **Запускайте тести** - всі тести в `examples/test-frameworks/cypress/cypress/e2e/XX-topic/` з детальними коментарями
7. **Виконуйте вправи** - завдання в `docs/XX-topic/exercises/`
8. **Перевіряйте рішення** - рішення в `docs/XX-topic/exercises/solutions/`

### Рекомендована послідовність

1. **Модуль 1: Методи взаємодії з елементами** - розуміння основ пошуку
2. **Модуль 2: Методи валідації** - навчання перевірки результатів
3. **Модуль 3: Кастомні команди** - розширення функціональності
4. **Модуль 4: Chaining** - ефективне використання ланцюжків
5. **Модуль 5: Page Object Model** - створення підтримуваних тестів

## ▶️ Запуск прикладів

### Відкриття Cypress Test Runner

```bash
cd examples/test-frameworks/cypress
npm run test:open
```

### Запуск всіх тестів (headless режим)

```bash
cd examples/test-frameworks/cypress
npm run test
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

## 💡 Приклади використання

### Приклад 1: Базовий пошук елементів

```javascript
// Модуль 1: Використання cy.get()
cy.get('#userName')
  .should('be.visible')
  .type('John Doe')
```

### Приклад 2: Валідація

```javascript
// Модуль 2: Використання should()
cy.get('#userName')
  .type('John Doe')
  .should('have.value', 'John Doe')
```

### Приклад 3: Кастомна команда

```javascript
// Модуль 3: Використання кастомної команди
cy.login('username', 'password')
```

### Приклад 4: Chaining

```javascript
// Модуль 4: Ланцюжок команд
cy.get('#userName')
  .type('John Doe')
  .should('have.value', 'John Doe')
  .get('#userEmail')
  .type('john@example.com')
```

### Приклад 5: Page Object Model

```javascript
// Модуль 5: Використання Page Object
import TextBoxPage from '../support/pages/TextBoxPage'

TextBoxPage
  .visit()
  .fillFullName('John Doe')
  .clickSubmit()
```

## 🔧 Технічні деталі

### Версії та залежності

- **Node.js**: >= 16.x
- **Cypress**: ^13.6.0
- **npm**: >= 8.x

### Демо-сайти

- **DemoQA** - https://demoqa.com/
  - Основний сайт для всіх практичних прикладів
  - Стабільний та доступний
  - Ідеальний для навчання

## 📊 Підходи до тестування

### Page Object Model (POM)

**Розташування:** 
- модуль 5: `examples/test-frameworks/cypress/cypress/e2e/05-page-object-model/`
- додаткові приклади: `examples/test-frameworks/cypress/cypress/e2e/POM/`

**Опис:** Патерн проектування Page Object Model (POM) для інкапсуляції елементів сторінки та дій з ними.

**Переваги:**
- ✅ Підтримуваність
- ✅ Повторне використання
- ✅ Читабельність
- ✅ Розділення відповідальності

**Документація:** [POM README](./examples/test-frameworks/cypress/cypress/e2e/POM/README.md)

### Behavior-Driven Development (BDD)

> BDD-приклади були видалені з цього репозиторію, основний акцент робиться на класичних E2E та POM-тестах.

## 🎓 Для кого цей курс

- 🎯 **Початківці** у автоматизованому тестуванні
- 🎯 **Студенти** курсів з QA/тестування
- 🎯 **Розробники**, які хочуть навчитися тестуванню
- 🎯 **QA інженери**, які переходять на Cypress
- 🎯 **Всі**, хто хоче вивчити Cypress з нуля

## 📚 Додаткові ресурси

### Офіційна документація

- [Cypress Documentation](https://docs.cypress.io/)
- [Cypress API Reference](https://docs.cypress.io/api/table-of-contents)
- [Cypress Best Practices](https://docs.cypress.io/guides/references/best-practices)

### Корисні посилання

- [DemoQA](https://demoqa.com/) - демо-сайт для тестування
- [Mocha Documentation](https://mochajs.org/) - тестовий фреймворк
- [Chai Assertions](https://www.chaijs.com/api/assert/) - бібліотека асертів

## 🐛 Типові помилки та вирішення

### Проблема: Cypress не встановлюється

**Рішення:**
- Перевірте версію Node.js: `node --version` (має бути >= 16)
- Перевірте версію npm: `npm --version` (має бути >= 8)
- Спробуйте видалити `node_modules` та встановити знову

### Проблема: Тести не знаходять елементи

**Рішення:**
- Перевірте, що `baseUrl` правильно налаштований в `cypress.config.js`
- Перевірте, що сайт доступний
- Використовуйте `cy.wait()` або збільште таймаут
- Перевірте правильність селекторів

### Проблема: BDD тести не запускаються

**Рішення:**
- Перевірте, що `@badeball/cypress-cucumber-preprocessor` встановлено
- Перевірте налаштування в `cypress.config.js`
- Перевірте, що step definitions правильно імпортовані

### Проблема: Тести падають через таймаути

**Рішення:**
- Збільште `defaultCommandTimeout` в `cypress.config.js`
- Або встановіть таймаут для конкретної команди: `cy.get('.element', { timeout: 10000 })`

## 🤝 Внесок

Якщо ви знайшли помилку або маєте пропозиції:

1. Створіть Issue
2. Або внесіть зміни через Pull Request

## 📄 Ліцензія

MIT License - дивіться файл LICENSE для деталей.

---

**Приємного навчання та успішного тестування!** 🚀
