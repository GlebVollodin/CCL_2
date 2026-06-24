# 📓 DevDiary

> ⚠️ **Important:** This file must be written entirely in your own words.
> AI-generated or AI-rephrased content (ChatGPT, Grammarly AI, Copilot, etc.) is **not allowed** and will result in **0 points** for this section. No exceptions.

---

## ✅ Part 1: Daily Dev Diary

> Write one entry for each working day of the CCL. Short entries are fine — just make them clear and personal.

---

## Day Nr. 1 – [15.06.2026]
✅ **What I worked on today:**
  - [x] I have created my design draft in Figma.
  - [X] Eleborate my project overview 
  - I spent most of my time describing the documentation, endpoints, and the project's main features
  - [X] DB scetch structure in OneNote with relitashinships
  - A lot of time was also spent creating four entities, while ensuring proper third-level normalization
  - [X] Create shema.sql initialite file of my feature DB

❌ **Biggest mistake/blocker:**
- Main blocker was corretly dividing correct type of values for each property in table.
- And design draft of Figma. I always run into problems with the design of my project, especially in the early stages. When I have an idea and a bunch of thoughts about the design-but not the finer details (toolkits, the perspective of elements on the layout) it’s hard to pick just one thing that I really passed.
---

## Day Nr. 2 – [16.06.2026]
✅ **What I worked on today:**
- [x] I made a few minor adjustments to some properties in the table schema.
- [X] Connected personal phpAdmin DB to Webstorme and inizialize entities in four tables.
- [X] I created a user module and a controller for it. With endoints (getAllUsers(get), getUserById(get), createUser(post), updateUser(patch), SoftDelete(patch), deleteUser(delete))
- [X] Create global class AppError (based on Error) to centralize all errors and standartized(statusCode, message)
- And ErrorHandler in app.js to catch each error especialy 'Internal Error'
- [X] RBAC was also added earlier (admin, user)

💡 **Biggest learning:**
- In some cases, excessive normalization of tables can actually hinder and complicate the reading of the database and subsequent interaction with it.

📌 **Notes for tomorrow:**
TODOs:
2) Make backup of main branch und separete for next feature separete branch
2) Need to complete and define predicted erros from DB, validation like: (request should take positive integer).
- authController (login, register)
---

## Day Nr. 3 – [17.06.2026]
✅ **What I worked on today:**
- [X] Saved my last work by backup main branch "backup/nain-timestamp"
- [x] Create authController(login, register).
- [X] Add new Error clasees ValidationError (which return 400), InvalidCredentials(401), InvalidPermision(403 forbidden)
- [X] create auth middleware auth
- [X] Update RBAC (admin) in middleware

💡 **Biggest learning:**
- In some cases, excessive normalization of tables can actually hinder and complicate the reading of the database and subsequent interaction with it.

📌 **Notes for tomorrow:**

TODOs:
1) Alter new names of properties for methods, coffee tables
   type => brewing_type, name => method_name, name => beans_name
---

## Day Nr. 4 – [18.06.2026]
✅ **What I worked on today:**
- [x] worked on models and controllers for the `coffee` and `methods` entities. 
- [X] I worked out the logic for displaying default (system) methods alongside user-defined methods.

💡 **Biggest learning:**
- I understood the nuances of how logical operators work in SQL queries. I found a bug that caused the database to return nothing because I used AND instead of OR in the WHERE clause: created_by_user_id = ? OR is_default = TRUE 

## Day Nr. 5 – [19.06.2026]
✅ **What I worked on today:**
- [X] I designed the brew_log table.
- [X] I changed the data type for grind_size from a fixed ENUM to VARCHAR(50) to allow users to enter custom values (for example, "22 clicks on Comandante").
- [X] Fineshed and give snick Pic of my Visual Prototype
💡 **Biggest learning:**
- I understood the nuances of how logical operators work in SQL queries. I found a bug that caused the database to return nothing because I used AND instead of OR in the WHERE clause: created_by_user_id = ? OR is_default = TRUE

## Day Nr. 6 – [20.06.2026]
✅ **What I worked on today:**
- [X] I worked on data integrity at the database level.
- [X] I changed the data type for grind_size from a fixed ENUM to VARCHAR(50) to allow users to enter custom values (for example, "22 clicks on Comandante").
- [X] Implemented recive feedback from Designer tutor

