# Employee Attendance Portal

A full-stack web application for managing employee attendance and leave workflows with strict role-based access control.

## Tech Stack

- **Frontend**: React.js, Vite, TailwindCSS
- **Backend**: Node.js, Express.js
- **Database**: PostgreSQL with Sequelize ORM

## Roles & Permissions

- **Employee**: Check in/out, apply for leaves, view personal timesheet and leave history.
- **Manager**: All employee permissions + view team attendance, approve/reject team leave requests (with remarks).
- **HR**: Manage users (create, deactivate, assign roles, assign managers), configure leave types, view company attendance.

## Getting Started

### 1. Prerequisites

- Node.js (v18+)
- PostgreSQL or Docker

### 2. Database Setup

Option A (Docker):

```bash
docker-compose up -d
```

Option B (Local PostgreSQL):

- Create a database named `attendance_db`
- Ensure credentials match `backend/.env` (default: postgres/password)

### 3. Backend Setup

```bash
cd backend
npm install
npm run dev
```

> Note: The backend will automatically sync models to the database and seed an initial HR admin account and Leave Types.

### 4. Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

### 5. Login Credentials

An initial HR account is created automatically:

- **Username**: `admin`
- **Password**: `admin123`

## Security Constraints Implemented

1. **15-Minute Token Expiry**: JWT tokens are configured to strictly expire in 15 minutes of inactivity. The frontend redirects to `/login` automatically upon receiving a 401 response.
2. **Backend Enforced RBAC**: Middleware (`middlewares/auth.js`) intercepts routes and strictly validates user roles on the server side.
3. **Check-in Restriction**: The system validates on the server that an employee can check in only once per day.
4. **Approval Logic**: A manager cannot approve their own leave request. Remarks are strictly mandatory when a manager approves or rejects a leave. Employees cannot edit leave requests after processing.

## Submission Contents

- `backend/`: Node.js Express server with Sequelize ORM.
- `frontend/`: React SPA built with Vite and TailwindCSS for premium aesthetics.
- `database.sql`: Raw SQL dump containing table schemas and initial seed data.
- `docker-compose.yml`: Easily spin up the required PostgreSQL instance locally.
