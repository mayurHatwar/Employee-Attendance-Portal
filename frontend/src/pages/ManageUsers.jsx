import React, { useState, useEffect } from "react";
import axios from "axios";
import { Users, UserPlus, Trash2 } from "lucide-react";
import { API_BASE_URL, USER_ROLES } from "../constants";

const ManageUsers = () => {
  const [usersList, setUsersList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);

  // Form State
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState(USER_ROLES.EMPLOYEE);
  const [managerId, setManagerId] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const res = await axios.get(`${API_BASE_URL}/hr/users`);
      setUsersList(res.data);
    } catch (error) {
      console.error("Failed to fetch users", error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateUser = async (e) => {
    e.preventDefault();
    if (!username || !password) {
      return alert("Username and Password are required!");
    }
    if (password.length < 6) {
      return alert("Password must be at least 6 characters long!");
    }
    setSubmitting(true);
    try {
      await axios.post(`${API_BASE_URL}/hr/users`, {
        username,
        password,
        role,
        managerId: managerId ? parseInt(managerId) : null,
      });
      setShowModal(false);
      fetchUsers();
      // Reset form
      setUsername("");
      setPassword("");
      setRole(USER_ROLES.EMPLOYEE);
      setManagerId("");
    } catch (error) {
      alert(error.response?.data?.message || "Failed to create user");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeactivate = async (id) => {
    if (!window.confirm("Are you sure you want to deactivate this user?"))
      return;
    try {
      await axios.put(`${API_BASE_URL}/hr/users/${id}/deactivate`);
      fetchUsers();
    } catch (error) {
      alert(error.response?.data?.message || "Failed to deactivate user");
    }
  };

  const managers = usersList.filter((u) => u.role === USER_ROLES.MANAGER && u.isActive);

  return (
    <div className="space-y-6">
      <div className="bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-700">
        <div className="flex justify-between items-center">
          <div className="flex items-center">
            <div className="p-2 bg-blue-900 rounded-lg mr-4">
              <Users className="w-6 h-6 text-blue-400" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-100">
                User Management
              </h1>
              <p className="text-sm text-gray-400 mt-1">
                Create and manage user accounts
              </p>
            </div>
          </div>
          <button
            onClick={() => setShowModal(true)}
            className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-lg text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all shadow-sm hover:shadow-md"
          >
            <UserPlus className="w-4 h-4 mr-2" /> Add User
          </button>
        </div>
      </div>

      <div className="bg-slate-800 rounded-xl shadow-sm border border-slate-700 overflow-hidden">
        {loading ? (
          <div className="p-8 text-center text-gray-400">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-4"></div>
            Loading users...
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-700">
              <thead className="bg-slate-700">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-300 uppercase tracking-wider">
                    Username
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-300 uppercase tracking-wider">
                    Role
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-300 uppercase tracking-wider">
                    Manager
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-300 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-4 text-center text-xs font-semibold text-gray-300 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-slate-800 divide-y divide-slate-700">
                {usersList.length === 0 ? (
                  <tr>
                    <td
                      colSpan="5"
                      className="px-6 py-8 text-center text-sm text-gray-400"
                    >
                      <Users className="w-8 h-8 text-slate-600 mx-auto mb-2" />
                      No users found.
                    </td>
                  </tr>
                ) : (
                  usersList.map((u) => (
                    <tr
                      key={u.id}
                      className="hover:bg-slate-700 transition-colors"
                    >
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-100">
                        {u.username}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
                        <span
                          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                            u.role === USER_ROLES.HR
                              ? "bg-purple-900 text-purple-300"
                              : u.role === USER_ROLES.MANAGER
                                ? "bg-blue-900 text-blue-300"
                                : "bg-green-900 text-green-300"
                          }`}
                        >
                          {u.role}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
                        {u.Manager?.username || "-"}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span
                          className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold ${
                            u.isActive
                              ? "bg-green-900 text-green-300"
                              : "bg-red-900 text-red-300"
                          }`}
                        >
                          {u.isActive ? "Active" : "Inactive"}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-center text-sm font-medium">
                        {u.isActive ? (
                          <button
                            onClick={() => handleDeactivate(u.id)}
                            className="text-red-400 hover:text-red-300 transition-colors p-1 rounded hover:bg-red-900"
                            title="Deactivate User"
                          >
                            <Trash2 className="w-5 h-5 mx-auto" />
                          </button>
                        ) : (
                          <span className="text-gray-400">Deactivated</span>
                        )}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Add User Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="flex items-center justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:p-0">
            <div
              className="fixed inset-0 transition-opacity bg-slate-950/50 backdrop-blur-sm"
              onClick={() => setShowModal(false)}
            ></div>
            <div className="relative z-10 inline-block align-bottom bg-slate-800 rounded-2xl text-left overflow-hidden shadow-2xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg sm:w-full border border-slate-700">
              <form onSubmit={handleCreateUser}>
                <div className="bg-slate-800 px-6 pt-6 pb-4 sm:p-8 sm:pb-4">
                  <div className="flex items-center mb-6">
                    <div className="flex-shrink-0 w-10 h-10 bg-blue-900 rounded-full flex items-center justify-center">
                      <UserPlus className="w-5 h-5 text-blue-400" />
                    </div>
                    <h3 className="ml-3 text-xl font-bold text-gray-100">
                      Create New User
                    </h3>
                  </div>
                  <div className="space-y-6">
                    <div>
                      <label className="block text-sm font-semibold text-gray-100 mb-2">
                        Username <span className="text-red-400">*</span>
                      </label>
                      <input
                        type="text"
                        className="w-full px-4 py-3 border border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all bg-slate-700 text-gray-100 shadow-sm hover:border-slate-500"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        required
                        placeholder="Enter username"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-100 mb-2">
                        Password <span className="text-red-400">*</span>
                      </label>
                      <input
                        type="password"
                        className="w-full px-4 py-3 border border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all bg-slate-700 text-gray-100 shadow-sm hover:border-slate-500"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        placeholder="Enter password (min 6 characters)"
                        minLength="6"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-100 mb-2">
                        Role <span className="text-red-400">*</span>
                      </label>
                      <select
                        className="w-full px-4 py-3 border border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all bg-slate-700 text-gray-100 shadow-sm hover:border-slate-500"
                        value={role}
                        onChange={(e) => setRole(e.target.value)}
                        required
                      >
                        <option value={USER_ROLES.EMPLOYEE}>Employee</option>
                        <option value={USER_ROLES.MANAGER}>Manager</option>
                        <option value={USER_ROLES.HR}>HR</option>
                      </select>
                    </div>
                    {role === USER_ROLES.EMPLOYEE && (
                      <div>
                        <label className="block text-sm font-semibold text-gray-100 mb-2">
                          Assign Manager
                        </label>
                        <select
                          className="w-full px-4 py-3 border border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all bg-slate-700 text-gray-100 shadow-sm hover:border-slate-500"
                          value={managerId}
                          onChange={(e) => setManagerId(e.target.value)}
                        >
                          <option value="">None</option>
                          {managers.map((m) => (
                            <option key={m.id} value={m.id}>
                              {m.username}
                            </option>
                          ))}
                        </select>
                      </div>
                    )}
                  </div>
                </div>
                <div className="bg-slate-700 px-6 py-4 sm:px-8 sm:flex sm:flex-row-reverse gap-3">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full inline-flex justify-center items-center rounded-lg border border-transparent shadow-sm px-6 py-3 bg-blue-600 text-base font-semibold text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all sm:w-auto"
                  >
                    {submitting ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                        Creating...
                      </>
                    ) : (
                      "Create User"
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowModal(false)}
                    className="w-full inline-flex justify-center rounded-lg border border-slate-600 shadow-sm px-6 py-3 bg-slate-600 text-base font-semibold text-gray-100 hover:bg-slate-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 sm:w-auto transition-all"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManageUsers;
