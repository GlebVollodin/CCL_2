# 📓 DevDiary

# An important note regarding the use of AI in my journal.

AI is used exclusively for translation and structural corrections, but primarily as a translator.
*** Translated with www.DeepL.com/Translator (free version) ***
---

## ✅ Part 1: Daily Dev Diary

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

✅ **Check validation TODOs**:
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
**What I worked on today:**

💡 **Biggest learning:**
Using context in react tree, for inizialazing error toasts. To avoid repetitional inzializing error hadlers in each component where uses fetch Req. 
Just makes one global error handler component (toast) in project and then just use them via useContext() in follow child compopnents in tree.


📌 **Notes for tomorrow:**

### pages:
1. user auntotifacation

   /login та /register: 

        components: Form, Input, Label, Button.

   /profile: page where u can edit personal data(user name, email, nickname, avatar)
        components: Avatar, Card (profile card), AlertDialog (to safe delete account `softDeleteUser`).

2. Main content (Discovery)

    / (Home page): main dashboard page. May feed and method lists of brewing, brew logs.

    /method/:id: Detailed specific method page (V60 for example). The main overload text "The Ritual" and parametrs.

        components: param Card, Separator.

3. Dairy brew log (Core Feature)

    /add-brew-log

        components: basic inputs, needs Select (dropdown to choose methods/beans), Textarea for taste notion.

    /brew-log/:id: Detailed brew log page (temperature, grind size, method name, test reating, origin).

---

## Day Nr. 9 – [25.06.2026]

### TODOs:
- Chnage bg colors for all forms
-
      if (formData.testing_notes?.length > 500) {
          errors.testing_notes = "Must be less 500 characters.";
      }
-         <div className="w-full max-w-6xl mx-auto p-4 md:p-8 space-y-16">

- Ask AI to check For ARIA creteria tegs and in genereal Assebility (esspecialy Labels and keyboard nav, links detected)

**What I worked on today:**
- [X] 
📌 **Notes for tomorrow:**

---

## Day Nr. 10 - [27.06.2026]

### TODOs:

1) Database Refactoring. Succesfully split the `methods` table into `methods` and `methods_description` to 2NF (normalization).
2) APi layout. Config `Left Join` queries to retrieve unified data (methods + recipes) in a single req.
3) Controller implementation. Created CRUD for new description (`add`, `getAll`, `getById`)

---

## Day Nr. 11 - [28.06.2026]

### TODOs:

1) Routing conflict fix. Resolved the `404 not found` isue.

**Biggest mistake/blocker:**
Faced with routes conflict in /routes/methods.js. Express confuce methods/:id with methods/description/:id.
Since Express handle routres step by step from top. Dynamical route like /:id "swallowed" word descriptin as id.

**Solution:**
Just put spesific routes in top.

---

## Day Nr. 12 - [29.06.2026]

### TODOs:

1) JSON validation. Fixed `invalid Json text` errors from mySql.
2) Registretion bug. Fixed user role `NULL` assigment.
3) Component Architecture. Abstracted the ritual timeline logic a rausable `RitualStep` component.
- benefits: reduced code duplication and imporved readability.
4) Data loading fix.
- Layout fix. Fixed full-width background color issue. Max-width container restricted background colors from spaning the full vviewport width.
- json parsing. Fixed issue where array indieces were returning characters instead of items. Backend was sending json as a string.

## Day Nr. 13 - [30.06.2026]

### TODOs:

1) SPA screen reader Silence. Adderesed silent route translitions for screen readers.
- react Swaps components too fast for the accebility tree to catch up.
- Tested program focus managment (use useRef on h1 with setTimer)
2) WCAG audit.
- Non text content. Add alt atruibutes to images and aria labaels/ sr-only spancs to icon only buttons (like trash can)
- use color. Ensure form errors use text messages or icons not just red borders.
- Bypass blocks. add a visually hidden "Skip to main content" link to the top of the layout.

## Day Nr. 14 - [01.07.2026]

### TODOs:

