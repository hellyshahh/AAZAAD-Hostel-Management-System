# 🏠 AAZAAD – Hostel Management System

AAZAAD is a role-based Hostel Management System developed using Node.js, Express.js, EJS, HTML, CSS and JavaScript.

The project focuses on managing hostel operations through different user roles, where each higher-level role has permission to register the role directly below it.

## 🚀 Project Overview

The system follows a hierarchical registration structure:

**Super Admin → Hostel → Rector → Student**

### 👤 User Roles and Responsibilities

**1. Super Admin**
- Logs in to the Super Admin dashboard.
- Registers new hostels.
- Manages hostel registration.

**2. Hostel**
- Logs in to the Hostel dashboard.
- Registers rectors.
- Is associated with its registered rectors.

**3. Rector**
- Logs in to the Rector dashboard.
- Registers students.
- Is associated with students belonging to the same hostel.

**4. Student**
- Logs in to the Student dashboard.

## 🛠️ Technologies Used

- **Node.js** – JavaScript runtime environment.
- **Express.js** – Backend web framework.
- **EJS** – Dynamic page rendering.
- **HTML** – Page structure.
- **CSS** – Styling and layout.
- **JavaScript** – Frontend interactions and backend logic.
- **JSON** – Data storage.
- **JWT (JSON Web Token)** – Authentication.
- **Bcrypt** – Password hashing.

## 📁 Project Structure

```text
AAZAAD/
│
├── app.js
├── user.json
├── hostel.json
│
├── controllers/
│   ├── postlogin.js
│   └── postregister.js
│
├── middleware/
│   └── authmiddleware.js
│
└── views/
    ├── login.ejs
    ├── register.ejs
    ├── superadmin.ejs
    ├── hostel.ejs
    ├── rectoradmin.ejs
    └── studentadmin.ejs
```

## ✨ Features

- Role-based login system.
- Separate dashboards for different user roles.
- Hierarchical user registration.
- Dynamic registration forms using JavaScript.
- Password hashing using Bcrypt.
- JWT-based authentication.
- Authentication middleware.
- JSON-based data management.

## ⚙️ Installation and Setup

**1. Clone the repository**

```bash
git clone https://github.com/hellyshahh/AAZAAD-Hostel-Management-System.git
```

**2. Navigate to the project directory**

```bash
cd AAZAAD-Hostel-Management-System
```

**3. Install dependencies**

```bash
npm install express ejs cookie-parser jsonwebtoken bcrypt
```

**4. Start the server**

```bash
node app.js
```

**5. Open in your browser**

```text
http://localhost:5000
```

## 🎯 Project Objective

The objective of AAZAAD is to develop a simple and structured hostel management system that provides role-based access and hierarchical registration of hostels, rectors and students.

## 👩‍💻 Developer

**Helly Shah**

GitHub: [@hellyshahh](https://github.com/hellyshahh)

---

*AAZAAD – Hostel Management System | Developed as a learning project.*
