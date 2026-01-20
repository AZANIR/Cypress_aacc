# Модуль 2: Методи валідації у Cypress (should and expect)

## Що таке валідація у Cypress?

Валідація (assertion) у Cypress - це процес перевірки, чи відповідає стан або вміст елементів на сторінці очікуваним значенням. Cypress надає два основні підходи до валідації: команду `should()` та функцію `expect()` з бібліотеки Chai.

## Чому це важливо?

- **Надійність тестів**: Правильна валідація забезпечує, що тести перевіряють те, що потрібно
- **Автоматичне очікування**: Cypress автоматично чекає на виконання валідацій
- **Читабельність**: Зрозумілі валідації роблять тести легшими для розуміння
- **Гнучкість**: Різні типи валідацій дозволяють перевіряти різні аспекти UI

## Основні концепції

### 1. Команда `should()` - Основний метод валідації

`should()` - це найпоширеніший метод валідації в Cypress. Він автоматично чекає на виконання умови та може бути використаний у ланцюжках команд.

#### Перевірка тексту

```javascript
// Перевірка точного тексту
cy.get('.user-name').should('have.text', 'John Doe')

// Перевірка наявності тексту (часткове співпадіння)
cy.get('.message').should('include.text', 'Welcome')

// Перевірка відсутності тексту
cy.get('.error').should('not.include.text', 'Error')
```

#### Перевірка атрибутів

```javascript
// Перевірка наявності атрибута з конкретним значенням
cy.get('#username-input').should('have.attr', 'placeholder', 'Enter your username')

// Перевірка наявності атрибута
cy.get('.link').should('have.attr', 'href')

// Перевірка значення атрибута
cy.get('.link').should('have.attr', 'href', '/dashboard')
```

#### Перевірка CSS стилів

```javascript
// Перевірка CSS властивості
cy.get('.error-message').should('have.css', 'color', 'rgb(255, 0, 0)')

// Перевірка display властивості
cy.get('.modal').should('have.css', 'display', 'block')
```

#### Перевірка класів

```javascript
// Перевірка наявності класу
cy.get('.button').should('have.class', 'active')

// Перевірка відсутності класу
cy.get('.element').should('not.have.class', 'hidden')

// Перевірка кількох класів
cy.get('.button').should('have.class', 'active').and('have.class', 'enabled')
```

#### Перевірка видимості

```javascript
// Елемент видимий
cy.get('.element').should('be.visible')

// Елемент не видимий
cy.get('.hidden-element').should('not.be.visible')

// Елемент існує в DOM
cy.get('.menu-item').should('exist')

// Елемент не існує
cy.get('.non-existent-element').should('not.exist')
```

#### Перевірка кількості елементів

```javascript
// Точна кількість
cy.get('ul li').should('have.length', 5)

// Мінімальна кількість
cy.get('.items').should('have.length.at.least', 3)

// Максимальна кількість
cy.get('.items').should('have.length.at.most', 10)
```

#### Комбінація умов з `and()`

```javascript
// Множинні перевірки одного елемента
cy.get('.message')
  .should('include.text', 'Welcome')
  .and('have.css', 'color', 'rgb(0, 128, 0)')
  .and('be.visible')
```

#### Використання функцій у `should()`

```javascript
// Складна валідація з функцією
cy.get('.counter').should(($counter) => {
  const count = parseInt($counter.text())
  expect(count).to.be.greaterThan(0)
})

// Валідація з обробкою даних
cy.get('.price').should(($price) => {
  const price = parseFloat($price.text().replace('$', ''))
  expect(price).to.be.greaterThan(0)
})
```

### 2. Функція `expect()` - Розширені валідації

`expect()` з бібліотеки Chai використовується для складніших валідацій, які потребують обробки даних перед перевіркою.

#### Базове використання

```javascript
// Отримання тексту та перевірка
cy.get('.user-age').invoke('text').then((text) => {
  expect(parseInt(text)).to.be.greaterThan(18)
})

// Отримання та обробка ціни
cy.get('.product-price').invoke('text').then((text) => {
  const price = parseFloat(text.replace('$', ''))
  expect(price).to.be.closeTo(19.99, 0.01)
})
```

#### Комбінація `should()` та `expect()`

```javascript
// Використання should з expect всередині
cy.get('.user-name').should(($name) => {
  expect($name.text()).to.equal('John Doe')
})

// Складна числова валідація
cy.get('.product-quantity').should(($quantity) => {
  const quantity = parseInt($quantity.text())
  expect(quantity).to.be.at.least(1)
  expect(quantity).to.be.at.most(100)
})
```

## Практичні приклади

### Приклад 1: Валідація форми

```javascript
describe('Валідація форми', () => {
  it('перевіряє всі поля форми', () => {
    cy.visit('/form')
    
    // Перевірка placeholder
    cy.get('#email').should('have.attr', 'placeholder', 'Enter your email')
    
    // Перевірка типу поля
    cy.get('#password').should('have.attr', 'type', 'password')
    
    // Перевірка видимості кнопки
    cy.get('button[type="submit"]').should('be.visible')
    
    // Перевірка тексту кнопки
    cy.get('button[type="submit"]').should('have.text', 'Submit')
  })
})
```

