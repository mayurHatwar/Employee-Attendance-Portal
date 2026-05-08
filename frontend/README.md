# Employee Attendance Portal - Frontend

This is the frontend application for the Employee Attendance Portal, built with React.js, Vite, and TailwindCSS.

## Getting Started

### Prerequisites

- Node.js (v18+)
- Backend server running (see backend README)

### Installation

1. Navigate to the frontend directory:

   ```bash
   cd frontend
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

The application will be available at `http://localhost:5173`.

## Build for Production

```bash
npm run build
```

## Features

### User Roles

- **Employee**: Check-in/out, apply for leave, view personal timesheet
- **Manager**: All employee features + team attendance view, leave approvals
- **HR**: User management, leave configuration, full system access

### Pages

- Login page with role-based redirection
- Dashboard with attendance controls
- Timesheet for personal attendance history
- Leave management with application and status tracking
- Team attendance view (Manager/HR)
- Leave approvals (Manager)
- User management (HR)
- Leave configuration (HR)

## Styling

The application uses TailwindCSS with a dark theme implementation. Custom CSS variables are defined in `src/index.css` for consistent theming.

## Development

- Uses Vite for fast development and building
- ESLint for code linting
- React Router for navigation
- Axios for API calls
- Lucide React for icons

## Notes

- Ensure the backend is running before starting the frontend
- The application automatically handles authentication and role-based UI rendering
