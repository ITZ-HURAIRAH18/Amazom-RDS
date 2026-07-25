# Todo App — Amazon RDS + PostgreSQL

Full-stack todo app built with React, Express.js, and PostgreSQL on Amazon RDS.

## Project Structure

```
todo-app/
├── client/          (React + Vite + Tailwind CSS)
│   ├── src/
│   │   ├── App.jsx
│   │   ├── Auth.jsx
│   │   ├── TodoList.jsx
│   │   ├── api.js
│   │   └── main.jsx
│   └── ...
└── server/
    ├── config/
    │   └── database.js
    ├── controllers/
    │   ├── authController.js
    │   └── todoController.js
    ├── middleware/
    │   └── auth.js
    ├── models/
    │   ├── User.js
    │   ├── Todo.js
    │   └── index.js
    ├── routes/
    │   ├── auth.js
    │   └── todos.js
    ├── app.js
    └── .env.example
```

## Setup

### 1. Database (Local PostgreSQL or Amazon RDS)

Create a PostgreSQL database named `todo_app`:

```sql
CREATE DATABASE todo_app;
```

### 2. Server

```bash
cd server
cp .env.example .env   # Edit with your database credentials
npm install
npm run dev
```

### 3. Client

```bash
cd client
npm install
npm run dev
```

The client runs on `http://localhost:3000` and proxies API calls to the server.

## API Routes

| Method | Endpoint          | Auth Required | Description     |
|--------|-------------------|---------------|-----------------|
| POST   | /api/auth/register | No            | Register user   |
| POST   | /api/auth/login    | No            | Login user      |
| GET    | /api/todos         | Yes           | List todos      |
| POST   | /api/todos         | Yes           | Create todo     |
| PUT    | /api/todos/:id     | Yes           | Update todo     |
| DELETE | /api/todos/:id     | Yes           | Delete todo     |

## Database Schema

**Users**
| Column   | Type    |
|----------|---------|
| id       | INTEGER |
| name     | VARCHAR |
| email    | VARCHAR |
| password | VARCHAR |

**Todos**
| Column     | Type    |
|------------|---------|
| id         | INTEGER |
| title      | VARCHAR |
| completed  | BOOLEAN |
| user_id    | INTEGER |
| created_at | DATE    |

## Deploying to AWS

1. Launch an EC2 instance and deploy the Express server
2. Create an Amazon RDS PostgreSQL instance and update `.env`
3. Configure security groups to allow EC2 → RDS traffic
4. Deploy the React build (`npm run build`) to S3 or EC2