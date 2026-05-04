# 🗂 Task Manager — FastAPI + React

A full-stack Task Manager application with JWT authentication, role-based access control, and a React frontend.

---

## 🛠 Tech Stack

| Layer     | Technology                        |
|-----------|-----------------------------------|
| Backend   | FastAPI, SQLAlchemy, PyMySQL      |
| Database  | MySQL                             |
| Auth      | JWT (python-jose), bcrypt         |
| Frontend  | React, Vite, Axios, React Router  |

---

## 📁 Project Structure

```
project/
├── backend/
│   ├── main.py
│   ├── .env
│   ├── requirements.txt
│   └── app/
│       ├── config.py
│       ├── database.py
│       ├── models/
│       │   ├── user.py
│       │   └── task.py
│       ├── schemas/
│       │   ├── auth.py
│       │   └── task.py
│       ├── routers/
│       │   ├── auth.py
│       │   ├── tasks.py
│       │   └── admin.py
│       └── dependencies/
│           └── auth.py
│
└── frontend/
    ├── .env
    ├── src/
    │   ├── api/
    │   │   └── axios.js
    │   ├── context/
    │   │   └── AuthContext.jsx
    │   ├── components/
    │   │   ├── ui/
    │   │   │   ├── Alert.jsx
    │   │   │   ├── Button.jsx
    │   │   │   └── Input.jsx
    │   │   └── tasks/
    │   │       ├── TaskCard.jsx
    │   │       └── TaskModal.jsx
    │   ├── pages/
    │   │   ├── LoginPage.jsx
    │   │   ├── RegisterPage.jsx
    │   │   └── TasksPage.jsx
    │   ├── App.jsx
    │   └── main.jsx
    └── package.json
```

---

## ⚙️ Backend Setup

### 1. Create & activate virtual environment
```bash
cd backend
python -m venv venv

# Windows
venv\Scripts\activate

# Mac/Linux
source venv/bin/activate
```

### 2. Install dependencies
```bash
pip install -r requirements.txt
```

### 3. Configure `.env`
```env
DATABASE_URL=mysql+pymysql://root:password@localhost:3306/mydb
SECRET_KEY=your-secret-key
ACCESS_TOKEN_EXPIRE_MINUTES=30
```

### 4. Create the MySQL database
```sql
CREATE DATABASE mydb;
```

### 5. Run the server
```bash
uvicorn main:app --reload
```

Backend runs at → `http://localhost:8000`  
Swagger docs → `http://localhost:8000/docs`

---

## 💻 Frontend Setup

### 1. Install dependencies
```bash
cd frontend
npm install
```

### 2. Configure `.env`
```env
VITE_API_URL=http://localhost:8000/api/v1
```

### 3. Run the dev server
```bash
npm run dev
```

Frontend runs at → `http://localhost:5173`

---

## 🔑 API Endpoints

### Auth
| Method | Endpoint                  | Auth | Description        |
|--------|---------------------------|------|--------------------|
| POST   | `/api/v1/auth/register`   | ❌   | Register new user  |
| POST   | `/api/v1/auth/login`      | ❌   | Login, get JWT     |

### Tasks
| Method | Endpoint                  | Auth | Description        |
|--------|---------------------------|------|--------------------|
| POST   | `/api/v1/tasks/`          | ✅   | Create task        |
| GET    | `/api/v1/tasks/`          | ✅   | List tasks         |
| GET    | `/api/v1/tasks/{id}`      | ✅   | Get single task    |
| PATCH  | `/api/v1/tasks/{id}`      | ✅   | Update task        |
| DELETE | `/api/v1/tasks/{id}`      | ✅   | Delete task        |

### Admin
| Method | Endpoint                  | Auth     | Description        |
|--------|---------------------------|----------|--------------------|
| GET    | `/api/v1/admin/users`     | 🔐 Admin | List all users     |

---

## 👤 Roles

| Role    | Permissions                                      |
|---------|--------------------------------------------------|
| `user`  | CRUD on own tasks only                           |
| `admin` | CRUD on all tasks + view all users               |

To make a user admin, run this SQL:
```sql
UPDATE users SET role = 'admin' WHERE email = 'john@example.com';
```

---

## 📝 Sample API Inputs

### Register
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "pass1234"
}
```

### Create Task
```json
{
  "title": "Fix login bug",
  "description": "Throws 500 on wrong password",
  "status": "pending"
}
```

### Update Task
```json
{
  "status": "done"
}
```

---

## 🔒 Task Statuses

| Status       | Description          |
|--------------|----------------------|
| `pending`    | Not started yet      |
| `in_progress`| Currently working on |
| `done`       | Completed            |

---

## 🐛 Common Issues

| Error | Fix |
|-------|-----|
| `CORS 400 on OPTIONS` | Add `CORSMiddleware` before routers in `main.py` |
| `python-multipart not installed` | `pip install python-multipart` |
| `bcrypt ValueError` | `pip install bcrypt==4.0.1` |
| `Module has no default export` | Each `.jsx` file must contain only its own code |
| Tables not created | Make sure `Base.metadata.create_all(bind=engine)` is in `main.py` |