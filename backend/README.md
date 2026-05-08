# Employee Attendance Portal - Backend

This is the backend API for the Employee Attendance Portal, built with Node.js, Express.js, and PostgreSQL.

## Getting Started

### Prerequisites

- Node.js (v18+)
- PostgreSQL database

### Installation

1. Navigate to the backend directory:

   ```bash
   cd backend
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Set up environment variables:
   Create a `.env` file in the backend directory with:

   ```
   PORT=5000
   DATABASE_URL=postgres://postgres:password@localhost:5432/attendance_db
   JWT_SECRET=your_jwt_secret_here
   JWT_EXPIRES_IN=15m
   ```

4. Ensure PostgreSQL is running and the database exists.

5. Run the application:
   ```bash
   npm run dev
   ```

The server will start on port 5000 and automatically sync the database models.

## Project Structure

- `controllers/` - API controllers for different modules
- `models/` - Sequelize models
- `routes/` - Express routes
- `middlewares/` - Authentication and authorization middleware
- `config/` - Database configuration

## API Endpoints

### Authentication

- `POST /api/auth/login` - User login

### Attendance (Employee/Manager)

- `POST /api/attendance/check-in` - Check in
- `POST /api/attendance/check-out` - Check out
- `GET /api/attendance/me` - Get personal attendance
- `GET /api/attendance/team` - Get team attendance (Manager+)

### Leave Management

- `GET /api/leaves/types` - Get leave types
- `POST /api/leaves/apply` - Apply for leave
- `GET /api/leaves/me` - Get my leave requests
- `GET /api/leaves/team` - Get team leave requests (Manager)
- `PUT /api/leaves/:id/approve` - Approve leave (Manager)
- `PUT /api/leaves/:id/reject` - Reject leave (Manager)

### HR Management (HR only)

- `GET /api/hr/users` - Get all users
- `POST /api/hr/users` - Create user
- `PUT /api/hr/users/:id/deactivate` - Deactivate user
- `GET /api/hr/leave-types` - Get leave types
- `POST /api/hr/leave-types` - Create leave type

## Testing

Run tests with:

```bash
npm test
```

## Notes

- The application uses JWT for authentication with 15-minute token expiry.
- All routes except login require authentication.
- Role-based access control is enforced server-side.
