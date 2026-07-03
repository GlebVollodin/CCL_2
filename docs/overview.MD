# Project Documentation: Personal Brew Log & Coffee Guide

## 1. Project Overview
[cite_start]**Theme:** Connected World [cite: 13]

The "Personal Brew Log & Coffee Guide" is a web application designed to bring
everyday coffee drinkers closer to the culture of specialty coffee.
By transitioning from an unconscious caffeine habit to a mindful brewing ritual,
users can explore various alternative brewing methods (e.g., V60, Aeropress, Chemex)
and track their personal experiences. The project connects the global origin of coffee beans
with the personal, daily ritual of the user.

## 2. Minimum Viable Product (MVP)
[cite_start]The MVP is a dynamic, multi-screen application [cite: 9] where a single user can register,
log in, and manage their personal coffee journey.
Core features include:
* **Interactive Guide:** Viewing default, pre-configured brewing methods and coffee beans.
* **Personal Dashboard:** A space to log daily brewing sessions, specifying exact parameters (dose, yield, temperature) and rating the taste.
* **Custom Entities:** The ability for users to create and save their own unique coffee beans or custom brewing methods if they explore beyond the defaults.

---

## 3. Tech Stack

### Frontend
* [cite_start]**Core:** React [cite: 9]
* **Build Tool:** Vite
* **Styling:** Tailwind CSS

### Backend & Database
* [cite_start]**Runtime & Framework:** Node.js with Express.js
* [cite_start]**Auth:** JWT 
* [cite_start]**Database:** MySQL (Relational DB)
* [cite_start]**Config** dotenv
* [cite_start]**Hosting** Campus Claud, phpMyAdmin
* [cite_start]**Other** cors, cookies, file-uploader
## Tech Stack

| Layer       | Technology                             |
| ----------- | -------------------------------------- |
| Runtime     | Node.js                                |
| Framework   | Express 5                              |
| Database    | MySQL (university hosting, phpMyAdmin) |
| Auth        | JWT (`jsonwebtoken`) + `bcryptjs`      |
| WebSocket   | `ws`                                   |
| File Upload | `express-fileupload`                   |
| Config      | `dotenv`                               |
| Other       | `cors`, `cookie-parser`, `mysql2`      |

---

## 4. Database Schema & Entities

### `Users`
Stores user credentials and roles.
* `id` (INT) - Primary Key, Auto Increment, Not Null
* `name` (VARCHAR 50) - Not Null
* `nickname` (VARCHAR 30) - Null
* `password` (VARCHAR 255) - Hashed, Not Null
* `role` (ENUM: 'user', 'admin') - Default 'user'
* `avatar` (VARCHAR) - URL to image, Null
* `status` (ENUM: 'active', 'deleted') - Default 'active', Not Null

### `Brew_Logs`
Records of individual brewing sessions.
* `id` (INT) - Primary Key, Auto Increment, Not Null
* `title` (VARCHAR 50) - Not Null
* `temperature` (DECIMAL) - Water temperature, Not Null
* `grind_size` (ENUM: 'fine', 'medium', 'coarse') - Not Null
* `dose` (DECIMAL) - Grams of coffee in, Not Null
* `water_grams` (DECIMAL) - Grams of water out, Not Null
* `roast` (VARCHAR) - Null
* `taste_rating` (INT) - Scale -5 to 5, Default 0, Not Null
* `img` (VARCHAR) - Null
* `created_by_user_id` (INT) - Foreign Key -> `Users.id`
* `method_id` (INT) - Foreign Key -> `Methods.id`
* `coffee_id` (INT) - Foreign Key -> `Coffees.id`

### `Coffees`
Catalog of coffee beans (both default and user-generated).
* `id` (INT) - Primary Key, Auto Increment, Not Null
* `beans_name` (VARCHAR 50) - Not Null
* `origin` (VARCHAR) - Null
* `altitude` (VARCHAR) - Growing height, Null
* `roast` (ENUM: 'light', 'medium', 'dark') - Not Null
* `characteristics` (VARCHAR) - Tasting notes, Null
* `is_default` (BOOLEAN) - True for system defaults, False for user-created, Default False
*  `description` (TEXT) -наприклад, "V60 — це класичний японський метод пуроверу, який дає дуже чисту та яскраву чашку..." 
* `img` (VARCHAR) - Null
* `created_by_user_id` (INT) - Foreign Key -> `Users.id` (Null for defaults)

### `Methods`
Catalog of brewing devices and standard recipes.
* `id` (INT) - Primary Key, Auto Increment, Not Null
* `name` (VARCHAR 50) - e.g., "Hario V60", Not Null
* `type` (VARCHAR) - e.g., "filter", "espresso", Not Null
* `description` (TEXT) -наприклад, "V60 — це класичний японський метод пуроверу, який дає дуже чисту та яскраву чашку..."
* `is_default` (BOOLEAN) - True for system defaults, False for user-created, Default False
* `created_by_user_id` (INT) - Foreign Key -> `Users.id` (Null for defaults)

### `Methods description`
* `id` Primary Key, Auto Increment, Not Null,
* `created_by_user_id` (INT) - Foreign Key -> `Users.id` (Null for defaults),
* `method_id` (INT) -  foreign key -> `methods_id` on delete set null,
* `temperature` (DECIMAL) - Standard temp, Null
* `grind_size` (ENUM) - Standard grind, Null
* `dose` (DECIMAL) - Standard dose, Null
* `water_grams` (DECIMAL) - Standard water amount, Null
* `brew_ratio` (VARCHAR) DEFAULT NULL,
* `params_description` (JSON),
* `step_descr` (JSON) - ["Gently pour 40g of water to saturate all grounds. Stir lightly to ensure no dry pockets. This releases
  trapped CO2, allowing for a more even extraction. Wait 45 seconds."]
* `image` (varchar),
);