1) WCAG audit. 
Todays focus shifted from pure feature developnt to a deep dive into accessibility. I conducted a rigorous WCAG compliance audit of the fronted.
React UI dev quickly turned into a battle against how SPAs fundamentally conflict with native browser accesibilty tools.
I abbendend per page focus trick and built a centralized route announcer component at the root of the app. it uses an invisible aria-live polite region.
Global Shortcuts. First skip menu iplemented. For the shortuct i lerned that single character shortcuts violate WCAG because they
interfece with screen reader nav modes. I shifted to using Alt modifiers. TO prevent the browser from opening the print menu. I created a custom useGlobalShortcuts hook tied to the window event listener.
By capturing the keystroke and immedeiately firing event.preventDefault().

---

Your final submission is due July 3rd at 23:59. It must include:
• Complete source code (zip + GitLab repository link with final commit)
• Project documentation: concept, architecture, user interaction considerations, hosting
setup, code documentation.
• Hosted and working app on Campus Cloud (fhstp.cc).
• Accessibility Statement in your GitLab documentation.
• WCAG-EM Report PDF uploaded to eCampus.
Warning: Whatever state your app is in on July 3rd is what gets graded. Be careful with last-
minute changes.

---

## Day Nr. 10 - [26.06.2026]
## 🧠 Part 2: Final Personal Reflection

> Answer each question below in your own words. There is no minimum length, but your answers should be genuine and specific to your experience. Reflecting should go deep into your personal learning journey, not just surface-level observations. Be honest about both successes and struggles. This is the most important part of your CCL.

---

### 🌟 What worked well for you during the CCL?

My Overall, my attitude and consideration.
Documantation stuff (preparing overReview, entiries, )
And Im starting going out. Many wishes and strugles to implement what exatly you want.

---

### 🧩 What were your biggest challenges or struggles?

For me personaly with absract predicting. I mean predicting a feature arhitecture of my web app in creating tables and theriirs reletations between, to predict how it would be work
And for that reason during the deloping redesign data types for some columns.
Prioritizing features. Means i havent finished my part of planned task (for example method page in frontend) but i start focusing on out scope features like Toasts, since I was inspired and starting think about feature possobilietis of project
Playing with styling to correct adjast elements in loyaout to represent own Figma draft.
And with explonation. 

I would work with that better with explonation in eglish.
---

### 🔍 What did you manage to understand better during these two weeks?

How works with react, since in SSC and FwOC project I was focused mostly in backed i didnt really touched with frontend, but starting my own project CCL project i have started familurar with Hooks and rendering cocept, not fully sure. 
Also I didnt think about it before but notice I can staying on work flow more then 4 hours without food, because in one day I spend 10 hours working with my project

---

### 🕳️ What do you still struggle with?

Be honestly I dont care about about tech stuff, since eassy to read or ask AI to elaborating and with practicing to just. 
Explonation. And thinking people can devour me, thats interept me to focusing on the pitch and during just defoult conversation where i try to explain my idea

---

### 🚀 Looking back to the start of the semester: Did you think you'd be able to build the app you delivered? Why or why not?

Be honestly no, since i have started from second semester, and then i should close my first needs and understand can i stay in my foots
and i still have strugles with basic needs in general but anyway... I thnink i complite only 60% of my expectetions, since I had some programming experience prior to that.
I graduated from college in Ukraine with an associate’s degree and worked as a manual tester for about a year at a Ukrainian company. But I hadn’t actually done any coding for almost a year and a half.
So, since I had little actual coding experience, my skills were limited to HTML/CSS, a basic understanding of Python and JS + TS, and some use of React and Django—let alone building a complete web application architecture from scratch. I still have some difficulty abstractly grasping the full concept and anticipating
even basic validation issues and potential design problems in database entities and their relationships.
But if I rethink those 60% of expectations and, as I mentioned above, my experience, then overall this can be seen as a decent result—that in a short period of time I was able to build a similar application (albeit with a primitive architecture).
And as Michael pointed out, I really lack the ability to explain things clearly, since I sometimes find it difficult to describe even my own thoughts—not just in English, but even in my native language. I hope to work on improving this a bit over the summer.


# An important note regarding the use of AI in my journal. 

AI is used exclusively for translation and structural corrections, but primarily as a translator.
*** Translated with www.DeepL.com/Translator (free version) ***