💡 **Biggest learning:**
- I understood the nuances of how logical operators work in SQL queries. I found a bug that caused the database to return nothing because I used AND instead of OR in the WHERE clause: created_by_user_id = ? OR is_default = TRUE


## Day Nr. 7 – [21.06.2026]

Check validation TODOs:
1) Temperature should be number (condition number > 110 => 'Do you want make coffee or magma bevergi?)
2) Watter grams shoud be positive number (condition number > 0 )
3) Test rating shoud be number (condition from -5 to 5, cant be less or gross)

 **What I worked on today:**
- [X] I added an algorithm to calculate the brew_ratio, which automatically divides the water by the coffee and stores the result as "1:15"
- [X] Implement more strong validation on the brew_log controller
- [X] Deicede to change dataType for teste_rating. DECIMAL(2,1) CHECK (taste_rating >= -5.0 AND taste_rating <= 5.0)
💡 **Biggest learning:**
- In some cases, excessive normalization of tables can actually hinder and complicate the reading of the database and subsequent interaction with it.

📌 **Notes for tomorrow:**
TODOs:
1) Recognize which hooks I shoud use in my front part;
2) Define tailwind css params (config, main styles);
- DaisyUI
  - shadcn/ui
3) Налаштування API-клієнта (Найважливіший крок)
4) Add fetch API file scr/service/api.js;
4) General structure /pages, /components, /services, /context
---

## Day Nr. 8 – [22.06.2026]

Check validation TODOs:

**What I worked on today:**
- [X] 

💡 **Biggest learning:**
Using context in react tree, for inizialazing error toasts. To avoid repetitional inzializing error hadlers in each component where uses fetch Req. 
Just makes one global error handler component (toast) in project and then just use them via useContext() in follow child compopnents in tree.


📌 **Notes for tomorrow:**


### pages:
1. Авторизація та Користувач

   /login та /register: Тут нам знадобляться класичні форми.

        Компоненти: Form, Input, Label, Button.

   /profile: Сторінка для управління даними (ім'я, email, завантаження аватара).

        Компоненти: Avatar, Card (для оформлення блоку профілю), AlertDialog (для безпечного видалення акаунту softDeleteUser).

☕ 2. Головний Контент (Discovery)

    / (Home page): Твоя головна вітрина. Можливо, тут буде стрічка останніх записів або список методів заварювання.

    /method/:id: Детальна сторінка конкретного методу (наприклад, V60). Тут буде багато тексту, інструкції "The Ritual" та параметри.

        Компоненти: Card, Badge (для тегів, наприклад, "Pour Over", "Immersion"), Separator (щоб гарно відділяти блоки тексту).

📝 3. Кавовий Щоденник (Core Feature)

    /add-brew-log: Найважливіша форма застосунку.

        Компоненти: Крім базових інпутів, знадобиться Select (випадаючий список для вибору методу/зерна) та, можливо, Textarea для нотаток про смак.

    /brew-log/:id: Детальний перегляд одного збереженого запису (з усіма пропорціями, оцінками та коментарями).

---

## Day Nr. 8 – [24.06.2026]

### TODOs:
- Tost Error validation

**What I worked on today:**
- [X] 
📌 **Notes for tomorrow:**

---

## Additional links

https://ecampus.ustp.at/pluginfile.php/1324799/mod_resource/content/3/CCL2_Information_and_Scope_2026.pdf

> 🗓️ Add or remove day entries as needed to match the actual number of working days in your CCL.

---

## 🧠 Part 2: Final Personal Reflection

> Answer each question below in your own words. There is no minimum length, but your answers should be genuine and specific to your experience. Reflecting should go deep into your personal learning journey, not just surface-level observations. Be honest about both successes and struggles. This is the most important part of your CCL.

---

### 🌟 What worked well for you during the CCL?



---

### 🧩 What were your biggest challenges or struggles?



---

### 🔍 What did you manage to understand better during these two weeks?



---

### 🕳️ What do you still struggle with?



---

### 🚀 Looking back to the start of the semester: Did you think you'd be able to build the app you delivered? Why or why not?

