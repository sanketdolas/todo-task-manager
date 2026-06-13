# ✅ Todo / Task Manager Web App

A full-stack web application built with **React + Django REST API + SQLite**

## Features
- Add, Edit, Delete Tasks
- Mark tasks as Complete / Pending / In Progress
- Filter tasks by status
- REST API with Django REST Framework
- Responsive UI built with React

## Tech Stack
- Frontend: React, Axios, CSS
- Backend: Python, Django, Django REST Framework
- Database: SQLite (SQL)
- DevOps: Docker, Docker Compose

## How to Run (Docker)

```bash
docker-compose up --build
```

- Frontend: http://localhost:3000
- Backend API: http://localhost:8000/api/tasks/
- Admin Panel: http://localhost:8000/admin

Admin credentials:
- Username: admin
- Password: admin123

## API Endpoints
| Method | URL | Description |
|--------|-----|-------------|
| GET | /api/tasks/ | Get all tasks |
| POST | /api/tasks/ | Create task |
| PUT | /api/tasks/{id}/ | Update task |
| DELETE | /api/tasks/{id}/ | Delete task |
| GET | /api/tasks/?status=pending | Filter by status |

## Developer
Sanket Dolas | MCA Student
