import React, { useState, useEffect, useContext } from "react";
import axios from "axios";
import { AuthContext } from "../context/AuthContext";
import { LogIn, LogOut, Clock, Calendar as CalendarIcon } from "lucide-react";
import { API_BASE_URL, USER_ROLES } from "../constants";

const Dashboard = () => {
  const { user } = useContext(AuthContext);
  const [attendance, setAttendance] = useState(null);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);

  useEffect(() => {
    fetchTodayAttendance();
  }, []);

  const fetchTodayAttendance = async () => {
    try {
      const res = await axios.get(`${API_BASE_URL}/attendance/me`);
      const todayDate = new Date().toISOString().split("T")[0];
      const todayRecord = res.data.find((record) => record.date === todayDate);
      setAttendance(todayRecord || null);
    } catch (error) {
      console.error("Failed to fetch attendance", error);
    } finally {
      setLoading(false);
    }
  };

  const handleCheckIn = async () => {
    setActionLoading(true);
    try {
      await axios.post(`${API_BASE_URL}/attendance/check-in`);
      fetchTodayAttendance();
    } catch (error) {
      alert(error.response?.data?.message || "Failed to check in");
    } finally {
      setActionLoading(false);
    }
  };

  const handleCheckOut = async () => {
    setActionLoading(true);
    try {
      await axios.post(`${API_BASE_URL}/attendance/check-out`);
      fetchTodayAttendance();
    } catch (error) {
      alert(error.response?.data?.message || "Failed to check out");
    } finally {
      setActionLoading(false);
    }
  };

  if (loading) return <div className="p-4 text-gray-100">Loading...</div>;

  const now = new Date();
  const dateString = now.toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="space-y-6">
      <div className="bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-700">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-100">
              Welcome back, {user?.username}!
            </h1>
            <p className="text-gray-400 mt-1 flex items-center">
              <CalendarIcon className="w-4 h-4 mr-2 text-blue-400" />
              {dateString}
            </p>
          </div>
          <div className="text-right">
            <p className="text-sm font-medium text-gray-400 uppercase tracking-wider">
              Current Role
            </p>
            <p className="text-lg font-semibold text-blue-400">{user?.role}</p>
          </div>
        </div>
      </div>

      {(user?.role === USER_ROLES.EMPLOYEE || user?.role === USER_ROLES.MANAGER || user?.role === USER_ROLES.HR) && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-slate-800 rounded-xl shadow-sm border border-slate-700 overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-700 bg-slate-700 flex items-center">
              <Clock className="w-5 h-5 text-gray-400 mr-3" />
              <h2 className="text-lg font-semibold text-gray-100">
                Today's Attendance
              </h2>
            </div>
            <div className="p-6">
              <div className="flex flex-col space-y-6">
                <div className="flex justify-between items-center p-4 bg-slate-700 rounded-lg border border-slate-600">
                  <div>
                    <p className="text-sm text-blue-400 font-medium">
                      Check In Time
                    </p>
                    <p className="text-xl font-bold text-gray-100 mt-1">
                      {attendance?.checkInTime
                        ? new Date(attendance.checkInTime).toLocaleTimeString()
                        : "--:--"}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-blue-400 font-medium">
                      Check Out Time
                    </p>
                    <p className="text-xl font-bold text-gray-100 mt-1">
                      {attendance?.checkOutTime
                        ? new Date(attendance.checkOutTime).toLocaleTimeString()
                        : "--:--"}
                    </p>
                  </div>
                </div>

                {user?.role !== USER_ROLES.HR && (
                  <div className="flex space-x-4">
                    <button
                      onClick={handleCheckIn}
                      disabled={attendance?.checkInTime || actionLoading}
                      className="flex-1 inline-flex justify-center items-center px-4 py-3 border border-transparent text-sm font-medium rounded-lg text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-sm hover:shadow-md"
                    >
                      {actionLoading ? (
                        <>
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                          Processing...
                        </>
                      ) : (
                        <>
                          <LogIn className="w-4 h-4 mr-2" />
                          Check In
                        </>
                      )}
                    </button>
                    <button
                      onClick={handleCheckOut}
                      disabled={
                        !attendance?.checkInTime ||
                        attendance?.checkOutTime ||
                        actionLoading
                      }
                      className="flex-1 inline-flex justify-center items-center px-4 py-3 border border-transparent text-sm font-medium rounded-lg text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-sm hover:shadow-md"
                    >
                      {actionLoading ? (
                        <>
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                          Processing...
                        </>
                      ) : (
                        <>
                          <LogOut className="w-4 h-4 mr-2" />
                          Check Out
                        </>
                      )}
                    </button>
                  </div>
                )}
                {user?.role === USER_ROLES.HR && (
                   <p className="text-sm text-gray-400 italic text-center">
                     HR accounts are for management and do not support active check-in/out.
                   </p>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {user?.role === USER_ROLES.HR && (
        <div className="bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-700">
          <div className="flex items-center">
            <div className="p-2 bg-blue-900 rounded-lg mr-4">
              <CalendarIcon className="w-6 h-6 text-blue-400" />
            </div>
            <div>
              <h2 className="text-xl font-semibold text-gray-100 mb-2">
                HR Dashboard Overview
              </h2>
              <p className="text-gray-400">
                Please use the sidebar to manage users, leave configurations,
                and view company attendance.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