### Приклад 2: Валідація стану елементів

```javascript
describe('Валідація стану', () => {
  it('перевіряє стан інтерактивних елементів', () => {
    cy.visit('/dashboard')
    
    // Перевірка активного стану
    cy.get('.nav-item.active').should('have.class', 'active')
    
    // Перевірка disabled стану
    cy.get('button[disabled]').should('be.disabled')
    
    // Перевірка checked стану
    cy.get('input[type="checkbox"]').should('be.checked')
  })
})
```

### Приклад 3: Складна валідація з обробкою даних

```javascript
describe('Складна валідація', () => {
  it('перевіряє числові значення', () => {
    cy.visit('/products')
    
    // Перевірка ціни товару
    cy.get('.product-price').should(($price) => {
      const price = parseFloat($price.text().replace('$', ''))
      expect(price).to.be.greaterThan(0)
      expect(price).to.be.lessThan(1000)
    })
    
    // Перевірка кількості товарів
    cy.get('.product-count').should(($count) => {
      const count = parseInt($count.text())
      expect(count).to.be.at.least(1)
    })
  })
})
```

## Порівняння підходів

### `should()` vs `expect()`

| Аспект | `should()` | `expect()` |
|--------|-----------|------------|
| **Використання** | Прямо в ланцюжках команд | З `then()` або всередині `should()` |
| **Автоматичне очікування** | Так | Ні (потрібен `then()`) |
| **Читабельність** | Висока | Середня |
| **Складні валідації** | Обмежено | Повна підтримка |
| **Рекомендовано для** | Простих перевірок | Складних обчислень |

### Коли використовувати `should()`

✅ Перевірка тексту, атрибутів, класів  
✅ Перевірка видимості та існування  
✅ Прості числові перевірки  
✅ Стандартні перевірки UI

### Коли використовувати `expect()`

✅ Складна обробка даних перед перевіркою  
✅ Множинні умови для одного значення  
✅ Математичні обчислення  
✅ Порівняння з обчисленими значеннями

## Реальні сценарії застосування

### Сценарій 1: Валідація повідомлень про помилки

```javascript
it('перевіряє повідомлення про помилки', () => {
  cy.visit('/login')
  
  // Спроба входу без даних
  cy.get('button[type="submit"]').click()
  
  // Перевірка повідомлення про помилку
  cy.get('.error-message')
    .should('be.visible')
    .and('include.text', 'Please fill in all fields')
    .and('have.css', 'color', 'rgb(255, 0, 0)')
})
```

### Сценарій 2: Валідація динамічного контенту

```javascript
it('перевіряє динамічний контент', () => {
  cy.visit('/dashboard')
  
  // Клік на кнопку
  cy.get('.load-more').click()
  
  // Перевірка, що кількість елементів збільшилась
  cy.get('.item').should('have.length.at.least', 10)
  
  // Перевірка нового контенту
  cy.get('.item').last().should('be.visible')
})
```

### Сценарій 3: Валідація форми з обробкою даних

```javascript
it('перевіряє розрахунки в формі', () => {
  cy.visit('/calculator')
  
  // Введення значень
  cy.get('#amount').type('100')
  cy.get('#rate').type('5')
  
  // Перевірка розрахованого результату
  cy.get('.result').should(($result) => {
    const result = parseFloat($result.text())
    expect(result).to.be.closeTo(105, 0.01) // 100 + 5%
  })
})
```

## Висновки та рекомендації

### ✅ Рекомендації:

1. **Використовуйте `should()` для більшості валідацій** - це стандартний підхід Cypress
2. **Комбінуйте перевірки з `and()`** - для множинних умов одного елемента
3. **Використовуйте `expect()` для складних обчислень** - коли потрібна обробка даних
4. **Використовуйте автоматичне очікування** - не додавайте явні `wait()` перед `should()`
5. **Групуйте пов'язані перевірки** - для кращої читабельності

### ❌ Чого уникати:

1. **Занадто складних валідацій у `should()`** - використовуйте `expect()` для складних випадків
2. **Дублювання перевірок** - одна перевірка має перевіряти одну річ
3. **Валідацій без контексту** - завжди перевіряйте, що елемент існує перед перевіркою властивостей
4. **Жорстких значень** - використовуйте динамічні значення, коли можливо

### 🎯 Ключові моменти:

- `should()` автоматично чекає на виконання умови - не потрібні явні очікування
- `expect()` дає більше контролю, але потребує `then()` для асинхронності
- Комбінуйте обидва підходи для максимальної гнучкості
- Правильна валідація - основа надійних тестів

---

**Наступний крок**: Перейдіть до [практичних прикладів](./examples/) або [вправ](./exercises/exercises.md)
