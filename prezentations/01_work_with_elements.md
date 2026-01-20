Методи валідації у Cypress (should and expect)
Валідація в Cypress в основному відбувається за допомогою команди should(). Ця команда дозволяє перевіряти різні умови для елементів та визначати, чи задовольняє вміст чи стан елемента вказані критерії.

Основні можливості валідації у Cypress:

1. Перевірка вмісту тексту:


cy.get('.message').should('include.text', 'Welcome');
cy.get('.user-name').should('have.text', 'John Doe');

2. Перевірка атрибутів:



cy.get('#username-input').should('have.attr', 'placeholder', 'Enter your username');
cy.get('.link').should('have.attr', 'href', '/dashboard');

3. Перевірка стилів:



cy.get('.error-message').should('have.css', 'color', 'rgb(255, 0, 0)');

4. Перевірка класів:



cy.get('.button').should('have.class', 'active');
cy.get('.element').should('not.have.class', 'hidden');

5. Перевірка видимості:



cy.get('.element').should('be.visible');
cy.get('.hidden-element').should('not.be.visible');

6. Перевірка наявності елементів:



cy.get('.menu-item').should('exist');
cy.get('.non-existent-element').should('not.exist');

7. Перевірка кількості елементів:



cy.get('ul li').should('have.length', 5);

8. Комбінація умов (використання and):



cy.get('.message')
  .should('include.text', 'Welcome')
  .and('have.css', 'color', 'rgb(0, 128, 0)');

9. Використання функцій:



cy.get('.counter').should(($counter) => {
  const count = parseInt($counter.text());
  expect(count).to.be.greaterThan(0);
});

Ці команди можна комбінувати та використовувати для різноманітних валідацій, що дозволяє написати стійкі та ефективні тести. При використанні автоматичного очікування Cypress забезпечить стійкість валідації навіть у випадку затримок у завантаженні елементів чи зміні їх стану.

У Cypress є можливість використовувати стандартні функції expect з бібліотеки Chai для власних валідацій у тестах. Зазвичай це використовується для складних або кастомних умов.

Приклад використання expect в Cypress:


cy.get('.user-age').invoke('text').then((text) => {
  expect(parseInt(text)).to.be.greaterThan(18);
});

cy.get('.product-price').invoke('text').then((text) => {
  const price = parseFloat(text.replace('$', ''));
  expect(price).to.be.closeTo(19.99, 0.01); // Перевірка, що ціна близька до $19.99
});

У цьому прикладі ми використовуємо invoke('text'), щоб отримати текст елемента, а потім використовуємо expect для валідації різних умов, таких як те, що вік користувача є числом та більшим за 18, або що ціна товару близька до певної суми.

Використання should та expect разом:
Іноді комбінація should та expect може бути корисною для структурованого та зрозумілого коду валідації:



cy.get('.user-name').should(($name) => {
  expect($name.text()).to.equal('John Doe');
});

cy.get('.product-quantity').should(($quantity) => {
  const quantity = parseInt($quantity.text());
  expect(quantity).to.be.at.least(1);
});

У цьому прикладі ми використовуємо should для валідації, що елементи мають потрібний вміст, а потім використовуємо expect для більш детальної перевірки числових значень.
