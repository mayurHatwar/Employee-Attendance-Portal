import React, { useContext } from "react";
import { Outlet, Link, useNavigate, useLocation } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { LogOut, Home, Clock, Calendar, Users, Settings } from "lucide-react";
import { USER_ROLES } from "../constants";

const Layout = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const navItems = [
    {
      name: "Dashboard",
      path: "/",
      icon: Home,
      roles: [USER_ROLES.EMPLOYEE, USER_ROLES.MANAGER, USER_ROLES.HR],
    },
    {
      name: "Timesheet",
      path: "/timesheet",
      icon: Clock,
      roles: [USER_ROLES.EMPLOYEE, USER_ROLES.MANAGER, USER_ROLES.HR],
    },
    {
      name: "Leaves",
      path: "/leaves",
      icon: Calendar,
      roles: [USER_ROLES.EMPLOYEE, USER_ROLES.MANAGER, USER_ROLES.HR],
    },
    {
      name: "Team Attendance",
      path: "/team-attendance",
      icon: Users,
      roles: [USER_ROLES.MANAGER, USER_ROLES.HR],
    },
    {
      name: "Leave Approvals",
      path: "/leave-approvals",
      icon: Calendar,
      roles: [USER_ROLES.MANAGER, USER_ROLES.HR],
    },
    { name: "Manage Users", path: "/hr/users", icon: Users, roles: [USER_ROLES.HR] },
    {
      name: "Leave Config",
      path: "/hr/leave-types",
      icon: Settings,
      roles: [USER_ROLES.HR],
    },
  ];

  return (
    <div className="flex h-screen bg-slate-900 font-sans dark">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-800 border-r border-slate-700 shadow-lg hidden md:flex flex-col">
        <div className="h-16 flex items-center px-6 border-b border-slate-700 bg-gradient-to-r from-blue-600 to-blue-700">
          <span className="text-xl font-bold text-white">Portal</span>
        </div>
        <div className="flex-1 overflow-y-auto py-6">
          <nav className="space-y-2 px-3">
            {navItems
              .filter((item) => item.roles.includes(user?.role))
              .map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.path;
                return (
                  <Link
                    key={item.name}
                    to={item.path}
                    className={`group flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-all duration-200 ${
                      isActive
                        ? "bg-blue-900/50 text-blue-300 border-r-4 border-blue-600"
                        : "text-gray-300 hover:bg-slate-700 hover:text-blue-400"
                    }`}
                  >
                    <Icon
                      className={`mr-3 h-5 w-5 transition-colors ${
                        isActive
                          ? "text-blue-400"
                          : "text-gray-500 group-hover:text-blue-400"
                      }`}
                    />
                    {item.name}
                  </Link>
                );
              })}
          </nav>
        </div>
        <div className="p-4 border-t border-slate-700 bg-slate-800">
          <div className="flex items-center px-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-blue-900 flex items-center justify-center text-blue-400 font-bold text-lg">
              {user?.username.charAt(0).toUpperCase()}
            </div>
            <div className="ml-3">
              <p className="text-sm font-semibold text-gray-100">
                {user?.username}
              </p>
              <p className="text-xs text-gray-400 uppercase tracking-wider">
                {user?.role}
              </p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center w-full px-3 py-2 text-sm font-medium text-red-400 rounded-lg hover:bg-red-900/20 transition-all duration-200"
          >
            <LogOut className="mr-3 h-5 w-5" />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto bg-slate-900">
        <div className="p-8 max-w-7xl mx-auto">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default Layout;
