<div align="center">

# 🏥 Smart Healthcare Appointment System

**A full-stack web application for streamlined doctor-patient appointment management.**

[![Node.js](https://img.shields.io/badge/Node.js-18%2B-339933?style=flat-square&logo=node.js&logoColor=white)](https://nodejs.org/)
[![React](https://img.shields.io/badge/React-18-61DAFB?style=flat-square&logo=react&logoColor=black)](https://reactjs.org/)
[![MySQL](https://img.shields.io/badge/MySQL-8.0-4479A1?style=flat-square&logo=mysql&logoColor=white)](https://mysql.com/)
[![Express](https://img.shields.io/badge/Express.js-4-000000?style=flat-square&logo=express&logoColor=white)](https://expressjs.com/)

</div>

---

## ✨ Features

- 📅 **Appointment Booking** — Patients can browse available doctors and book appointments in real time
- 👨‍⚕️ **Doctor Dashboard** — View and manage upcoming appointments, patient history, and availability
- 🛡️ **Admin Panel** — Full system control: manage users, doctors, schedules, and reports
- 🔐 **Role-Based Access** — Separate, secure interfaces for Admins, Doctors, and Patients
- 🔔 **Notifications** — Appointment confirmations and reminders
- 📊 **Analytics** — Appointment trends and system usage at a glance

---

## 🛠️ Tech Stack

| Layer      | Technology                        |
|------------|-----------------------------------|
| Frontend   | React.js, Vite, Tailwind CSS      |
| Backend    | Node.js, Express.js               |
| Database   | MySQL                             |
| Auth       | JWT (JSON Web Tokens)             |
| Dev Tools  | Nodemon, dotenv                   |

---

## 🚀 Getting Started

### Prerequisites

Make sure you have the following installed:

- [Node.js](https://nodejs.org/) `v18+`
- [MySQL](https://mysql.com/) `v8.0+`
- npm or yarn

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/smart-healthcare-appointment.git
cd smart-healthcare-appointment
```

### 2. Configure Environment Variables

Copy the example env file and update it with your local settings:

```bash
cp server/.env.example server/.env
```

Edit `server/.env`:

```env
PORT=3307
DB_HOST=127.0.0.1
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=healthcare_db
JWT_SECRET=your_jwt_secret
```

### 3. Database Setup

Make sure MySQL is running, then initialize the database:

```bash
cd server
node init_db.js
```

> This will create the `healthcare_db` database and populate it with the required tables.

### 4. Install Dependencies

**Backend:**
```bash
cd server
npm install
```

**Frontend:**
```bash
cd client
npm install
```

### 5. Run the Application

**Start the backend** (in one terminal):
```bash
cd server
npm run dev
```
> Server runs at `http://localhost:3307`

**Start the frontend** (in a new terminal):
```bash
cd client
npm run dev
```
> Client runs at `http://localhost:5173`

---

## 🔑 Default Credentials & Roles

| Role    | How to Access                                                                 |
|---------|-------------------------------------------------------------------------------|
| Patient | Sign up via the UI                                                            |
| Doctor  | Sign up via the UI                                                            |
| Admin   | Sign up as a standard user, then update the `role` column to `admin` in the `users` table |

```sql
-- Promote a user to Admin
UPDATE users SET role = 'admin' WHERE email = 'your@email.com';
```

---

## 📁 Project Structure

```
Health Care/
├── client/                         # React frontend (Vite)
│   ├── src/
│   │   ├── components/
│   │   │   ├── DashboardLayout.jsx
│   │   │   ├── Hero.jsx
│   │   │   └── Navbar.jsx
│   │   ├── pages/
│   │   │   ├── Dashboard/
│   │   │   │   ├── Admin.jsx
│   │   │   │   ├── Doctor.jsx
│   │   │   │   └── Patient.jsx
│   │   │   ├── About.jsx
│   │   │   ├── Doctors.jsx
│   │   │   ├── Home.jsx
│   │   │   ├── Login.jsx
│   │   │   └── Signup.jsx
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── .gitignore
│   ├── package.json
│   ├── postcss.config.js
│   ├── tailwind.config.js
│   └── vite.config.js
│
├── server/                         # Express backend
│   ├── config/
│   │   └── db.js                   # Database connection
│   ├── controllers/
│   │   └── authController.js
│   ├── models/
│   │   └── User.js
│   ├── routes/
│   │   └── authRoutes.js
│   ├── .env                        # Environment variables (not committed)
│   ├── .env.example                # Example env template
│   ├── .gitignore
│   ├── index.js                    # Server entry point
│   ├── init_db.js                  # Database initializer
│   ├── package.json
│   └── query.sql                   # Raw SQL queries
│
└── README.md
```

---

## 📡 API Overview

| Method | Endpoint                    | Description                  | Auth Required |
|--------|-----------------------------|------------------------------|---------------|
| POST   | `/api/auth/register`        | Register a new user          | ❌             |
| POST   | `/api/auth/login`           | Login and receive JWT        | ❌             |
| GET    | `/api/doctors`              | List all available doctors   | ✅             |
| POST   | `/api/appointments`         | Book an appointment          | ✅ Patient     |
| GET    | `/api/appointments/mine`    | View your appointments       | ✅             |
| PUT    | `/api/appointments/:id`     | Update appointment status    | ✅ Doctor      |
| GET    | `/api/admin/users`          | List all users               | ✅ Admin       |

---

## 🧪 Running Tests

```bash
cd server
npm test
```

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature`
3. Commit your changes: `git commit -m 'Add your feature'`
4. Push to the branch: `git push origin feature/your-feature`
5. Open a Pull Request

---

## 📄 License

This project is licensed under the [MIT License](LICENSE).

---

<div align="center">

Made with ❤️ by [Sandun Perera](https://github.com/Sanduntha)

</div>