---

## 5. Entity Relationships
The relational database utilizes one-to-many (1:N) relationships to maintain data integrity:
* **User -> Brew_Logs (1:N):** One user can create multiple brew logs.
* **User -> Coffees (1:N):** One user can create multiple custom coffee profiles.
* **User -> Methods (1:N):** One user can create multiple custom brewing methods.
* **Coffee -> Brew_Logs (1:N):** One coffee bean profile can be used across multiple brew logs.
* **Method -> Brew_Logs (1:N):** One brewing method can be used across multiple brew logs.
* **Method description -> Method (1:N):** One description method can be used one method.

---

## [cite_start]6. CRUD Operations
The application fully implements Create, Read, Update, and Delete operations:

* **Create:** * Users can register a new account.
    * Register new user, password hashed with bcryptjs (only admin has accees to create another admin user) (user & admin)
    * Logins and Returns signed JWT token (user & admin)                       |
* **Create:** * Users can add new coffee data.
    * Users can create a new entry in their `Brew_Logs` (user & admin).
    * Users can add a custom `Coffee` or `Method` to the database (user & admin).
* **Read:**
    * Fetching the list of available `Methods` and `Coffees` (where `is_default = true` OR `created_by_user_id = current_user.id`) (user & admin).
    * Viewing a detailed history of personal `Brew_Logs` (user & admin).
    * View all registred users (admin)
    * View all created Methods and Coffees (admin);
* **Update:**
    * Editing an existing `Brew_Log` (e.g., correcting the dose or updating the taste rating) (user & admin).
    * Updating user profile information (user & admin).
* **Delete:**
    * Removing a specific `Brew_Log` from the history (user & admin).
    * (Soft delete) User can delete it self but not forever (user & admin).
    * Deleting a custom `Coffee` or `Method` created by the user. (user can delete mehods and Coffee with is_default=true) (user & admin)

## Auth & Security
- Passwords are hashed with **bcryptjs** before storage — never stored in plain text
- On login, the server issues a **JWT** signed with a secret from `.env`
- Every protected route runs the JWT through an **auth middleware** that validates the token from the `Authorization: Bearer <token>` header
- A separate **role middleware** checks `user.role === 'admin'` for admin-only routes
- All DB queries use **parameterized statements** via `mysql2` — no raw string interpolation, no SQL injection possible
- All secrets (DB credentials, JWT secret) live in **`.env`** — nothing hardcoded in source

## 7. How it Covers the CCL2 Requirements

### Mandatory Technical Criteria

| Requirement | How it's covered |
| :--- | :--- |
| **Frontend built using React** | [cite_start]The client interface is built as a Single Page Application using React (bootstrapped with Vite) and styled with Tailwind CSS[cite: 9, 23]. |
| **Backend using Node.js with Express** | [cite_start]The server is built with Express.js, exposing dynamic RESTful endpoints for all client-server interactions[cite: 10, 25, 26]. |
| **Connected to a MySQL database** | [cite_start]Data is persistently stored in a relational MySQL database (as used in Server-Side Coding)[cite: 10, 28]. |
| **Custom data structure** | [cite_start]Designed a normalized ERD with 4 specific tables (`Users`, `Brew_Logs`, `Coffees`, `Methods`) handling 1:N relationships[cite: 30]. |
| **Full CRUD functionality** | [cite_start]Users can Create (register, add logs), Read (view guides and history), Update (edit logs), and Delete (remove history/custom beans)[cite: 10]. |
| **Dynamic, multi-user web application** | Implemented JWT authentication and Role-Based Access Control (RBAC). [cite_start]Users have isolated data environments based on their `id`[cite: 9]. |
| **Theme: Connected World** | [cite_start]The application conceptually connects the global origin of coffee (terroir, bean processing) with the user's localized, daily brewing ritual[cite: 12, 13]. |

### Accessibility & Submission Criteria

| Requirement | How it's covered                                                                                                                                             |
| :--- |:-------------------------------------------------------------------------------------------------------------------------------------------------------------|
| **WCAG Level A compliance** | [cite_start]The UI is designed with high contrast, semantic HTML, and clear interaction flows to meet mandatory Level A guidelines[cite: 11, 19, 36].        |
| **Accessibility Statement** | [cite_start]A dedicated Accessibility Statement describing how the project addresses POUR principles is included in the GitLab documentation[cite: 40, 41].  |
| **WCAG-EM Report Tool** | [cite_start]The project was inspected using the official W3C tool, and the resulting PDF report is uploaded to the repository and eCampus[cite: 39, 42, 43]. |
| **Version Control (GitLab)** | [cite_start]Source code is hosted on the university GitLab instance with branching and meaningful commit messages (e.g., `feat:`, `fix:`)[cite: 32, 35].     |
| **Hosted on Campus Cloud** | [cite_start]The working application, including the connected database, is fully deployed and accessible on fhstp.cc[cite: 17, 33, 98].                       |
| **Project Documentation** | [cite_start]This `README.md` covers the concept, architecture, and tech stack comprehensively[cite: 97].                                                     |
| **Dev Diary** | [cite_start]A `DevDiary.md` file is maintained in the repository root, documenting daily progress, learnings, and blockers[cite: 96, 103, 104].              |