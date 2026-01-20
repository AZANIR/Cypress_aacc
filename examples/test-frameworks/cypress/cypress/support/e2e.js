// ***********************************************************
// Цей файл виконується перед кожним тестовим файлом
// ***********************************************************

// Імпорт кастомних команд
import './commands'

// Імпорт для BDD (Cucumber) - умовний імпорт
try {
  require('@badeball/cypress-cucumber-preprocessor/support')
} catch (e) {
  // Cucumber preprocessor не доступний, пропускаємо
  console.warn('Cucumber preprocessor support не завантажено:', e.message)
}

// Імпорт step definitions для BDD тестів (використовуємо динамічний імпорт)
// Step definitions будуть автоматично знайдені Cucumber preprocessor
// за налаштуваннями в cypress.config.js

// Глобальні налаштування для обробки помилок
// Обробка cross-origin помилок від зовнішніх скриптів (наприклад, від demoqa.com)
Cypress.on('uncaught:exception', (err, runnable) => {
  // Ігноруємо cross-origin помилки, які часто виникають на зовнішніх сайтах
  if (err.message.includes('Script error') || err.message.includes('cross origin')) {
    return false
  }
  // Для інших помилок - дозволяємо тесту падати
  return true
})
