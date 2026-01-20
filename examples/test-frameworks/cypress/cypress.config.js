const { defineConfig } = require('cypress')
const createBundler = require('@bahmutov/cypress-esbuild-preprocessor')
const { addCucumberPreprocessorPlugin } = require('@badeball/cypress-cucumber-preprocessor')
const { createEsbuildPlugin } = require('@badeball/cypress-cucumber-preprocessor/esbuild')

module.exports = defineConfig({
  e2e: {
    // Базовий URL для тестів
    baseUrl: 'https://demoqa.com',
    
    // Налаштування для Cucumber (BDD) — залишено як приклад, але без feature-файлів
    async setupNodeEvents(on, config) {
      const cucumberConfig = await addCucumberPreprocessorPlugin(on, config)

      on(
        'file:preprocessor',
        createBundler({
          plugins: [createEsbuildPlugin(cucumberConfig)],
        })
      )

      return cucumberConfig
    },

    // Шлях до тестових файлів (тільки .cy.js)
    specPattern: [
      'cypress/e2e/**/*.cy.js'
    ],
    
    // Налаштування таймаутів
    defaultCommandTimeout: 10000,
    requestTimeout: 10000,
    responseTimeout: 10000,
    
    // Відео та скріншоти
    video: true,
    screenshotOnRunFailure: true,
    
    // Відключення viewport для деяких тестів
    viewportWidth: 1280,
    viewportHeight: 720
  },
})
