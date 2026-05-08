import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Layout from './components/Layout';

// Pages
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Timesheet from './pages/Timesheet';
import Leaves from './pages/Leaves';
import TeamAttendance from './pages/TeamAttendance';
import LeaveApprovals from './pages/LeaveApprovals';
import ManageUsers from './pages/ManageUsers';
import LeaveConfig from './pages/LeaveConfig';

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/login" element={<Login />} />
          
          <Route element={<ProtectedRoute />}>
            <Route element={<Layout />}>
              {/* Common Routes */}
              <Route path="/" element={<Dashboard />} />
              
              {/* Employee/Manager/HR Routes */}
              <Route element={<ProtectedRoute allowedRoles={['Employee', 'Manager', 'HR']} />}>
                <Route path="/timesheet" element={<Timesheet />} />
                <Route path="/leaves" element={<Leaves />} />
              </Route>

              {/* Manager/HR Routes */}
              <Route element={<ProtectedRoute allowedRoles={['Manager', 'HR']} />}>
                <Route path="/team-attendance" element={<TeamAttendance />} />
                <Route path="/leave-approvals" element={<LeaveApprovals />} />
              </Route>

              {/* HR Routes */}
              <Route element={<ProtectedRoute allowedRoles={['HR']} />}>
                <Route path="/hr/users" element={<ManageUsers />} />
                <Route path="/hr/leave-types" element={<LeaveConfig />} />
              </Route>
            </Route>
          </Route>
          
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
