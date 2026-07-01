# WCAG check-list (A level)

---
### Tools:
https://www.w3.org/WAI/eval/report-tool/evaluation/audit-sample
Color contrast cheker
LightHouse
---
### TODOs:
- [ ] 1.1.1 Non-text Content (A)
- [ ] 1.4.1 Use of Color (A)
- [ ] 2.1.1 Keyboard (A)
- [ ] 2.1.2 No Keyboard Trap (A)
- [ ] 2.1.4 Character Key Shortcuts (A)
- [ ] 2.4.1 Bypass Blocks (A)
- [ ] 2.4.2 Page Titled (A)
- [ ] 2.4.3 Focus Order (A)
- [ ] 2.4.4 Link Purpose (In Context) (A)
- [ ] 3.1.1 Language of Page (A)
- [ ] 3.2.1 On Focus (A)
- [ ] 3.3.2 Labels or Instructions (A)
- [ ] 3.3.7 Redundant Entry (A)
- [ ] 4.1.2 Name, Role, Value (A)

---

### 1.1 Text Alternatives
#### 1.1.1 Non-text Content (A)  
* “All non-text content that is presented to the user has a text alternative…”

### 1.4 Distinguishable
#### 1.4.1 Use of Color (A)
* “Color is not used as the only visual means…”

### 2.1.1 Keyboard (A)  
* “All functionality… operable through a keyboard interface…”

### 2.1.2 No Keyboard Trap (A)  
* “If keyboard focus can be moved… focus can be moved away…”

### 2.1.4 Character Key Shortcuts (A)  
* “If a keyboard shortcut is implemented… then at least one… is true.”

### 2.4.1 Bypass Blocks (A)  
* “A mechanism is available to bypass blocks of content…”

### 2.4.2 Page Titled (A)  
* “Web pages have titles that describe topic or purpose.”

### 2.4.3 Focus Order (A)  
* “Focusable components receive focus in an order that preserves meaning…”

### 2.4.4 Link Purpose (In Context) (A)  
* “The purpose of each link can be determined…”

### 3.1 Readable
#### 3.1.1 Language of Page (A)  
* “The default human language… can be programmatically determined.”

### 3.2.1 On Focus (A)  
* “When any user interface component receives focus, it does not initiate a change…”

### 3.3.2 Labels or Instructions (A)  
* “Labels or instructions are provided when content requires user input.”

### 3.3.7 Redundant Entry (A)  
* “Information previously entered… is either…”

### 4.1.2 Name, Role, Value (A)  
* “For all user interface components… the name and role can be programmatically determined…”

---
Серед перелічених вами критеріїв доступності (WCAG), вимоги до **коректних тегів та семантичної структури в DOM** є основою для виконання більшості з них.

Їх можна розділити на три категорії: ті, що **прямо вимагають конкретних тегів/атрибутів**, ті, що **базуються на семантиці тегів**, та ті, що **критично залежать від вибору тегів** для нативної роботи.

---

### 1. Критерії, які прямо та суворо вимагають конкретних тегів або атрибутів в DOM

-[X] 2.4.2 Page Titled (A)**
* **Вимога в DOM:** Обов'язкова наявність тегу `<title>` всередині елемента `<head>`. Без цього тегу сторінка взагалі не пройде автоматичну перевірку на доступність.


-[X] 3.1.1 Language of Page (A)**
* **Вимога в DOM:** Вимагає обов'язкової наявності атрибута `lang` у найголовнішому тегу `<html>` (наприклад, `<html lang="uk">`). Це необхідно, щоб скрінрідери правильно підтягували голосові движки для озвучування контенту.

-[X] 3.3.2 Labels or Instructions (A)**
* **Вимога в DOM:** Вимагає наявності міток для полів вводу. Найбільш коректний спосіб реалізації в DOM — використання тегу `<label>` з атрибутом `for`, який чітко зв'язаний з `id` відповідного тегу `<input>`, `<textarea>` або `<select>`.

-[ ] 4.1.2 Name, Role, Value (A)**
* **Вимога в DOM:** Це **головний "DOM-критерій"** в усьому списку. Він вимагає, щоб допоміжні технології (скрінрідери) могли чітко визначити назву (Name), роль (Role) та стан/значення (Value) будь-якого елемента. Найкращий і найпростіший спосіб його виконати — використовувати **правильні семантичні HTML-теги** (наприклад, `<button>` замість `<div>`, `<select>` замість кастомного списку зі спанів тощо). Якщо тег обрано неправильно, доводиться вручну прописувати ARIA-атрибути (`role="..."`, `aria-checked` тощо).



---

### 2. Критерії, виконання яких безпосередньо базується на правильних тегах

* **1.1.1 Non-text Content (A)**
* **Вимога в DOM:** Контент, який не є текстом, повинен мати текстову альтернативу. Для тегу `<img>` це обов'язкова наявність атрибута `alt`. Для складніших об'єктів (наприклад, іконок у форматі `<svg>`) потрібні правильні вкладені теги `<title>` або атрибути `aria-label`.


* **2.4.1 Bypass Blocks (A)**
* **Вимога в DOM:** Користувач повинен мати змогу пропускати блоки, які повторюються (наприклад, шапку сайту чи меню). Сучасний і стандартний спосіб реалізації цього в DOM — використання **HTML5 Landmark-тегів**: `<header>`, `<nav>`, `<main>`, `<footer>`, `<aside>`. Скрінрідери дозволяють користувачам миттєво переміщатися між цими тегами.


* **2.4.4 Link Purpose (In Context) (A)**
* **Вимога в DOM:** Стосується виключно посилань — тобто тегу `<a>`. Цей тег повинен містити в DOM чіткий текст (або альтернативний текст всередині себе), який пояснює, куди веде посилання, навіть якщо його вирвати з контексту сторінки.



---

### 3. Критерії, які функціонально залежать від вибору тегів (Нативна доступність)

Ці критерії перевіряють поведінку сайту, але якщо в DOM використано неправильні теги, реалізувати їх стає архіскладно:

* **2.1.1 Keyboard (A)** та **2.4.3 Focus Order (A)**
* **Вимога в DOM:** Весь функціонал має бути доступним з клавіатури, а фокус повинен рухатися логічно. Браузери автоматично додають у чергу фокусування клавіатури (Tab) лише певні **нативні інтерактивні теги**: `<a>`, `<button>`, `<input>`, `<textarea>`, `<select>`.
* *Чому це важливо для DOM:* Якщо зробити кнопку через тег `<div>` або `<span>`, вона не буде фокусуватися з клавіатури за замовчуванням і не реагуватиме на клавішу *Enter/Space*. Це автоматично завалить обидва критерії, якщо розробник не додасть у DOM атрибут `tabindex="0"` та купу JavaScript-коду для обробки клавіш.



---

### Резюме:

Якщо ваша мета — закрити критерії, пов'язані з коректністю DOM, фокусуйтеся насамперед на **4.1.2 (Name, Role, Value)**, **3.3.2 (Labels)**, **2.4.2 (Page Titled)** та **3.1.1 (Language)**. Використання валідного, семантичного HTML (теги за призначенням) автоматично закриває близько 70% вимог цих критеріїв.