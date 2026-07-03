# 🌐 Creative Code Lab 2 (CCL2). Project: Ether Coffee

https://cc252001-11322.node.ustp.cloud/

## 👥 Credits

- **Developer:** Hleb Volodin, cc252001.
- **Course:** Creative Computering
- **Group:** BCC-2C

---

## 🌐 Breif description

This app was developed as part of the **CCL (Creative Code Labbing) 2** training session as a **personal MVP (Minimum Viable Product)**.
**Personal Brew Log & Coffee Guide** is a web app designed to introduce everyday coffee lovers to the culture of **specialty coffee**. The main idea is to transform the everyday, unconscious habit of consuming caffeine into a deep, mindful brewing ritual. The app allows users to explore various alternative coffee brewing methods (such as V60, Aeropress, and Chemex) and record their personal experiences and taste impressions in a journal.

---

## 🛠 Tech Stack (Mandatory Stack)

The project is divided into a client-side (Frontend) and a server-side (Backend), using modern web development technologies:

**Frontend:**
- **React + Vite** — the main library for building user interfaces.
- **React Router** — for routing and creating a multi-page experience.
- **Radix UI (Shadcn)** — components with a focus on accessibility.
- **Lucid Dreams** - ui icons.

**Backend:**
- **Node.js** — runtime environment.
- **Express.js** — framework for building RESTful APIs.
- **MYSQL** — relational database (managed via WebStorm Database Tools IDE).
- **JWT (JSON Web Tokens)** — Auth & Security.
- **Hosting** Campus Claud, phpMyAdmin
---

## 🚀 Features

The following functionality was successfully implemented during development:
- **Full CRUD:** Ability to Create, Read, Update, and Delete records.
- **Authentication & Authorization:** Secure login and registration using JWT tokens.
- **Role-Based Access Control (RBAC):** Distinction between regular users (`user`) and administrators (`admin`).
- **Protected Routes:** Frontend token and role verification to restrict access to private or administrative pages.
- **Combined Deployment:** The backend is configured to serve the frontend build (`dist`) as static files from the same server, which is ideal for Campus Cloud deployment.
- **Notifications (Toasts):** Convenient user feedback for successful actions or errors.

---
## ⚙️ Installation & Setup Instructions

Follow these steps to clone, configure, and run the project locally.

### 📋 Prerequisites
Make sure you have the following installed on your machine:
- [Node.js](https://nodejs.org/) (v16 or higher recommended)
- A relational MySQL Database instance
- An IDE with database management features (e.g., **WebStorm Database Tools** or DataGrip)

---

### 🗄️ 1. Database Configuration

The project uses an MySQL database. The complete database structure and required tables can be found in the root file: [`schema.sql`](./backend/schema.sql).

1. Open **WebStorm** and locate the **Database** tool window (usually pinned to the right sidebar).
2. Click the `+` icon -> **Data Source** -> Select your relational database type.
3. Enter your database connection details (Host, Port, User, Password, Database Name) and click **Test Connection** to ensure it works.
4. Once connected, open a new SQL console or directly run the schema file:
    - Right-click on [`schema.sql`](./backend/schema.sql) in your project tree -> select **Run 'schema.sql'** (or copy its contents into your WebStorm SQL console and execute all queries).
5. This will automatically create all the necessary tables and seed data required for the application to function.

---

### 🖥️ 2. Backend Setup

Since configuration files and dependencies are isolated, you must navigate into the backend directory first.

1. Open your terminal and change into the backend folder:
   ```bash
   cd backend

2. Install the server-side dependencies:
   ```bash
   npm install 
   
3. Create a .env file inside the backend/ directory to securely store your database credentials and JWT configuration:
    ```code
   PORT=5000
   DB_HOST=your_database_host
   DB_USER=your_database_user
   DB_PASSWORD=your_database_password
   DB_NAME=your_database_name
   JWT_SECRET=your_super_secret_jwt_key

4. Start the backend server in dev mode:
   ```bash
   node app.js

### 🖥️ 2. Frontend Setup

1. From the project root, navigate into the frontend folder:
   ```bash
   cd frontend

2. Install the client-side dependencies:
   ```bash
   npm install

3. Development Mode: To run the frontend locally with Hot Module Replacement (HMR):
   ```bash
   npm run dev

4. Production / Combined Build: For deployment (e.g., Campus Cloud setup where Express serves the client statically), build the frontend by running:
   ```bash
   npm run build

This command compiles your application into a static dist/ folder inside frontend/. Ensure that your backend's app.js is set up to serve this directory using express.static and a wildcard fallback (app.get('/*')).

---

## 🤖 AI Usage

During the development of this project, AI tools (Large Language Models) were used as assistants and consultants for:
- **Bug finding and debugging:** For example, solving issues with React component lifecycles and disappearing Toast notifications.
- **Refining architectural decisions:** Organizing logout logic, implementing Role-Based Access Control (RBAC) via JWT, and properly combining frontend and backend (serving `dist` via `app.get('/*')`) to simplify deployment.
- **Improving accessibility:** Getting advice on improving HTML semantics (DOM) and ARIA roles to meet accessibility requirements.

*All code suggested by AI was consciously analyzed, adapted to the specific needs of the project, and tested manually.*

---

## ♿ Accessibility

<a href="https://www.w3.org/WAI/WCAG2A-Conformance" title="Explanation of WCAG 2 Level A Conformance">
  <img height="31" width="88" src="https://www.w3.org/WAI/WCAG21/wcag2.1A-v" alt="Level A conformance, W3C Web Content Accessibility Guidelines 2.1">
</a>

## Links

1) [Overview of project](./docs/overview.MD)
2) [Early DB architecture](./docs/EarlyTablesConcept.png)
3) [Figma design](./docs/Ether%20Coffee(2).fig)
4) [API tesing collection](./docs/Creative%20Code%20Labing.postman_collection.json)
5) [WCAG 2.1 checklist](./docs/WCAG-check-list.md)
6) [WCAG-EM Report PDF](./docs/Ether%20Coffee%20inspection%20(CCL2)%20_%20WCAG-EM%20Report%20Tool.pdf)
7) [Accessibility statement](./ACCESSIBILITY.md)
8) [My personal Dev diary](./devDiary.md)
---
