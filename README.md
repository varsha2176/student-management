# 🎓 Student Attendance & Biodata Management System

> A full-stack web application for managing student records and attendance — built with React, Node.js, Express, Prisma, and PostgreSQL.



## 📸 Features

- 🔐 **JWT Authentication** — Secure login & registration
- 🎓 **Student Biodata Management** — Add, edit, delete, search students
- 📅 **Attendance Marking** — Daily attendance with Present/Absent toggle
- 📋 **Attendance History** — View all dates, departments, present/absent counts with % bar
- 📊 **Dashboard** — Live stats for total students, today's present & absent
- 🎨 **Modern UI** — Indigo/Purple theme with Framer Motion animations

---

## 🏗️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, Vite, Tailwind CSS, Framer Motion |
| Backend | Node.js, Express.js |
| Database | PostgreSQL |
| ORM | Prisma |
| Auth | JWT + bcryptjs |
| HTTP Client | Axios |

---

## 📁 Project Structure

```
student-management/
│
├── backend/
│   ├── prisma/
│   │   └── schema.prisma
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── studentController.js
│   │   └── attendanceController.js
│   ├── middleware/
│   │   └── verifyToken.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── studentRoutes.js
│   │   └── attendanceRoutes.js
│   ├── .env
│   └── server.js
│
└── frontend/
    └── src/
        ├── components/
        │   └── Sidebar.jsx
        ├── pages/
        │   ├── Login.jsx
        │   ├── Register.jsx
        │   ├── Dashboard.jsx
        │   ├── Students.jsx
        │   ├── AddStudent.jsx
        │   ├── EditStudent.jsx
        │   ├── Attendance.jsx
        │   └── AttendanceHistory.jsx
        ├── utils/
        │   └── axios.js
        ├── App.jsx
        └── main.jsx
```

---

## ⚙️ Prerequisites

Make sure you have installed:

- [Node.js](https://nodejs.org/) v18 or above
- [PostgreSQL](https://www.postgresql.org/download/)
- [Git](https://git-scm.com/)

---

## 🚀 Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/varsha2176/student-management.git
cd student-management
```

---

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the `backend/` folder:

```env
DATABASE_URL="postgresql://postgres:YOUR_PASSWORD@localhost:5432/studentdb"
JWT_SECRET="supersecretjwtkey123"
PORT=5000
```

> 🔁 Replace `YOUR_PASSWORD` with your actual PostgreSQL password.

Run Prisma migration to create the database tables:

```bash
npx prisma migrate dev --name init
npx prisma generate
```

Start the backend server:

```bash
npm run dev
```

✅ Server runs at: `http://localhost:5000`

---

### 3. Frontend Setup

Open a **new terminal**:

```bash
cd frontend
npm install
npm run dev
```

✅ Frontend runs at: `http://localhost:5173`

---

## 🗄️ Database Schema

```prisma
model User {
  id       Int    @id @default(autoincrement())
  name     String
  email    String @unique
  password String
  role     String @default("admin")
}

model Student {
  id         Int          @id @default(autoincrement())
  fullName   String
  rollNumber String       @unique
  email      String
  phone      String
  department String
  dob        DateTime
  address    String
  createdAt  DateTime     @default(now())
  attendance Attendance[]
}

model Attendance {
  id        Int      @id @default(autoincrement())
  date      DateTime
  status    String
  timestamp DateTime @default(now())
  studentId Int
  student   Student  @relation(fields: [studentId], references: [id], onDelete: Cascade)
}
```

---

## 🔌 API Endpoints

### Auth
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register admin account |
| POST | `/api/auth/login` | Login and get JWT token |

### Students
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/students` | Get all students |
| GET | `/api/students/:id` | Get student by ID |
| POST | `/api/students` | Add new student |
| PUT | `/api/students/:id` | Update student |
| DELETE | `/api/students/:id` | Delete student |

### Attendance
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/attendance` | Mark attendance for a date |
| GET | `/api/attendance/stats` | Dashboard stats |
| GET | `/api/attendance/history` | All attendance history |
| GET | `/api/attendance/date/:date` | Attendance by date |
| GET | `/api/attendance/student/:id` | Attendance by student |

---

## 🧪 Testing with Postman

**1. Register:**
```json
POST http://localhost:5000/api/auth/register
{
  "name": "Admin",
  "email": "admin@school.com",
  "password": "123456"
}
```

**2. Login:**
```json
POST http://localhost:5000/api/auth/login
{
  "email": "admin@school.com",
  "password": "123456"
}
```
> Copy the `token` from response. Add it as `Authorization: Bearer <token>` header for all other requests.

**3. Add Student:**
```json
POST http://localhost:5000/api/students
{
  "fullName": "John Doe",
  "rollNumber": "CS001",
  "email": "john@college.com",
  "phone": "9876543210",
  "department": "Computer Science",
  "dob": "2000-01-15",
  "address": "123 Main St"
}
```

---

## 📄 Environment Variables

| Variable | Description |
|----------|-------------|
| `DATABASE_URL` | PostgreSQL connection string |
| `JWT_SECRET` | Secret key for JWT signing |
| `PORT` | Backend port (default: 5000) |

---

## 👩‍💻 Author

**Varsha**
- GitHub: [@varsha2176](https://github.com/varsha2176)

---

## 📝 License

This project is open source and available under the [MIT License](LICENSE).