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
- 1) Make backup of main branch und separete for next feature separete branch
- 2) Need to complete and define predicted erros from DB, validation like: (request should take positive integer).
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
- 1) Make backup of main branch und separete for next feature separete branch
- 2) Need to complete and define predicted erros from DB, validation like: (request should take positive integer).
- authController (login, register)
---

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

